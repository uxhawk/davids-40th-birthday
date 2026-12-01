"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { site, siteUrl } from "@/content/site";
import { invitationEmail, reminderEmail, updateEmail } from "@/emails/templates";
import { checkAdminPassword, endAdminSession, isAdmin, startAdminSession } from "@/lib/auth";
import { describeSend, sendEmails, type Outgoing, type SendResult } from "@/lib/email";
import {
  cleanNames,
  createGuest,
  deleteGuest,
  getGuestByEmail,
  getGuestById,
  isValidEmail,
  listGuests,
  normalizeEmail,
  updateGuest,
  type Guest,
  type Status,
} from "@/lib/guests";
import { guestLink, invitationFor, sendRsvpEmails } from "@/lib/notify";
import { STATUSES } from "@/lib/schema";

export type ActionState = { ok: boolean; message: string } | null;

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");
const DENIED: ActionState = { ok: false, message: "Your admin session expired. Please sign in again." };

export async function login(_prev: ActionState, form: FormData): Promise<ActionState> {
  // Slow down password guessing a little.
  await new Promise((r) => setTimeout(r, 600));
  if (!checkAdminPassword(str(form.get("password")))) {
    return { ok: false, message: "Wrong password." };
  }
  await startAdminSession();
  redirect("/admin");
}

export async function logout() {
  await endAdminSession();
  redirect("/admin/login");
}

// Accepts "First, Last, email", "First Last, email" or "First Last <email>".
function parseInviteLine(line: string) {
  const angle = line.match(/^(.*)<([^>]+)>\s*$/);
  const parts = angle
    ? [angle[1].replace(/,\s*$/, ""), angle[2]]
    : line.split(/[,\t;]/).map((p) => p.trim());
  const email = normalizeEmail(parts[parts.length - 1] ?? "");
  let firstName = "";
  let lastName = "";
  if (parts.length >= 3) {
    firstName = parts[0].trim();
    lastName = parts.slice(1, -1).join(" ").trim();
  } else if (parts.length === 2) {
    const [first, ...rest] = parts[0].trim().split(/\s+/);
    firstName = first ?? "";
    lastName = rest.join(" ");
  }
  if (!firstName || !isValidEmail(email)) return null;
  return { firstName, lastName, email };
}

// Adds one person to the guest list. No email is sent.
export async function addGuest(_prev: ActionState, form: FormData): Promise<ActionState> {
  if (!(await isAdmin())) return DENIED;
  const firstName = str(form.get("firstName"));
  const lastName = str(form.get("lastName"));
  const email = normalizeEmail(str(form.get("email")));
  if (!firstName) return { ok: false, message: "First name is required." };
  if (!isValidEmail(email)) return { ok: false, message: "That email doesn't look right." };
  if (await getGuestByEmail(email)) return { ok: false, message: `${email} is already on the list.` };
  await createGuest({ firstName, lastName, email });
  revalidatePath("/admin");
  return { ok: true, message: `Added ${`${firstName} ${lastName}`.trim()}. No email sent yet.` };
}

// Adds each pasted person to the guest list. No email is sent.
export async function addGuestList(_prev: ActionState, form: FormData): Promise<ActionState> {
  if (!(await isAdmin())) return DENIED;
  const lines = str(form.get("list")).split("\n").map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return { ok: false, message: "Paste at least one guest." };

  const bad: string[] = [];
  let added = 0;
  let existing = 0;
  for (const line of lines) {
    const parsed = parseInviteLine(line);
    if (!parsed) bad.push(line);
    else if (await getGuestByEmail(parsed.email)) existing++;
    else {
      await createGuest(parsed);
      added++;
    }
  }

  revalidatePath("/admin");
  const summary = `${added} added, ${existing} already on the list. No emails sent yet.`;
  if (bad.length > 0) {
    return { ok: false, message: `${summary} Couldn't read ${bad.length} line(s): ${bad.join(" | ")}` };
  }
  return { ok: true, message: summary };
}

// Emails the invitation to everyone on the list who has not been sent one yet.
export async function sendInvitations(_prev: ActionState, form: FormData): Promise<ActionState> {
  if (!(await isAdmin())) return DENIED;

  if (form.get("intent") === "test") {
    const to = process.env.ADMIN_EMAIL;
    if (!to) return { ok: false, message: "Set ADMIN_EMAIL to send yourself a test." };
    const result = await sendEmails([
      { to, ...invitationEmail({ firstName: site.host, siteUrl: siteUrl() }) },
    ]);
    return { ok: result.failed === 0, message: `Test to ${to}: ${describeSend(result)}` };
  }

  if (form.get("confirm") !== "on") return { ok: false, message: "Tick the box to confirm." };
  // People who already replied on the site don't need an invitation.
  const waiting = (await listGuests()).filter((g) => !g.invitedAt && g.status === "pending");
  if (waiting.length === 0) return { ok: false, message: "Everyone on the list has already been invited." };

  // Send in batches and mark each batch as invited straight away, so a failure
  // part-way through never leads to someone being emailed twice on a retry.
  const total: SendResult = { sent: 0, failed: 0, logged: false };
  for (let i = 0; i < waiting.length; i += 100) {
    const batch = waiting.slice(i, i + 100);
    const result = await sendEmails(batch.map(invitationFor));
    total.logged = result.logged;
    if (result.failed > 0) {
      total.failed += waiting.length - i;
      total.error = result.error;
      break;
    }
    total.sent += result.sent;
    const now = new Date();
    await Promise.all(batch.map((g) => updateGuest(g.id, { invitedAt: now })));
  }

  revalidatePath("/admin");
  return { ok: total.failed === 0, message: describeSend(total) };
}

// Edit a guest and their RSVP on their behalf.
export async function saveGuest(_prev: ActionState, form: FormData): Promise<ActionState> {
  if (!(await isAdmin())) return DENIED;
  const id = str(form.get("id"));
  const before = await getGuestById(id);
  if (!before) return { ok: false, message: "Guest not found." };

  const firstName = str(form.get("firstName"));
  const email = normalizeEmail(str(form.get("email")));
  const status = str(form.get("status")) as Status;
  if (!firstName) return { ok: false, message: "First name is required." };
  if (!isValidEmail(email)) return { ok: false, message: "That email doesn't look right." };
  if (!STATUSES.includes(status)) return { ok: false, message: "Unknown status." };
  if (email !== before.email && (await getGuestByEmail(email))) {
    return { ok: false, message: "Another guest already uses that email." };
  }

  const additionalGuests =
    status === "yes" || status === "maybe"
      ? cleanNames(str(form.get("additionalGuests")).split("\n"), 20)
      : [];
  const statusChanged = status !== before.status;

  const saved = await updateGuest(id, {
    firstName,
    lastName: str(form.get("lastName")),
    email,
    status,
    additionalGuests,
    note: str(form.get("note")),
    respondedAt: statusChanged ? (status === "pending" ? null : new Date()) : before.respondedAt,
  });
  if (!saved) return { ok: false, message: "Guest not found." };

  let emailNote = "";
  if (form.get("notify") === "on" && saved.status !== "pending") {
    emailNote = ` ${describeSend(await sendRsvpEmails(saved, { toGuest: true, toHost: false }))}`;
  }
  revalidatePath("/admin");
  return { ok: true, message: `Saved.${emailNote}` };
}

export async function resendInvite(_prev: ActionState, form: FormData): Promise<ActionState> {
  if (!(await isAdmin())) return DENIED;
  const guest = await getGuestById(str(form.get("id")));
  if (!guest) return { ok: false, message: "Guest not found." };
  const result = await sendEmails([invitationFor(guest)]);
  if (result.failed === 0) await updateGuest(guest.id, { invitedAt: new Date() });
  revalidatePath("/admin");
  return { ok: result.failed === 0, message: describeSend(result) };
}

export async function removeGuest(_prev: ActionState, form: FormData): Promise<ActionState> {
  if (!(await isAdmin())) return DENIED;
  if (form.get("confirm") !== "on") return { ok: false, message: "Tick the box to confirm." };
  await deleteGuest(str(form.get("id")));
  revalidatePath("/admin");
  return { ok: true, message: "Guest removed." };
}

const AUDIENCES: Record<string, (g: Guest) => boolean> = {
  pending: (g) => g.status === "pending",
  coming: (g) => g.status === "yes",
  "not-declined": (g) => g.status !== "no",
  everyone: () => true,
};

// Sends the reminder or a free-form update to a slice of the guest list.
export async function sendBroadcast(_prev: ActionState, form: FormData): Promise<ActionState> {
  if (!(await isAdmin())) return DENIED;
  const template = str(form.get("template"));
  const subject = str(form.get("subject"));
  const message = str(form.get("message"));
  const testOnly = form.get("intent") === "test";
  const filter = AUDIENCES[str(form.get("audience"))];
  if (!filter) return { ok: false, message: "Choose who to send to." };
  if (template === "update" && (!subject || !message)) {
    return { ok: false, message: "An update needs a subject and a message." };
  }
  if (template !== "update" && template !== "reminder") {
    return { ok: false, message: "Choose a template." };
  }

  const build = (g: Pick<Guest, "firstName" | "token">) =>
    template === "reminder"
      ? reminderEmail({ firstName: g.firstName, rsvpUrl: guestLink(g) })
      : updateEmail({ firstName: g.firstName, subject, message, siteUrl: siteUrl() });

  if (testOnly) {
    const to = process.env.ADMIN_EMAIL;
    if (!to) return { ok: false, message: "Set ADMIN_EMAIL to send yourself a test." };
    const result = await sendEmails([{ to, ...build({ firstName: site.host, token: "test" }) }]);
    return { ok: result.failed === 0, message: `Test to ${to}: ${describeSend(result)}` };
  }

  // Everyone we can reasonably contact: people who were sent an invitation, or
  // who RSVPed on the site themselves. Guests added quietly and never invited are skipped.
  const recipients = (await listGuests()).filter((g) => (g.invitedAt || g.respondedAt) && filter(g));
  if (recipients.length === 0) return { ok: false, message: "Nobody matches that audience." };
  const messages: Outgoing[] = recipients.map((g) => ({ to: g.email, ...build(g) }));
  const result = await sendEmails(messages);
  return { ok: result.failed === 0, message: describeSend(result) };
}
