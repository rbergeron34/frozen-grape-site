import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import { smartAppBanner } from "@/lib/apps";
import { navScene } from "../components/nav/navScene";
import { DATA, KEEP_COMING_BACK, NIGHTLY, PLUS, PRIVATE, SHOTS, glowcountLinks } from "./content";
import "./glowcount.css";

// Bespoke, app-branded landing page for Glowcount, on the app's night palette
// (docs/03-design-tokens.md) and its type (Baloo 2 + Atkinson Hyperlegible).
// Text mirrors release/website-content/landing.md in the Glowcount app repo;
// facts live in ./content.ts and src/lib/apps.ts — update them together.
// This URL is the Marketing URL in App Store Connect.

const NAV_SCENE = { bg: "#06110f", ink: "#f6f1df", muted: "#cdc7b0", accent: "#d8ff6e" };

const display = localFont({
  src: "../../fonts/baloo2-variable.ttf",
  weight: "400 800",
  variable: "--font-gca-display",
  display: "swap",
});
const text = localFont({
  src: [
    { path: "../../fonts/atkinson-hyperlegible-regular.ttf", weight: "400", style: "normal" },
    { path: "../../fonts/atkinson-hyperlegible-bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-gca-text",
  display: "swap",
});

const TITLE = "Glowcount — Paint where the people live.";
const SHARE_DESCRIPTION =
  "A daily geography puzzle: paint where half of a country's people live, on as little land as you can, then watch the lights come on. Coming soon for iPhone.";

export const metadata: Metadata = {
  title: TITLE,
  description: SHARE_DESCRIPTION,
  alternates: { canonical: "/glowcount" },
  ...smartAppBanner("glowcount"),
  openGraph: {
    type: "website",
    url: "/glowcount",
    title: TITLE,
    description: SHARE_DESCRIPTION,
    images: [
      {
        url: "/assets/apps/glowcount/og.png",
        width: 1200,
        height: 630,
        alt: "Glowcount — Paint where the people live. Coming soon for iPhone.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SHARE_DESCRIPTION,
    images: ["/assets/apps/glowcount/og.png"],
  },
};

// Decorative fireflies drifting in the hero: [left %, top %, size px, delay s].
const FIREFLIES: [number, number, number, number][] = [
  [6, 22, 10, 0], [14, 78, 7, 1.6], [31, 12, 6, 3.1], [46, 88, 9, 0.8],
  [58, 18, 7, 2.4], [72, 70, 11, 1.2], [88, 30, 8, 3.6], [94, 84, 6, 0.4],
];

function fireflyStyle([left, top, size, delay]: [number, number, number, number]): CSSProperties {
  return { left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${delay}s` };
}

export default function GlowcountPage() {
  const links = glowcountLinks();
  return (
    <div className={`gca ${display.variable} ${text.variable}`} {...navScene(NAV_SCENE)}>
      <section className="gca-hero">
        <div className="gca-flies" aria-hidden="true">
          {FIREFLIES.map((fly) => (
            <span key={`${fly[0]}-${fly[1]}`} style={fireflyStyle(fly)} />
          ))}
        </div>
        <div className="gca-wrap gca-hero-grid">
          <div>
            <div className="gca-brand">
              <Image src="/assets/apps/glowcount/icon.png" alt="" width={44} height={44} priority />
              <span>Glowcount</span>
              <em>Coming soon</em>
            </div>
            <h1>Paint where the people live.</h1>
            <p className="gca-lede">
              Everyone in a country is hiding as fireflies. Paint where half of them live, on as
              little land as you can, then lock it in and watch the lights come on. A few cities
              hold a surprising share of a country, and Glowcount shows you exactly how little land
              they need.
            </p>
            <div className="gca-ctas">
              <Link href={links.notify} className="gca-btn gca-btn-lantern">Get notified →</Link>
              <Link href={links.details} className="gca-btn gca-btn-ghost">Game details</Link>
            </div>
            <p className="gca-fine">Coming soon to the App Store for iPhone.</p>
          </div>
          <div className="gca-pair">
            <div className="gca-phone gca-phone-back">
              <Image src={SHOTS.painting.src} alt={SHOTS.painting.alt} fill sizes="(max-width: 880px) 50vw, 240px" />
            </div>
            <div className="gca-phone gca-phone-front">
              <Image src={SHOTS.reveal.src} alt={SHOTS.reveal.alt} fill priority sizes="(max-width: 880px) 70vw, 300px" />
            </div>
          </div>
        </div>
      </section>

      <section className="gca-wrap gca-section gca-split">
        <div>
          <h2>Three puzzles every night</h2>
          <ul className="gca-nightly">
            {NIGHTLY.map((n) => (
              <li key={n.title}>
                <strong>{n.title}:</strong> {n.body}
              </li>
            ))}
          </ul>
          <p className="gca-body">New puzzles at midnight, wherever you are.</p>
        </div>
        <div className="gca-phone gca-phone-lg">
          <Image src={SHOTS.tonight.src} alt={SHOTS.tonight.alt} fill sizes="(max-width: 880px) 70vw, 310px" />
        </div>
      </section>

      <section className="gca-wrap gca-section gca-cards">
        <article className="gca-card">
          <h2>Made to keep coming back to</h2>
          <ul className="gca-checks">
            {KEEP_COMING_BACK.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
        <article className="gca-card is-plus">
          <h2>Glowcount Plus</h2>
          <p className="gca-body">{PLUS}</p>
        </article>
      </section>

      <section className="gca-wrap gca-section gca-facts">
        <div>
          <h3>Real data, honestly labeled</h3>
          <p>{DATA}</p>
        </div>
        <div>
          <h3>Private by design</h3>
          <p>{PRIVATE}</p>
        </div>
      </section>

      <footer className="gca-wrap gca-close">
        <h2>Coming soon to the App Store for iPhone.</h2>
        <div className="gca-ctas gca-center-row">
          <Link href={links.notify} className="gca-btn gca-btn-lantern">Get notified →</Link>
        </div>
        <nav className="gca-legal" aria-label="Glowcount links">
          <Link href={links.support}>Support</Link>
          <Link href={links.privacy}>Privacy Policy</Link>
          <Link href={links.terms}>Terms of Use</Link>
          <Link href={links.details}>Game details</Link>
          <Link href="/">Frozen Grape</Link>
        </nav>
      </footer>
    </div>
  );
}
