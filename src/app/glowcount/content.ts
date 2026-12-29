import { getApp } from "@/lib/apps";

// Facts for the Glowcount pages. Text mirrors release/website-content/ in the
// Glowcount app repo ("Population Puzzle (Idea)"), and prices mirror its
// release/iap/ and src/lib/apps.ts — update them together.

export const SLUG = "glowcount";

/** The day the pages go live. Same as legalEffectiveDate in src/lib/apps.ts. */
export const EFFECTIVE_DATE = "October 22, 2026";

export const PRICES = { monthly: "$4.99", yearly: "$24.99", lifetime: "$49.99" } as const;

export function glowcountLinks() {
  const app = getApp(SLUG);
  return {
    privacy: app?.legal?.privacy ?? "/privacy",
    terms: app?.legal?.terms ?? "/terms",
    support: "/glowcount/support",
    details: `/apps/${SLUG}`,
    notify: "/#notify",
  };
}

export const SHOTS = {
  reveal: {
    src: "/assets/apps/glowcount/screen-1.png",
    alt: "Glowcount's reveal for Egypt: fireflies light up along the Nile, half of Egypt fits on just 0.74% of the land, and the score is 45",
  },
  painting: {
    src: "/assets/apps/glowcount/screen-2.png",
    alt: "Painting Egypt in Glowcount: one stroke from Alexandria past Cairo to Luxor holds 57% of the people on 3.7% of the land",
  },
  tonight: {
    src: "/assets/apps/glowcount/screen-3.png",
    alt: "Glowcount's Tonight screen with three puzzles: World (Kyrgyzstan), Your country (the United Kingdom, around Manchester) and Wildcard (South Africa, around East London)",
  },
} as const;

export const NIGHTLY = [
  { title: "World", body: "a whole country, the same for everyone." },
  { title: "Your country", body: "a window inside your own country." },
  { title: "Wildcard", body: "a window from anywhere, at another share of its people." },
];

export const KEEP_COMING_BACK = [
  "One streak, kept by any puzzle finished on its night.",
  "The last 7 nights are free to catch up.",
  "A spoiler-free card to share your night.",
  "A Home Screen widget and an optional nightly reminder.",
];

export const PLUS =
  "Every night since launch, unlimited fresh puzzles, and Pick a place: any country, a group like Scandinavia, a US state or a UK county, at any share of its people.";

export const DATA =
  "Population comes from GHS-POP R2023A, from the European Commission's Joint Research Centre (CC BY 4.0). Borders and places come from Natural Earth. It's a model of where people live, not a census, and the app says so.";

export const PRIVATE = "No accounts, no ads, no tracking. Your results stay on your iPhone.";
