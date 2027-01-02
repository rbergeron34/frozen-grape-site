// Single source of truth for every app.
// Drives: home-screen grid, scroll showcase, mobile list, App Store modal,
// /apps/[id] detail pages, and the generated per-app legal pages
// (/apps/[id]/privacy and /apps/[id]/terms).
//
// Order here is the order on the home page, most impressive and unique first.
// `featured` (default true) controls the home showcase/grid; unfeatured apps
// (both Hoops Trivia entries) keep their detail + legal pages and stay listed on
// Support/Legal so live App Store links never break.

import type { Metadata } from "next";
import { APP_STORE_SELLER } from "./studio";

export type ScreenKind =
  /** landscape: the app only runs sideways, so the phone turns to match. */
  | { kind: "image"; src: string; alt: string; landscape?: boolean }
  | { kind: "mock"; component: MockComponent };

// Every featured app uses a capture from its current build. This mock remains
// only for Hoops Trivia, the unfeatured legacy app we don't rebuild.
export type MockComponent = "HoopsMock";

export interface ShowcaseFeature {
  glyph: string;
  title: string;
  desc: string;
  /**
   * What the home page phone shows while this feature is up: a short, silent
   * recording of the real app, `<clip>.mp4`, with its first frame in
   * `<clip>.jpg`, both in /assets/apps/<slug>/clips/. Keep clips under 5
   * seconds, since they play without a pause button (WCAG 2.2.2), and give a
   * changed clip a new name. Made with scripts/clips.sh.
   */
  clip?: string;
  /** With no clip: the real screenshot to show instead, in /assets/apps/<slug>/. Defaults to the app's main screen. */
  still?: string;
}

export interface AppEntry {
  // --- identity ---
  slug: string; // also the /apps/[slug] route id
  name: string;
  shortName: string; // home-grid label
  category: string;
  status: "live" | "coming-soon";
  /** Shown in the home showcase + phone grid. Default true. */
  featured?: boolean;
  /**
   * Kept off the whole site for now: every list, the sitemap and its own page,
   * which sends visitors home. Its privacy and terms still open by direct link,
   * since the app and App Store Connect point at them.
   */
  hidden?: boolean;

  // --- App Store metadata (used by modal + detail page) ---
  tagline: string;
  description: string;
  longDescription: string;
  icon: string; // self-hosted under /assets/apps/<slug>/ (Hoops Trivia still remote CDN)
  rating: number;
  ratingsCount: number;
  price: string;
  ageRating: string;
  size: string;
  developer: string;
  features: string[];
  appStoreUrl?: string; // absent for coming-soon
  privacyInfo: string;
  platforms: string[];
  inAppPurchases?: { name: string; price: string }[];
  whatsNew?: { version: string; date: string; notes: string };
  /**
   * The site's screenshots and copy show an update that isn't on the App Store
   * yet. `appStoreUrl` still serves the current version, so every download
   * button is paired with a "Version X coming soon" label (see upcomingLabel).
   */
  upcoming?: {
    version: string;
    /** What the update brings — shown as "Coming in version X". */
    notes: string;
    /** How today's App Store listing differs, e.g. an older name or design. */
    today?: string;
  };

  // --- trust / legal flags (drive Support, Terms, Privacy sections) ---
  hasAccount?: boolean; // app supports account creation → data-deletion instructions
  usesAI?: boolean; // app has AI features → AI disclosure
  /** One-line AI disclosure shown on the detail page (only when usesAI). */
  aiNote?: string;
  gameCenter?: boolean; // app uses Game Center → Apple-processed leaderboards note
  /** Auto-renewable subscription details. `period` / `note` are EDITABLE — confirm with Ryan. */
  subscription?: { name: string; period: string; price: string; note?: string };
  /** Optional in-app account-deletion path; EDITABLE — confirm exact steps with Ryan. */
  accountDeletionPath?: string;
  /** App-specific legal pages. Every app gets generated /apps/<slug>/privacy + /terms; bespoke pages (Guiding Light) point elsewhere. */
  legal?: { privacy: string; terms: string };
  /** Bespoke app-branded landing page (e.g. /lockin). Showcase CTAs prefer it over /apps/<slug>. */
  landingPath?: string;
  /** App-specific disclaimers rendered on the generated terms page and legal hub (e.g. non-affiliation, not-medical-advice). */
  disclaimers?: string[];
  /**
   * Extra sections rendered on the generated privacy page, for apps that touch
   * sensitive on-device data (HealthKit, location, camera, Apple Music, …).
   * Each becomes its own headed section after "What we collect."
   */
  privacyNotes?: { heading: string; body: string }[];
  /**
   * Replaces the generated privacy page's one-sentence summary and "What we
   * collect" section, for an app that sends something the generic copy doesn't
   * describe (LockIN's crash reports). `label` is the App Store privacy label,
   * shown in bold.
   */
  privacyCollection?: { summary: string; paragraphs: string[]; label: string };
  /** Overrides the shared effective date on the generated /apps/<slug>/privacy + /terms pages. */
  legalEffectiveDate?: string;

  // --- showcase presentation ---
  accent: string; // hex, applied only while this app is active
  tint: string; // rgba glow
  iconBg?: string; // tile background when using a glyph fallback
  fallbackGlyph: string; // shown if icon image is missing
  lead: string; // beat-1 one-liner
  screenHeadline: string; // beat-2 headline
  showcaseFeatures: ShowcaseFeature[]; // 2-3, calm marketing voice
  screen: ScreenKind; // what fills the phone
  /** A watchOS capture (416×496) shown on an Apple Watch beside the phone, for apps used on the wrist. */
  watchScreen?: { src: string; alt: string };
}

// Studio grape — the neutral/home-beat brand. Each app's accent takes over
// during its own showcase moment, then resets to this.
export const NEUTRAL_ACCENT = "#7b4ae2";
export const NEUTRAL_TINT = "rgba(123,74,226,.10)";

const CATALOG: AppEntry[] = [
  // ——— On the home page, most impressive and unique first ———
  // Ryan's choice of order, 2026-12-29. The ranking itself is a judgment call.
  {
    slug: "kartraption",
    name: "Kartraption",
    shortName: "Kartraption",
    category: "Games",
    status: "coming-soon",
    tagline: "Race the people next to you",
    description:
      "Kart racing for two to four people on nearby iPhones, with a secret mission for everyone and a 48-race story to play alone.",
    longDescription:
      "Kartraption puts two to four nearby iPhones in the same kart race. One person hosts, everyone else taps Join, and there's no internet or account needed. Every racer gets a secret mission, and after the podium one of them is shown on every screen. On your own, race the computer in six worlds or play the 48-race story of Nell and the League of Terrible Inventions.",
    icon: "/assets/apps/kartraption/icon.png",
    rating: 0,
    ratingsCount: 0,
    price: "Free",
    ageRating: "9+", // App Store Connect's result, 2026-12-29 (12+ in Vietnam)
    size: "—",
    developer: APP_STORE_SELLER,
    features: [
      "Two to four people race on nearby iPhones, with no internet or accounts",
      "A secret mission for every racer, worth bonus points",
      "Quick Race in six worlds: Island, Mountain, Space, River, Snow and Reef",
      "A 48-race story across 14 worlds, with short animated films",
      "Four inventors to drive as, all at the same speed",
      "Paint, numbers, stickers, gear and suits for your kart",
      "No ads, chat, strangers or tracking",
    ],
    privacyInfo: "Data not linked to you", // only with the play counts turned on; matches the published App Store label
    platforms: ["iPhone"],
    // The two one-time purchases are left out until launch, so no price shows on the site.
    // At launch add inAppPurchases: "Kartraption Party Pass" and "Kartraption Full Game", with their prices.
    privacyNotes: [
      {
        heading: "Local Network",
        body: "With your permission, Kartraption uses the local network to show a race you host to nearby iPhones, find races, and talk to the iPhones in your race. Your player name, driver, kart look, race record, kart position and race results go only to the phones in that race, and never to us. Phones looking for a race see only the host's driver.",
      },
    ],
    legal: { privacy: "/kartraption/privacy", terms: "/kartraption/terms" },
    landingPath: "/kartraption",
    legalEffectiveDate: "December 29, 2026",
    accent: "#0F6E6A",
    tint: "rgba(15,110,106,.12)",
    iconBg: "#17A9A6",
    fallbackGlyph: "⚑",
    lead: "Race the people next to you.",
    screenHeadline: "Everyone has a secret.",
    showcaseFeatures: [
      { glyph: "⚑", title: "Same room, same race", desc: "Two to four iPhones, side by side. No internet.", clip: "race" },
      { glyph: "?", title: "Secret missions", desc: "Only you can see yours, until the end.", clip: "mission" },
      { glyph: "✦", title: "48 story races", desc: "Four inventors and a lot of bad ideas.", clip: "story" },
    ],
    screen: {
      kind: "image",
      src: "/assets/apps/kartraption/screen-1.webp",
      alt: "Four karts side by side on an Island bend in Kartraption, with a waterfall behind them",
      landscape: true, // the game is locked to landscape
    },
  },
  {
    // Copy mirrors release/website-content/landing.md in the Glowcount app repo
    // ("Population Puzzle (Idea)"); prices mirror release/iap/.
    slug: "glowcount",
    name: "Glowcount",
    shortName: "Glowcount",
    category: "Games",
    status: "coming-soon",
    tagline: "Paint where the people live.",
    description:
      "A daily geography puzzle: paint where half of a country's people live, on as little land as you can, then watch the lights come on.",
    longDescription:
      "Everyone in a country is hiding as fireflies. Paint where half of them live, on as little land as you can, then lock it in and watch the lights come on. A few cities hold a surprising share of a country, and Glowcount shows you exactly how little land they need. Three puzzles every night (World, Your country and Wildcard), one streak, a spoiler-free card to share your night, and Glowcount Plus for every night since launch, unlimited fresh puzzles and Pick a place.",
    icon: "/assets/apps/glowcount/icon.png",
    rating: 0,
    ratingsCount: 0,
    price: "Free",
    ageRating: "4+",
    size: "—",
    developer: APP_STORE_SELLER,
    features: [
      "Three puzzles every night: World, Your country and Wildcard",
      "New puzzles at midnight, wherever you are",
      "One streak, kept by any puzzle finished on its night",
      "The last 7 nights are free to catch up",
      "A spoiler-free card to share your night",
      "A Home Screen widget and an optional nightly reminder",
      "Glowcount Plus: every night since launch, unlimited fresh puzzles and Pick a place",
    ],
    privacyInfo: "Data not linked to you",
    platforms: ["iPhone"],
    inAppPurchases: [
      { name: "Glowcount Plus, monthly", price: "$4.99" },
      { name: "Glowcount Plus, yearly", price: "$24.99" },
      { name: "Glowcount Plus, lifetime", price: "$49.99" },
    ],
    subscription: {
      name: "Glowcount Plus",
      period: "per month",
      price: "$4.99",
      note: "A yearly plan ($24.99 per year, with a 1-week free trial) and a one-time lifetime purchase ($49.99) are also available. The three nightly puzzles, the last 7 nights, the streak, sharing, the widget and the reminder stay free.",
    },
    gameCenter: true,
    disclaimers: [
      "Glowcount's population figures are estimates from a global model (GHS-POP R2023A, European Commission Joint Research Centre), not a headcount. Answers are a good picture, not a census.",
      "Borders and place names come from Natural Earth. Their appearance in Glowcount isn't a statement about any border or territory, and Glowcount leaves out countries whose borders are disputed or legally sensitive.",
    ],
    legal: { privacy: "/glowcount/privacy", terms: "/glowcount/terms" },
    legalEffectiveDate: "October 22, 2026", // same as EFFECTIVE_DATE in src/app/glowcount/content.ts
    landingPath: "/glowcount",
    accent: "#436838",
    tint: "rgba(170,235,70,.16)",
    iconBg: "#06110f",
    fallbackGlyph: "✦",
    lead: "A daily geography puzzle about where people live.",
    screenHeadline: "Watch the lights come on.",
    showcaseFeatures: [
      { glyph: "◐", title: "Three puzzles every night", desc: "World, Your country and Wildcard.", clip: "paint" },
      { glyph: "✦", title: "One streak", desc: "Kept by any puzzle finished on its night.", clip: "streak" },
      { glyph: "◎", title: "Real data", desc: "A model of where people live, honestly labeled.", clip: "lights" },
    ],
    screen: {
      kind: "image",
      src: "/assets/apps/glowcount/screen-1.png",
      alt: "Glowcount's reveal for Egypt: fireflies light up along the Nile, half of Egypt fits on just 0.74% of the land, and the score is 45",
    },
  },
  {
    slug: "ballaroundtheworld",
    name: "Ball Around the World",
    shortName: "Ball World",
    category: "Games",
    status: "live",
    tagline: "A basketball dice board game.",
    description:
      "A basketball dice board game for iPhone. Roll around 60 courts, build each one, get your ball signed and hop to the next place. Free, with no ads.",
    longDescription:
      "Take one small basketball around the world, one court at a time. Roll the dice and hop around the court as Rookie, land on coins, card packs and sneakers, and spend your coins to build the court up. When it's finished, the Local who runs it signs your ball and you're off to the next place. There are three trips, 20 places on each and 60 courts in all, from a frozen lake to a hot-air balloon. Chance decides everything, and the odds are in the game.",
    icon: "/assets/apps/ballaroundtheworld/icon.png",
    rating: 0,
    ratingsCount: 0,
    price: "Free",
    ageRating: "4+",
    size: "373 MB",
    developer: APP_STORE_SELLER,
    features: [
      "Three trips around the world, 20 places and 60 courts",
      "Five things to build on every court, each with three upgrades",
      "60 Locals to meet, with 360 cards to collect",
      "Quick hoop games of luck, and Rim Drop every 48 hours",
      "The odds shown in the game",
      "Play without a connection; follows Reduce Motion",
    ],
    appStoreUrl: "https://apps.apple.com/us/app/ball-around-the-world/id6853744762",
    privacyInfo: "Data not linked to you",
    platforms: ["iPhone"],
    inAppPurchases: [
      { name: "60 Rolls", price: "$0.99" },
      { name: "340 Rolls", price: "$4.99" },
      { name: "800 Rolls", price: "$9.99" },
      { name: "1,800 Rolls", price: "$19.99" },
      { name: "Welcome Offer (one-time)", price: "$1.99" },
    ],
    legal: { privacy: "/ballaroundtheworld/privacy", terms: "/ballaroundtheworld/terms" },
    legalEffectiveDate: "December 30, 2026",
    landingPath: "/ballaroundtheworld",
    disclaimers: [
      "Ball Around the World is a game of chance played for fun. It has no betting, and no cash or prizes with real value. It is not affiliated with or endorsed by any sports league, team, player or place.",
    ],
    accent: "#114FA0",
    tint: "rgba(17,79,160,.12)",
    iconBg: "#8FC4F5",
    fallbackGlyph: "🏀",
    lead: "Take your ball around the world.",
    screenHeadline: "Roll, build, move on.",
    showcaseFeatures: [
      { glyph: "⚄", title: "Roll and hop", desc: "Land on it to grab it.", clip: "roll" },
      { glyph: "⌂", title: "Build the court", desc: "Five things, three upgrades each.", clip: "build" },
      { glyph: "✎", title: "Get it signed", desc: "Then it's on to the next place.", clip: "signed" },
    ],
    screen: {
      kind: "image",
      src: "/assets/apps/ballaroundtheworld/screen-1.jpg",
      alt: "Ball Around the World: Rookie the basketball landing on coins and a shield on an arcade floor court",
    },
  },
  {
    slug: "lockin",
    name: "LockIN",
    shortName: "LockIN",
    category: "Health & Fitness",
    status: "live",
    tagline: "Keep your easy runs easy, with a coach in your ear.",
    description:
      "A running coach for iPhone and Apple Watch that shows your heart-rate training zone and tells you, out loud, when you drift outside it.",
    longDescription:
      "LockIN uses your Apple Watch heart rate to show your training zone and tells you, out loud, when you drift outside it. Hear the cue, adjust your pace, and keep running. Seven coaches each have their own voice: Elise is free for everyone, and Premium adds Nova, Mark, Finn, Theo, June and Dez. Pick a plan for 5K, 10K, half marathon or marathon, or for building base, getting fit, learning to run, staying fit or coming back from a break. Replay your runs on a map, bring in past runs from Apple Health, and build an Apple Music mix that fits the length of your run.",
    icon: "/assets/apps/lockin/icon.png",
    rating: 0,
    ratingsCount: 0,
    price: "Free",
    ageRating: "4+", // matches the live App Store listing (checked 2026-11-17); the site said 9+ before 1.1
    size: "62.4 MB",
    developer: APP_STORE_SELLER,
    features: [
      "Seven coaches, each with their own voice — Elise is free, Premium adds six more",
      "Your heart rate against your personal training band, on Apple Watch and iPhone",
      "Spoken cues through your iPhone when you drift outside your zone",
      "A guided field test to help set your training zones",
      "Plans for 5K, 10K, half marathon and marathon, or building base, getting fit, learning to run, staying fit, or coming back from a break",
      "A workouts library, from easy runs with strides to hill repeats",
      "Run history and Maps: replay a route and compare runs on the same loop",
      "Apple Music mixes that fit the length of your run",
      "Premium Health report: zone minutes, running efficiency, heart-rate recovery, resting heart rate, HRV and VO₂max over time",
    ],
    appStoreUrl: "https://apps.apple.com/us/app/lockin-zone-2-running/id6788562182",
    privacyInfo: "Data not linked to you",
    platforms: ["iPhone", "Apple Watch"],
    usesAI: true,
    aiNote: "Drafts playlists with on-device Apple Intelligence — nothing is sent to AI servers.",
    subscription: {
      name: "LockIN Premium",
      period: "per month",
      price: "$5.99",
      note: "An annual plan ($39.99/year) and a one-time lifetime unlock ($99.99) are also available.",
    },
    privacyNotes: [
      {
        heading: "Health & workout data",
        body: "With your permission, LockIN reads from Apple Health: heart rate, resting heart rate, heart rate variability, heart-rate recovery, VO₂max, steps, your workouts and their routes, and your date of birth. It uses them to coach you in real time, set your zones, bring in past runs and build your Health report, and it saves each run back to Apple Health as a workout. All of it stays in Apple Health and on your device — LockIN has no servers, and your health data is never transmitted to us or anyone else, and never used for advertising.",
      },
      {
        heading: "Location",
        body: "If you allow location access, LockIN records your route and pace with GPS during runs. Location is optional — coaching works without it — and routes are stored only on your device.",
      },
      {
        heading: "Apple Music & AI mixes",
        body: "If you connect Apple Music, LockIN plays your library and can draft playlists using Apple Intelligence, entirely on your device. Building a mix sends only catalog searches (like genre or song titles) to Apple Music — never your health, workout, or location data.",
      },
    ],
    // 1.1 sends crash and hang reports to Sentry in Release builds
    // (sendDefaultPii, screenshots and view hierarchy off; no analytics or ad SDKs).
    privacyCollection: {
      summary:
        "LockIN keeps your health and training data on your devices; it only sends crash reports to Sentry.",
      paragraphs: [
        "LockIN has no accounts and no servers of its own. The one thing it sends is crash reports: when the app crashes or freezes, it sends a report to Sentry, our crash-reporting service, so we can find and fix the bug. A report contains technical details such as the device model, iOS version, app version and the steps inside the app that led to the crash. It never contains your health data, location, routes, name or email, and it is not linked to you or used for tracking or advertising. There are no analytics or advertising SDKs.",
      ],
      label: "Data Not Linked to You — Diagnostics",
    },
    legalEffectiveDate: "December 2, 2026", // LockIN 1.1: crash reporting via Sentry. Set to the day this goes live.
    disclaimers: [
      "LockIN is a fitness training tool, not a medical device. Heart-rate zones and coaching cues are general fitness guidance, not medical advice — consult a qualified physician before starting a new training program, especially if you have a heart condition.",
    ],
    legal: { privacy: "/apps/lockin/privacy", terms: "/apps/lockin/terms" },
    landingPath: "/lockin",
    accent: "#65A30D",
    tint: "rgba(132,204,22,.13)",
    iconBg: "#101509",
    fallbackGlyph: "◉",
    lead: "Keep your easy runs easy, with a coach in your ear.",
    screenHeadline: "Stay in your zone.",
    showcaseFeatures: [
      { glyph: "∿", title: "Your zone, live", desc: "Your heart rate against your training band.", clip: "zone" },
      { glyph: "◉", title: "Seven coaches", desc: "Elise is free. Premium adds six more.", clip: "coaches" },
      { glyph: "▤", title: "A plan for your goal", desc: "From learning to run to the marathon.", clip: "plan" },
    ],
    // Runners watch the wrist, not the phone: the run itself is shown on the
    // watch, and the phone shows the day's plan.
    screen: {
      kind: "image",
      src: "/assets/apps/lockin/screen-1.png",
      alt: "LockIN's Today screen: keep it easy, a 30-minute run in the 138–150 bpm band, and a Start today's run button",
    },
    watchScreen: {
      src: "/assets/apps/lockin/watch-locked.png",
      alt: "LockIN on Apple Watch mid-run: 144 bpm inside the 138–150 training band",
    },
  },
  {
    slug: "count21",
    name: "Count21",
    shortName: "Count21",
    category: "Education",
    status: "live",
    tagline: "A clear idea. A little practice.",
    description:
      "A Hi-Lo card-counting trainer for iPhone and iPad — short lessons, focused drills, and a practice table that explains your decisions.",
    longDescription:
      "Count21 teaches blackjack card counting one skill at a time. Seven lessons take you from why counting works through Hi-Lo values, running and true count, basic strategy, deviations and betting concepts — each ending in a ten-question check. Five self-paced drills build fast recall, and a six-deck practice table reviews every decision, separating decision accuracy from whether you won the hand. Inspect the shoe, replay any shuffle seed, and export your hand history. Count21 is an educational simulation: no real-money play, no live-game tracking.",
    icon: "/assets/apps/count21/icon.png",
    rating: 0,
    ratingsCount: 0,
    price: "Free",
    ageRating: "18+",
    size: "3.7 MB",
    developer: APP_STORE_SELLER,
    features: [
      "Seven Hi-Lo lessons, each ending in a ten-question check",
      "Five drills: card values, running count, true count, basic strategy, deviations",
      "Six-deck practice table (S17, DAS, late surrender) with a review of every decision",
      "Count checks after each hand and optional strategy hints",
      "Shoe inspection, reproducible shuffle seeds and CSV hand-history export",
      "Accuracy, pace and practice-day tracking — all on your device",
      "Dedicated iPhone and iPad layouts, light and dark appearance",
    ],
    appStoreUrl: "https://apps.apple.com/us/app/count21-blackjack-practice/id6815519440",
    privacyInfo: "No data collected",
    platforms: ["iPhone", "iPad"],
    inAppPurchases: [{ name: "Count21 Complete (one-time)", price: "$14.99" }],
    privacyNotes: [
      {
        heading: "Practice data",
        body: "Lesson progress, drill results, hand history and preferences are stored only on your device. There is no Count21 account or cloud sync. Settings › Delete practice data removes them.",
      },
    ],
    disclaimers: [
      "Count21 is an educational simulation. It does not offer real-money gambling, track live games, or guarantee results. All practice cards are generated within the app.",
    ],
    legal: { privacy: "/count21/privacy", terms: "/apps/count21/terms" },
    legalEffectiveDate: "September 22, 2026",
    landingPath: "/count21",
    accent: "#895600",
    tint: "rgba(237,181,76,.16)",
    iconBg: "#EDB54C",
    fallbackGlyph: "♠",
    lead: "Learn to count cards, one idea at a time.",
    screenHeadline: "Learn the method.",
    showcaseFeatures: [
      { glyph: "①", title: "Seven lessons", desc: "From card values to deviations.", clip: "lesson" },
      { glyph: "±", title: "Five drills", desc: "Fast recall, with guidance when you need it.", clip: "drill" },
      { glyph: "♠", title: "Practice table", desc: "Every decision reviewed, honestly.", clip: "table" },
    ],
    screen: {
      kind: "image",
      src: "/assets/apps/count21/screen-1.png",
      alt: "Count21 Learn screen showing three of seven Hi-Lo lessons complete and the True count lesson up next",
    },
  },
  {
    slug: "brighterstart",
    name: "BrighterStart",
    shortName: "BrighterStart",
    category: "Productivity",
    status: "live",
    tagline: "The alarm that walks you into your day",
    description:
      "A wake-up app that doesn't stop at the alarm — dismissing it walks you straight into a guided morning routine.",
    longDescription:
      "BrighterStart is a wake-up app that doesn't stop at the alarm. Its alarm rings with Clock-level reliability — through silent mode and Focus — and turning it off starts your morning. After a quick wake-up task, BrighterStart walks you through a guided routine, one step at a time, mirrored to your Lock Screen and Dynamic Island. Built for anyone who wins the alarm and still loses the morning.",
    icon: "/assets/apps/brighterstart/icon.png",
    rating: 5.0,
    ratingsCount: 1,
    price: "Free",
    ageRating: "9+", // recalculated 2026-08 under Apple's new questionnaire (Health or Wellness Topics)
    size: "6.7 MB", // the live 1.0 build
    developer: APP_STORE_SELLER,
    features: [
      "A reliable alarm that breaks through silent mode and Focus",
      "Turn off the alarm and a guided, timed routine starts, one step at a time",
      "Routine timeline on the Lock Screen and Dynamic Island",
      "A wake-up check that rings again, for up to 45 minutes, if you fall back asleep",
      "Wake-rhythm trends and a gentle wake-earlier goal",
      "Guilt-free streaks — skip days don't break them",
    ],
    appStoreUrl: "https://apps.apple.com/us/app/brighterstart/id6745766308",
    // 2.0 went to App Review on 2026-12-23 and releases by itself once approved.
    // Remove this block that day, and update size, rating and ratingsCount.
    upcoming: {
      version: "2.0",
      notes: "The all-new BrighterStart: a reliable alarm, a quick wake-up task, and a guided morning routine that starts the moment you're up.",
      today: "Version 1.0 on the App Store is the original BrighterStart routines app.",
    },
    privacyInfo: "No data collected",
    platforms: ["iPhone", "iPad"],
    inAppPurchases: [
      { name: "BrighterStart Yearly", price: "$39.99" },
      { name: "BrighterStart Monthly", price: "$9.99" },
      { name: "BrighterStart Lifetime", price: "$49.99" },
    ],
    subscription: {
      name: "BrighterStart Yearly",
      period: "per year",
      price: "$39.99",
      note: "Starts with a 14-day free trial. A monthly plan ($9.99/month) and a one-time Lifetime purchase ($49.99) are also available.",
    },
    // Privacy specifics (HealthKit, Screen Time blocker, camera/motion)
    // live in the bespoke policy at /brighterstart/privacy.
    disclaimers: [
      "BrighterStart is a wellness and productivity tool, not a medical device or mental-health treatment. It does not diagnose, treat, or cure ADHD, insomnia, or any other condition, and it is not a substitute for advice from a qualified healthcare professional.",
      "BrighterStart is built to ring dependably, but no app can ring on a phone that is powered off, out of battery, or where alarm permissions have been revoked. Don't rely on it as your only alarm in situations where missing a wake-up could put you or others at risk.",
      "The evening app blocker is a self-management tool you turn on, configure, and can end yourself from inside the app. It is not a parental control and should not be relied on as one.",
    ],
    legal: { privacy: "/brighterstart/privacy", terms: "/brighterstart/terms" },
    landingPath: "/brighterstart",
    accent: "#AC471C",
    tint: "rgba(238,115,59,.1)",
    iconBg: "#E1F3FF",
    fallbackGlyph: "☀",
    lead: "The alarm that walks you into your day.",
    screenHeadline: "Wake up — then keep going.",
    showcaseFeatures: [
      { glyph: "◔", title: "An alarm that means it", desc: "Rings through silent mode and Focus.", clip: "alarm" },
      { glyph: "✓", title: "One thing at a time", desc: "A single step fills the screen, with its own timer.", clip: "steps" },
      { glyph: "▷", title: "Straight into a routine", desc: "Dismissing the alarm starts your morning.", clip: "routine" },
    ],
    screen: {
      kind: "image",
      src: "/assets/apps/brighterstart/home-2-0.png",
      alt: "BrighterStart Home showing the next wake time, 6:30, above a paper sun",
    },
  },
  {
    slug: "guiding-light",
    name: "Guiding Light",
    shortName: "Guiding",
    category: "Reflection",
    status: "live",
    tagline: "A daily verse, a private journal, a gentle companion",
    description:
      "A Bible journal with a daily cited verse, a private encrypted journal, and a companion that asks good questions.",
    longDescription:
      "Guiding Light is a daily Bible journal and reflection companion. Each morning brings a cited Scripture verse, and each evening a short reflection — with room to respond in a private, encrypted journal that never leaves your device unprotected. A gentle companion asks good questions and points to verified Scripture (never easy answers), while an on-device memory layer quietly surfaces recurring themes and answered prayers from your own writing. Five offline translations, audio narration, and no streak guilt — just begin again.",
    icon: "/assets/apps/guiding-light/icon.png",
    rating: 0,
    ratingsCount: 0,
    price: "Free",
    ageRating: "4+",
    size: "42.8 MB",
    developer: APP_STORE_SELLER,
    features: [
      "A daily cited verse each morning, and a short evening reflection",
      "Private journal, encrypted on your device and unlocked with Face ID",
      "A gentle companion that asks questions and cites real Scripture",
      "Themes and answered prayers, noticed on-device from your own writing",
      "Guided modes: gratitude, prayer, sermon notes, SOAP, Examen, and more",
      "Audio narration with read-along, cached for offline listening",
      "Five offline translations — every verse shows its citation",
    ],
    appStoreUrl: "https://apps.apple.com/us/app/guiding-light-bible-journal/id6787506100",
    privacyInfo: "Data not linked to you",
    platforms: ["iPhone"],
    usesAI: true,
    aiNote: "Uses AI to assist with reflection prompts.",
    subscription: {
      name: "Guiding Light Plus",
      period: "per month", // EDITABLE — confirm which plan to headline
      price: "$4.99",
      note: "Annual ($49.99/year), family ($79.99/year), and one-time lifetime ($99.99) options are also available. Journaling, your full history, the daily verse, and export are never paywalled.",
    },
    legal: { privacy: "/guidinglight/privacy", terms: "/guidinglight/terms" },
    landingPath: "/guidinglight",
    accent: "#C28A2C",
    tint: "rgba(194,138,44,.12)",
    iconBg: "#101010",
    fallbackGlyph: "✦",
    lead: "A daily verse, a private journal, and a gentle companion.",
    screenHeadline: "A quiet daily rhythm.",
    showcaseFeatures: [
      { glyph: "✦", title: "Daily verse", desc: "Cited Scripture each morning, with room to respond.", clip: "verse" },
      { glyph: "✎", title: "Private journal", desc: "Encrypted on your device, never sold, never mined.", clip: "journal" },
      { glyph: "❍", title: "A gentle companion", desc: "Good questions — never easy answers.", clip: "companion" },
    ],
    screen: {
      kind: "image",
      src: "/assets/apps/guiding-light/screen-1.png",
      alt: "Guiding Light's Today screen with a cited Psalm, a reading streak, and today's reading plan",
    },
  },
  {
    // Slug stays `hoops-connect` so URLs and legal paths survive the rename.
    slug: "hoops-connect",
    name: "Hoops Slate", // renamed in-app July 2026; trademark check still pending
    shortName: "Slate",
    category: "Games",
    status: "live",
    tagline: "Six daily basketball puzzles",
    description:
      "A daily basketball puzzle suite: six quick games on one fresh slate, every day.",
    longDescription:
      "Hoops Slate is a daily basketball puzzle suite in the spirit of the great newspaper games. Every day brings a fresh slate of six: Box Out (a crossword of player last names), Hoop Connections (group 16 names into four fours), Lineup (pin down the mystery player in eight guesses), Journey (name the player from their career path), Crossover (spot the odd one out), and HoopGrid (fill the 3×3). Build a daily streak by finishing any of today's puzzles, win or lose. Finish the slate to share a spoiler-free front page, or send a score link and compare a week with friends. It plays offline, with no account needed.",
    icon: "/assets/apps/hoops-connect/icon.png",
    rating: 0,
    ratingsCount: 0,
    price: "Free",
    ageRating: "4+",
    size: "28.1 MB",
    developer: APP_STORE_SELLER,
    features: [
      "Six daily games: Box Out, Hoop Connections, Lineup, Journey, Crossover, HoopGrid",
      "One fresh hand-curated slate every day",
      "Daily streaks for finishing any of today's puzzles, win or lose, and a career Box Score",
      "Score links and leagues for comparing a week with friends",
      "A spoiler-free front page to share when you finish the slate",
      "The past 30 days, practice and themed Lineup collections with Pro",
      "No ads, no account, and it plays offline",
    ],
    appStoreUrl: "https://apps.apple.com/us/app/hoop-slate/id6788613770",
    privacyInfo: "No data collected",
    platforms: ["iPhone"],
    subscription: {
      name: "Hoops Slate Pro",
      period: "per month",
      price: "$2.99",
      note: "An annual plan ($9.99/year) and a one-time Lifetime unlock ($24.99) are also available.",
    },
    disclaimers: [
      "Hoops Slate is an independent puzzle game. It is not affiliated with, endorsed by, or sponsored by the NBA or any team, league, or player. Player names and factual sports information are used solely for informational and puzzle purposes.",
    ],
    legal: { privacy: "/hoopsconnect/privacy", terms: "/apps/hoops-connect/terms" },
    landingPath: "/hoopsconnect",
    accent: "#D2742E",
    tint: "rgba(210,116,46,.12)",
    iconBg: "#f4f3f0",
    fallbackGlyph: "🏀",
    lead: "Six daily basketball puzzles, one slate.",
    screenHeadline: "One slate a day.",
    showcaseFeatures: [
      { glyph: "◎", title: "Six daily games", desc: "Now with Box Out, a crossword of player names.", clip: "crossword" },
      { glyph: "≡", title: "Hand-curated", desc: "Every slate checked against the record books.", clip: "connections" },
      { glyph: "↗", title: "Challenge friends", desc: "Send a score link and compare the week.", clip: "friends" },
    ],
    screen: {
      kind: "image",
      src: "/assets/apps/hoops-connect/home-1-1.png",
      alt: "Hoops Slate's home screen with today's six games: Lineup, Connections, Journey, Crossover, HoopGrid and Box Out",
    },
  },
  {
    slug: "passphoto",
    name: "PassPhoto", // passport photos only since 2026-12-21; copy follows specs/01-product-spec.md in the app repo
    shortName: "PassPhoto",
    category: "Photography",
    status: "coming-soon",
    hidden: true, // Its sample photo looks wrong; bring it back with a better one (Ryan, 2026-12-29)
    tagline: "US passport photos, checked on your iPhone",
    description:
      "Your real photo, checked against US passport rules before you save or print it.",
    longDescription:
      "PassPhoto takes and checks US passport photos. Cues on screen and out loud help you line up, then it counts down and takes the photo. It measures head height, background, light, focus and tilt against the US rules, and tells you how to fix what doesn't pass. Your photo is cropped, straightened and resized, and never edited, because passport photos can't be. Save a digital file for renewing online, or a 4×6 sheet with two exact 2×2 inch photos. Everything happens on your iPhone, and nothing is uploaded.",
    icon: "/assets/apps/passphoto/icon.png",
    rating: 0,
    ratingsCount: 0,
    price: "Free",
    ageRating: "4+",
    size: "—",
    developer: APP_STORE_SELLER,
    features: [
      "Cues on screen and out loud, with a countdown when you're lined up",
      "Checks head height, background, light, focus, tilt and more, with a fix for each",
      "Tips for adults, children and babies",
      "Cropped, straightened and resized only, never edited",
      "A digital file for renewing online",
      "A 4×6 sheet with two exact 2×2 inch photos and a ruler to check the print",
      "Free to check a photo. $7.99 once to save or print, with no subscription",
      "Photos are never uploaded",
    ],
    privacyInfo: "No data collected",
    platforms: ["iPhone"],
    // $7.99 is Ryan's pick of 2026-12-29. Set the same price in App Store Connect before launch.
    inAppPurchases: [{ name: "PassPhoto Unlock (one-time)", price: "$7.99" }],
    privacyNotes: [
      {
        heading: "Your photos",
        body: "Photos are taken, checked and prepared entirely on your iPhone. Nothing you take or choose is ever uploaded. Photos you finish stay in the app on your iPhone until you delete them, and are saved to your photo library only when you ask.",
      },
      {
        heading: "Camera",
        body: "The camera is used only to take your photo, with live framing guidance computed on-device. Camera frames are analyzed in the moment and never stored or transmitted.",
      },
    ],
    disclaimers: [
      "PassPhoto checks photos against the published US passport photo rules, but the State Department makes the final decision. PassPhoto is an independent app and is not affiliated with any government agency.",
    ],
    legal: { privacy: "/apps/passphoto/privacy", terms: "/apps/passphoto/terms" },
    accent: "#3B6FD4",
    tint: "rgba(59,111,212,.12)",
    iconBg: "#E4ECFA",
    fallbackGlyph: "▣",
    lead: "Your real photo, checked against US passport rules.",
    screenHeadline: "Frame. Check. Print.",
    showcaseFeatures: [
      { glyph: "◎", title: "Live coaching", desc: "Cues on screen and out loud, then a countdown." },
      { glyph: "✓", title: "Checked, never edited", desc: "Head height, background, light and more." },
      { glyph: "▣", title: "Never uploaded", desc: "Every pixel processed on your iPhone." },
    ],
    screen: {
      kind: "image",
      src: "/assets/apps/passphoto/review-1-0.png",
      alt: "PassPhoto's review screen: a sample photo that passes every check, with its head height measured at 1.18 inches",
    },
  },
  {
    slug: "daily-proverb",
    name: "Daily Proverb",
    shortName: "Proverb",
    category: "Lifestyle",
    status: "live",
    tagline: "One proverb a day, beautifully set",
    description:
      "A clean, distraction-free way to read, journal, and reflect on the Book of Proverbs — one verse a day.",
    longDescription:
      "Daily Proverb (formerly Daily Wisdom) serves one verse a day from the Book of Proverbs — 365 curated proverbs in a clean, distraction-free reader. Save favorites, keep private journal notes on any verse, and build a gentle reading streak. Beautiful share cards, Home and Lock Screen widgets, and up to three daily reminders keep wisdom close; favorites and notes sync privately across your devices through iCloud.",
    icon: "/assets/apps/daily-proverb/icon.png",
    rating: 5.0,
    ratingsCount: 2,
    price: "Free",
    ageRating: "4+",
    size: "13.5 MB",
    developer: APP_STORE_SELLER,
    features: [
      "A daily proverb, from a library of 365 curated verses",
      "Per-verse journal notes and favorites, synced via iCloud",
      "Reading streaks and beautiful shareable verse cards",
      "Home Screen and Lock Screen widgets",
      "Up to three daily reminder notifications",
      "Four translations — NIV free; KJV, NLT, and ESV with Premium",
      "Dark mode and adjustable text sizes",
    ],
    appStoreUrl: "https://apps.apple.com/us/app/daily-wisdom-book-of-proverbs/id977329614",
    privacyInfo: "No data collected",
    platforms: ["iPhone", "iPad"],
    inAppPurchases: [
      { name: "Premium (monthly)", price: "$2.99" },
      { name: "Premium (annual)", price: "$19.99" },
      { name: "Lifetime Premium", price: "$39.99" },
    ],
    subscription: {
      name: "Daily Proverb Premium",
      period: "per month", // EDITABLE — confirm live pricing once the 3.0 update ships
      price: "$2.99",
      note: "An annual plan ($19.99/year) and a one-time Lifetime unlock ($39.99) are also available; monthly and annual include a 3-day free trial.",
    },
    upcoming: {
      version: "3.0",
      notes: "A complete refresh: a 365-verse library, journal notes, reading streaks, widgets, and four translations.",
      today: "Until then it's listed on the App Store as Daily Wisdom.",
    },
    privacyNotes: [
      {
        heading: "iCloud sync",
        body: "Favorites and journal notes are stored in your private iCloud database so they follow you between devices. They live in your personal Apple account — we run no servers, and we can never read them.",
      },
      {
        heading: "Notifications",
        body: "Daily reminders are scheduled locally on your device at times you choose. Nothing about your reading habits is sent anywhere.",
      },
    ],
    legal: { privacy: "/apps/daily-proverb/privacy", terms: "/apps/daily-proverb/terms" },
    landingPath: "/dailyproverb",
    accent: "#6FA382",
    tint: "rgba(111,163,130,.14)",
    iconBg: "#E7EFEA",
    fallbackGlyph: "✦",
    lead: "One proverb a day, beautifully set.",
    screenHeadline: "A small daily pause.",
    showcaseFeatures: [
      { glyph: "✦", title: "A verse a day", desc: "365 proverbs, one idea at a time.", clip: "verse" },
      { glyph: "✎", title: "Journal & favorites", desc: "Keep what resonates, privately.", clip: "favorite" },
      { glyph: "—", title: "No feeds", desc: "Just a moment to think.", clip: "reflect" },
    ],
    screen: {
      kind: "image",
      src: "/assets/apps/daily-proverb/screen-1.png",
      alt: "Daily Proverb's Today screen with a Proverbs verse, reading streak, and saved reflection",
    },
  },

  // ——— Not on the home page; detail and legal pages stay up ———
  {
    slug: "hoopstrivia2",
    name: "Hoops Trivia 2.0",
    shortName: "Hoops 2.0",
    category: "Games",
    status: "coming-soon",
    featured: false, // Ball Around the World took its place on the home page (Ryan, 2026-12-29)
    tagline: "Know the game. Build your court.",
    description:
      "A new basketball board game: roll through the neighborhood, answer trivia, build your court and put together your team. Coming soon for iPhone and iPad.",
    longDescription:
      "Hoops Trivia 2.0 brings basketball knowledge to a neighborhood board game. Roll two dice around the block, take on trivia for extra rewards and turn an empty court into your home court. Scout players, choose your five and take your team into a home game. This new game is in development for iPhone and iPad; the preview shows the current build.",
    icon: "/assets/apps/hoopstrivia2/icon.png",
    rating: 0,
    ratingsCount: 0,
    price: "Free",
    ageRating: "—",
    size: "—",
    developer: APP_STORE_SELLER,
    features: [
      "A neighborhood board with two-dice turns",
      "Basketball trivia for extra rewards",
      "Build and upgrade your home court",
      "Scout players and choose your starting five",
      "Take your team into home games",
      "Collect basketball art through play",
    ],
    privacyInfo: "Details before launch",
    platforms: ["iPhone", "iPad"],
    legal: { privacy: "/hoopstrivia2/privacy", terms: "/hoopstrivia2/terms" },
    legalEffectiveDate: "October 18, 2026",
    landingPath: "/hoopstrivia2",
    disclaimers: [
      "Hoops Trivia 2.0 is an independent basketball game. It is not affiliated with, endorsed by, or sponsored by the NBA or any team, league, or player.",
    ],
    accent: "#1152B8",
    tint: "rgba(17,82,184,.12)",
    iconBg: "#17458B",
    fallbackGlyph: "🏀",
    lead: "Your knowledge. Your team. Your home court.",
    screenHeadline: "Build your home court.",
    showcaseFeatures: [
      { glyph: "⚄", title: "Roll the block", desc: "Two dice. A neighborhood of possibilities." },
      { glyph: "?", title: "Know your hoops", desc: "Turn basketball knowledge into rewards." },
      { glyph: "⌂", title: "Make it yours", desc: "Build your court and choose your five." },
    ],
    screen: {
      kind: "image",
      src: "/assets/apps/hoopstrivia2/screen-1.png",
      alt: "Hoops Trivia 2.0 development build showing two orange dice, the basketball mascot and a neighborhood board around a home court",
    },
  },
  {
    slug: "hoops-trivia",
    name: "Hoops Trivia",
    shortName: "Trivia",
    category: "Games",
    status: "live",
    featured: false,
    tagline: "Test your knowledge on all things basketball",
    description:
      "The original multiple-choice pro basketball trivia game, first released in 2014.",
    longDescription:
      "Hoops Trivia is a multiple-choice pro basketball quiz with Game Center leaderboards, first released in 2014. This App Store listing is the original game. The new Hoops Trivia 2.0 is listed separately as coming soon.",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple5/v4/95/4e/33/954e339a-3839-bf69-0004-e0bf5fb86ff9/mzl.cvpayvfg.jpg/200x200bb.png",
    rating: 5.0,
    ratingsCount: 1,
    price: "$1.99",
    ageRating: "4+",
    size: "13.7 MB",
    developer: APP_STORE_SELLER,
    features: [
      "Multiple-choice pro basketball trivia",
      "Game Center leaderboards",
      "Completely ad-free experience",
      "Offline play, no internet required",
    ],
    appStoreUrl: "https://apps.apple.com/us/app/hoops-trivia/id935030148",
    privacyInfo: "No data collected", // EDITABLE — confirm against the App Store privacy label
    platforms: ["iPhone", "iPad", "Mac", "Apple Vision"],
    gameCenter: true,
    legal: { privacy: "/apps/hoops-trivia/privacy", terms: "/apps/hoops-trivia/terms" },
    disclaimers: [
      "Hoops Trivia is an independent trivia game. It is not affiliated with, endorsed by, or sponsored by the NBA or any team, league, or player. Player names and factual sports information are used solely for informational and trivia purposes.",
    ],
    accent: "#2F7DD1",
    tint: "rgba(47,125,209,.12)",
    iconBg: "#E2ECFA",
    fallbackGlyph: "🏀",
    lead: "Pro basketball trivia, ad-free.",
    screenHeadline: "Test your knowledge.",
    showcaseFeatures: [
      { glyph: "◉", title: "Multiple choice", desc: "Records, Finals, legends and rules." },
      { glyph: "≡", title: "Every era", desc: "From the first seasons to today." },
      { glyph: "↗", title: "Game Center", desc: "Leaderboards and achievements." },
    ],
    screen: { kind: "mock", component: "HoopsMock" },
  },
];

/** Every app the site lists. */
export const APPS: AppEntry[] = CATALOG.filter((a) => !a.hidden);
/** next.config.ts sends these pages to the home page for now. */
export const HIDDEN_APPS: AppEntry[] = CATALOG.filter((a) => a.hidden);

/** Apps shown in the home showcase, phone grid, and studio links. */
export const FEATURED_APPS: AppEntry[] = APPS.filter((a) => a.featured !== false);

export function getApp(slug: string): AppEntry | undefined {
  return CATALOG.find((a) => a.slug === slug);
}

/** "Version 2.0 coming soon" for apps whose screenshots show an unreleased update. */
export function upcomingLabel(app: AppEntry | undefined): string | null {
  return app?.upcoming ? `Version ${app.upcoming.version} coming soon` : null;
}

/**
 * iOS Safari's Smart App Banner (the native Get/Open row at the top of the
 * page), spread into a page's `metadata`. Empty until the App Store listing
 * matches the site: the app must be live, and while `upcoming` is set the
 * banner would show the old listing's name and icon. Removing `upcoming` at
 * launch turns it on. The apps don't read incoming URLs, so no app-argument.
 */
export function smartAppBanner(slug: string): Pick<Metadata, "itunes"> {
  const app = getApp(slug);
  if (app?.status !== "live" || app.upcoming) return {};
  const appId = app.appStoreUrl?.match(/\/id(\d+)/)?.[1];
  return appId ? { itunes: { appId } } : {};
}
