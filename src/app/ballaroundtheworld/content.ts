import { getApp } from "@/lib/apps";

// Facts for the landing page. They mirror src/lib/apps.ts and the App Store
// listing (release/metadata/listing-copy.md in the game's repo): change them together.

const ASSETS = "/assets/apps/ballaroundtheworld";

export const app = getApp("ballaroundtheworld")!;

/** The first stops of the first trip, in the order the game takes them. */
export const ROUTE = [
  { place: "Brooklyn", court: "The home court", src: `${ASSETS}/court-brooklyn.webp` },
  { place: "Chicago", court: "A frozen lake", src: `${ASSETS}/court-frozenlake.webp` },
  { place: "New Orleans", court: "A parade float", src: `${ASSETS}/court-paradefloat.webp` },
  { place: "Seattle", court: "The treetops", src: `${ASSETS}/court-treetops.webp` },
  { place: "Tokyo", court: "An arcade floor", src: `${ASSETS}/court-arcadefloor.webp` },
  { place: "Paris", court: "A hot-air balloon", src: `${ASSETS}/court-balloon.webp` },
];

export const HERO = {
  src: `${ASSETS}/screen-1.jpg`,
  alt: "Rookie, a small basketball with arms and legs, landing on coins and a shield on Tokyo's arcade floor court",
};

export const STEPS = [
  {
    title: "Roll and hop",
    body: "Throw the dice and Rookie hops round the court. Land on coins, card packs and sneakers to pick them up.",
    src: `${ASSETS}/screen-2.jpg`,
    alt: "Rookie counting down the hops on a parade float in New Orleans",
  },
  {
    title: "Build the court",
    body: "Spend your coins on five things, each with three upgrades. The court changes as you go.",
    src: `${ASSETS}/screen-3.jpg`,
    alt: "A red lighthouse, just finished, standing over the Frozen Lake court with the build menu open",
  },
  {
    title: "See the world",
    body: "Finish a court and its Local signs your ball. Then it's on to the next place on the planet.",
    src: `${ASSETS}/screen-4.jpg`,
    alt: "The map: a small planet with a path of basketball courts, and Rookie standing on one",
  },
];
