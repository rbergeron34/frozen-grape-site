import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import { getApp, smartAppBanner, upcomingLabel } from "@/lib/apps";
import { shareTags } from "@/lib/share";
import "./brighterstart.css";
import { AppStoreBadge } from "../components/AppStoreBadge";
import { navScene } from "../components/nav/navScene";

// The top nav takes on this page's palette.
const NAV_SCENE = { bg: "#e1f3ff", ink: "#10304a", muted: "#3f5c73", accent: "#ee733b" };

// Branded landing page — the marketing voice and sky palette come from the
// app itself (see the app repo's design brief and App Store metadata).

const nunito = localFont({ src: "../../fonts/nunito.woff2", weight: "700 900" });

const app = getApp("brighterstart");
const APP_STORE_URL = app?.appStoreUrl ?? "/apps/brighterstart";
const UPCOMING = upcomingLabel(app);

export const metadata: Metadata = {
  title: "BrighterStart — Wake up and actually get up.",
  description:
    "Turn off your alarm and your morning starts, one step at a time. Private by design. Try it free for 14 days with the yearly plan.",
  alternates: { canonical: "/brighterstart" },
  ...smartAppBanner("brighterstart"),
  ...shareTags("brighterstart", {
    url: "/brighterstart",
    title: "BrighterStart — Wake up and actually get up.",
    description: "The alarm that walks you into your morning.",
  }),
};

const steps = [
  ["1", "bs-step-1", "The alarm rings", "Built on Apple's AlarmKit, so it sounds with Clock-level reliability — through Silent mode and Focus."],
  ["2", "bs-step-2", "Your first step appears", "After a quick wake-up task, one step fills the screen. It has its own timer, so there's nothing to work out."],
  ["3", "bs-step-3", "Then the next one", "Tap Done and the next step is there. Your progress stays on the Lock Screen and in the Dynamic Island."],
];

const nightCards = [
  ["🌙", "Wind down", "An evening routine eases you toward lights-out, anchored to your alarm — so a 3 PM wake-up still gets a proper night."],
  ["📵", "Apps go quiet", "The optional blocker locks the apps you choose at night. Finishing your morning routine is what unlocks them."],
  ["🕰", "Bedside clock", "A calm nightstand clock — it only holds the screen awake while your phone is charging."],
];

const shots = [
  ["/assets/apps/brighterstart/step-2-0.png", "A BrighterStart morning routine step with its picture and countdown ring"],
  ["/assets/apps/brighterstart/bedside-2-0.png", "The BrighterStart bedside clock at night"],
];

export default function BrighterStartPage() {
  return (
    <div className={`bs ${nunito.className}`} {...navScene(NAV_SCENE)}>
      <section className="bs-hero">
        <div className="bs-wrap bs-hero-grid">
          <div>
            <p className="bs-kicker">BrighterStart — alarm + morning routine</p>
            <h1>Wake up and <span>actually get up.</span></h1>
            <p className="bs-lede">
              Most alarms end at &ldquo;off&rdquo; — the exact moment mornings fall apart.
              BrighterStart bridges the gap: turning off your alarm starts your
              routine, one step at a time, until you&rsquo;re actually up.
            </p>
            <div className="bs-actions">
              <AppStoreBadge href={APP_STORE_URL} height={48} />
              <a href="#how" className="bs-button bs-button-secondary">How it works</a>
            </div>
            {UPCOMING && (
              <p className="bs-version"><strong>{UPCOMING}.</strong> {app?.upcoming?.today}</p>
            )}
            <div className="bs-proof" aria-label="App highlights">
              <span>No account</span><span>No tracking</span><span>14 days free with the yearly plan</span>
            </div>
          </div>
          <div className="bs-hero-shot">
            <Image
              src="/assets/apps/brighterstart/home-2-0.png"
              alt="BrighterStart Home showing the next wake time, 6:30, above a paper sun"
              fill
              priority
              sizes="(max-width: 800px) 80vw, 350px"
            />
          </div>
        </div>
      </section>

      <section id="how" className="bs-section bs-wrap">
        <p className="bs-kicker">From ringing to rolling</p>
        <h2>The alarm is just step one.</h2>
        <div className="bs-steps">
          {steps.map(([number, tone, title, description]) => (
            <article key={title} className={tone}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bs-gallery">
        <div className="bs-wrap">
          <p className="bs-kicker">Built for mornings that put up a fight</p>
          <h2>No snooze spiral. No guilt.</h2>
          <p className="bs-copy">
            Fall back asleep and it checks on you again, for up to 45 minutes. Your wake rhythm
            is charted from real mornings, with optional, read-only Apple Health sleep, and skip
            days never break your streak. The routine takes the blame, not you.
          </p>
          {UPCOMING && <p className="bs-version">Screens show version {app?.upcoming?.version}, coming soon.</p>}
          <div className="bs-shots">
            {shots.map(([src, alt], index) => (
              <div className={index === 1 ? "bs-shot bs-shot-raised" : "bs-shot"} key={src}>
                <Image src={src} alt={alt} fill sizes="(max-width: 800px) 78vw, 300px" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bs-night">
        <div className="bs-wrap">
          <p className="bs-kicker">The night before</p>
          <h2>Good mornings start at night.</h2>
          <div className="bs-night-cards">
            {nightCards.map(([glyph, title, description]) => (
              <article key={title}>
                <span aria-hidden="true">{glyph}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bs-prices bs-wrap" aria-labelledby="bs-prices-title">
        <h2 id="bs-prices-title">What it costs</h2>
        <div className="bs-plans">
          <article>
            <h3>Yearly: $39.99 a year.</h3>
            <p>Starts with 14 days free. Cancel a day before, pay nothing.</p>
          </article>
          <article>
            <h3>Monthly: $9.99 a month.</h3>
            <p>Cancel anytime.</p>
          </article>
        </div>
        <p>You can also pay once, $49.99, and never renew.</p>
        <p>Every plan opens the whole app. If your plan ends, alarms you&rsquo;ve already set keep ringing.</p>
        <p>Had BrighterStart 1.0? All of 2.0 is free for you.</p>
        <p className="bs-fine">{UPCOMING && `Prices are for version ${app?.upcoming?.version}. `}Prices in US dollars. The App Store shows your local price.</p>
      </section>

      <section className="bs-close bs-wrap">
        <div>
          <p className="bs-kicker">Free to download</p>
          <h2>Tomorrow morning can go differently.</h2>
          <p>No account. No tracking. Your data stays on your device.</p>
        </div>
        <AppStoreBadge href={APP_STORE_URL} height={48} />
      </section>

      <nav className="bs-links" aria-label="BrighterStart links">
        <Link href="/brighterstart/support">Support</Link>
        <Link href="/brighterstart/privacy">Privacy Policy</Link>
        <Link href="/brighterstart/terms">Terms of Use</Link>
        <Link href="/">Frozen Grape</Link>
      </nav>
    </div>
  );
}
