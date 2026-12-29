import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import { getApp, smartAppBanner } from "@/lib/apps";
import { navScene } from "../components/nav/navScene";
import "./kartfuffle.css";

// Landing page for Kartfuffle, coming soon. This URL is the Marketing URL in
// App Store Connect. Facts mirror release/metadata/listing-copy.md in the game's
// repo and src/lib/apps.ts, so update them together.
// Before launch: no price and no App Store badge on this page.

const display = localFont({ src: "../../fonts/barlow-condensed-black.ttf", weight: "900", variable: "--font-kfl-display", display: "swap" });
const text = localFont({ src: "../../fonts/nunito.woff2", weight: "400 900", variable: "--font-kfl-text", display: "swap" });

const NAV_SCENE = { bg: "#0c1422", ink: "#ffffff", muted: "#b8c4d6", accent: "#ffb81f" };
const ART = "/assets/apps/kartfuffle";
const TITLE = "Kartfuffle: race the people next to you";
const DESCRIPTION =
  "Kart racing for two to four people on nearby iPhones. Everyone gets a secret mission. No internet, accounts or ads. Coming soon.";
const OG = { url: `${ART}/og.png`, width: 1200, height: 630, alt: "The Kartfuffle logo over its four drivers, Nell, Kit, Bea and Otis. Race the people next to you." };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/kartfuffle" },
  ...smartAppBanner("kartfuffle"),
  openGraph: { type: "website", url: "/kartfuffle", title: TITLE, description: DESCRIPTION, images: [OG] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG] },
};

const STEPS = [
  { title: "Host or join", body: "One person taps Host. Everyone else taps Join. Computer karts take any empty places." },
  { title: "Read your secret", body: "Your mission shows on your screen only. Bump Kit twice. Take two jumps. Beat Bea." },
  { title: "Race", body: "Drag to steer. Hold to drift, let go on green, and you get a boost." },
  { title: "Tell all", body: "After the podium, one player’s secret goes up on every screen. Then race again." },
];

const CREW = [
  { name: "Nell", src: "nell", line: "Builds things that almost work." },
  { name: "Kit", src: "kit", line: "Proud of his fourth-place trophy." },
  { name: "Bea", src: "bea", line: "Has read the rules. All of them." },
  { name: "Otis", src: "otis", line: "Will high-five anyone." },
];

const WORLDS = [
  { name: "Island", src: "island", alt: "Nell's blue buggy jumping off a wooden ramp beside the sea" },
  { name: "Mountain", src: "mountain", alt: "Nell's kart sliding under bamboo arches hung with lanterns" },
  { name: "Space", src: "space", alt: "Nell's hover kart inside a golden bubble among purple crystals" },
  { name: "River", src: "river", alt: "Nell's raft bouncing across the water under a red canyon wall" },
  { name: "Snow", src: "snow", alt: "Nell's snowmobile crossing blue ice toward tall frozen cliffs" },
  { name: "Reef", src: "reef", alt: "Nell's bubble-topped kart racing past a shipwreck underwater" },
];

const PROMISES = [
  { title: "Only the people near you", body: "No online play, strangers or chat." },
  { title: "No internet needed", body: "The iPhones talk straight to each other." },
  { title: "Nothing collected", body: "No accounts, ads or tracking. Your progress stays on your iPhone." },
];

export default function KartfufflePage() {
  const app = getApp("kartfuffle");
  return (
    <div className={`kfl ${display.variable} ${text.variable}`} {...navScene(NAV_SCENE)}>
      <section className="kfl-hero">
        <div className="kfl-wrap">
          <h1 className="kfl-logo">
            <Image src={`${ART}/wordmark.webp`} alt="Kartfuffle" width={1200} height={400} priority sizes="(max-width: 720px) 88vw, 560px" />
          </h1>
          <p className="kfl-tag">Race the people next to you.</p>
          <p className="kfl-lede">
            Two to four of you, each on your own iPhone, in the same kart race. Everyone has a secret
            mission.
          </p>
          <div className="kfl-ctas">
            <Link href="/#notify" className="kfl-btn"><span>Tell me when it&rsquo;s out</span></Link>
            <span className="kfl-soon">Coming soon to iPhone</span>
          </div>
          {/* REPLACE before launch: a Simulator capture (December 2026), not a final App Store screenshot. */}
          <div className="kfl-phone">
            <Image
              src={`${ART}/screen-1.webp`}
              alt="The start of an Island race in Kartfuffle: a big number three over four karts, with Nell's yellow buggy in front"
              width={1966}
              height={904}
              priority
              sizes="(max-width: 960px) 94vw, 900px"
            />
          </div>
        </div>
      </section>

      <section className="kfl-wrap kfl-section">
        <h2>How a race goes</h2>
        <ol className="kfl-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <b aria-hidden="true">{i + 1}</b>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="kfl-band">
        <div className="kfl-wrap kfl-secret">
          <Image src={`${ART}/nell-reveal.webp`} alt="Nell looking shocked at a tiny wind-up copy of herself" width={512} height={512} sizes="(max-width: 760px) 70vw, 400px" />
          <div>
            <h2>First place isn&rsquo;t always the winner</h2>
            <p>
              You get points for where you finish, and three more for pulling off your mission. So the
              friend who keeps bumping you may have a very good reason.
            </p>
          </div>
        </div>
      </section>

      <section className="kfl-wrap kfl-section">
        <h2>Six worlds to race in</h2>
        <ul className="kfl-worlds">
          {WORLDS.map((w) => (
            <li key={w.name}>
              <Image src={`${ART}/world-${w.src}.webp`} alt={w.alt} width={1200} height={541} sizes="(max-width: 640px) 92vw, (max-width: 960px) 46vw, 350px" />
              <h3>{w.name}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="kfl-band kfl-band-teal">
        <div className="kfl-wrap kfl-section">
          <h2>The League of Terrible Inventions</h2>
          <p className="kfl-intro">
            A battered parcel turns up from Nell&rsquo;s very first invention, a little robot called
            Pip. So she goes after it, with three friends whose inventions are no better. It&rsquo;s a
            48&#8209;race story across 14 worlds, and you can play it alone.
          </p>
          <ul className="kfl-crew">
            {CREW.map((c) => (
              <li key={c.name}>
                <Image src={`${ART}/${c.src}.webp`} alt="" width={512} height={512} sizes="(max-width: 640px) 44vw, 240px" />
                <h3>{c.name}</h3>
                <p>{c.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="kfl-wrap kfl-section">
        <h2>Friends never have to pay</h2>
        <p className="kfl-intro">
          The download includes the first four story races, Quick Race in all six worlds, and joining
          any friend&rsquo;s race. You can host two races as well. Want more? The Party Pass
          lets you host as often as you like. The Full Game does that and opens the other 44 story
          races. Each is paid once, and neither is a subscription.
        </p>
        <div className="kfl-promises">
          {PROMISES.map((p) => (
            <div key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="kfl-close">
        <div className="kfl-wrap">
          <h2>Find someone to race</h2>
          <Link href="/#notify" className="kfl-btn"><span>Tell me when it&rsquo;s out</span></Link>
          <p className="kfl-fine">
            For iPhone with iOS 17 or later. Some art, voices and music were made with AI tools.
          </p>
          <nav className="kfl-links" aria-label="Kartfuffle links">
            <Link href="/kartfuffle/support">Support</Link>
            <Link href={app?.legal?.privacy ?? "/privacy"}>Privacy</Link>
            <Link href={app?.legal?.terms ?? "/terms"}>Terms</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
