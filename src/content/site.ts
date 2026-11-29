// All party content lives here so it can be filled in without touching layout code.

import type { TimelineDay } from "@/components/timeline";

export const site = {
  title: "David's 40th",
  tagline: "Eight days of sun, surf and tagine on the Moroccan coast.",
  host: "David",
  country: "Morocco",
  dateLabel: "November 13–20, 2027",
  start: new Date("2027-11-13T00:00:00Z"),
  end: new Date("2027-11-20T23:59:59Z"),

  rsvpDeadlineLabel: "March 31, 2027",
  // End of March 31 "anywhere on Earth", so nobody is locked out early by timezone.
  rsvpDeadline: new Date("2027-04-01T12:00:00Z"),

  // Extra people a guest can bring on their RSVP.
  maxAdditionalGuests: 4,

  // Maps are hidden on the home page for now; see the commented-out note in
  // src/app/page.tsx to bring them back.
  // Each location renders as an embedded Google Map. `query` is what you'd type
  // into Google Maps: a place name, address, or "lat,lng".
  locations: [
    {
      name: "Taghazout",
      blurb: "Home base. A fishing village turned surf town, 20 km north of Agadir.",
      query: "Taghazout, Morocco",
      zoom: 12,
    },
  ],

  // Opening note from the host, shown as the first card on the home page.
  intro: {
    title: "Party Wave",
    lead: "My 40th birthday is November 2027 and I want to celebrate with you in Morocco! This trip is about combining good company, amazing food, new culture, and right hand point breaks 🤙🏻",
    pointsTitle: "Why Morocco",
    points: [
      {
        label: "The Surf",
        text: "Endless right-hand point breaks, and if you don't surf, I'm hiring instructors so we can all share some waves together.",
      },
      { label: "The Food", text: "Plenty of tagine, local flavors, and relaxing over shisha." },
      { label: "The Culture & History", text: "Incredible art, vibrant shopping, and rich history to explore." },
      { label: "The Vibe", text: "Stunning, relaxing landscapes with something for everyone to enjoy." },
    ],
  },

  // Day-by-day itinerary, shown as a timeline in "The plan" card.
  // Icons: arrive, art, drive, explore, surf, birthday, dinner, depart.
  plan: {
    title: "The plan",
    days: [
      { date: "2027-11-13", icon: "arrive", title: "Arrive in Marrakech", detail: "Land, check in and settle into the city." },
      { date: "2027-11-14", icon: "art", title: "Marrakech", detail: "A full day of art, eating and sightseeing." },
      { date: "2027-11-15", icon: "drive", title: "Drive to Taghazout", detail: "Head down to the coast and settle in." },
      { date: "2027-11-16", icon: "explore", title: "Explore Taghazout", detail: "Wander the town, shop, and relax on the beach." },
      { date: "2027-11-17", icon: "surf", title: "Surf lessons", detail: "Instructors for everyone, first-timers included." },
      {
        date: "2027-11-18",
        icon: "birthday",
        title: "Surf + birthday dinner",
        detail: "More surf lessons, then the official birthday dinner with a private chef.",
        highlight: true,
      },
      { date: "2027-11-19", icon: "dinner", title: "Free surf + dinner in town", detail: "Surf on your own schedule, then dinner out together." },
      { date: "2027-11-20", icon: "depart", title: "Check out", detail: "Pack up and head home." },
    ] satisfies TimelineDay[],
  },

  // Placeholder sections for the home page.
  sections: [
    {
      title: "Getting there",
      body: "Fly into Marrakech (RAK). We drive down to Taghazout together on the 15th. Details to follow.",
    },
    {
      title: "Where to stay",
      body: "We're going for this vibe. Depending on how many people RSVP, I'll book accommodation in both Marrakech and Taghazout. It'll be something like one of these:",
      links: [
        { label: "Example stay 1", href: "https://www.airbnb.com/rooms/1393914233392348049" },
        { label: "Example stay 2", href: "https://www.airbnb.com/rooms/49562196" },
      ],
    },
  ] as { title: string; body: string; links?: { label: string; href: string }[] }[],

  // Video shown on the home page (the part of a YouTube link after "youtu.be/").
  video: { youtubeId: "CkPJ5J52UZM", title: "Watch" },
};

export function rsvpIsOpen(now: Date = new Date()) {
  return now < site.rsvpDeadline;
}

export function siteUrl() {
  const explicit = process.env.SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
