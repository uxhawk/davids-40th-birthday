import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import type { ReactNode } from "react";
import { site } from "@/content/site";

// Emails use a light, warm palette on purpose. Mail apps in dark mode recolor
// emails themselves, and a dark design comes out washed-out and inverted; a
// light one stays readable whether or not the app flips it.
const c = {
  page: "#f6ead2",
  card: "#fffaf0",
  inset: "#fdeecf",
  rule: "#ecd9b4",
  text: "#2a2140",
  muted: "#6b6385",
  heading: "#e2472a",
  label: "#0b7d70",
  button: "#ff5e3a",
  buttonText: "#150f2e",
};

export function Shell({ preview, children }: { preview: string; children: ReactNode }) {
  return (
    <Html lang="en">
      <Head>
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
      </Head>
      <Preview>{preview}</Preview>
      <Body style={{ backgroundColor: c.page, margin: 0, padding: "24px 12px", fontFamily: "Helvetica, Arial, sans-serif" }}>
        <Container style={{ maxWidth: 520, backgroundColor: c.card, borderRadius: 20, border: `2px solid ${c.button}`, padding: "32px 28px" }}>
          <Text style={{ color: c.label, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", margin: 0, fontFamily: "Courier New, monospace" }}>
            {site.country} · {site.dateLabel}
          </Text>
          <Heading as="h1" style={{ color: c.heading, fontSize: 34, lineHeight: "38px", margin: "8px 0 20px" }}>
            {site.title}
          </Heading>
          {children}
          <Hr style={{ borderColor: c.rule, margin: "28px 0 16px" }} />
          <Text style={{ color: c.muted, fontSize: 12, lineHeight: "18px", margin: 0 }}>
            You&apos;re getting this because {site.hostFullName} invited you to his 40th birthday. Just reply to
            this email if you have questions.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <Text style={{ color: c.text, fontSize: 16, lineHeight: "25px", margin: "0 0 16px" }}>{children}</Text>;
}

export function Cta({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Section style={{ margin: "24px 0 8px" }}>
      <Button
        href={href}
        style={{ backgroundColor: c.button, color: c.buttonText, fontWeight: 700, fontSize: 16, padding: "14px 26px", borderRadius: 999 }}
      >
        {children}
      </Button>
    </Section>
  );
}

export function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <Section style={{ backgroundColor: c.inset, borderRadius: 12, padding: "14px 18px", margin: "0 0 16px" }}>
      {rows.map(([label, value]) => (
        <Text key={label} style={{ color: c.text, fontSize: 15, lineHeight: "22px", margin: "4px 0" }}>
          <span style={{ color: c.label, fontFamily: "Courier New, monospace", fontSize: 12, letterSpacing: 1, textTransform: "uppercase" }}>
            {label}
          </span>
          <br />
          {value}
        </Text>
      ))}
    </Section>
  );
}
