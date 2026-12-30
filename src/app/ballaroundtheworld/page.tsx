import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import { smartAppBanner } from "@/lib/apps";
import { AppStoreBadge } from "../components/AppStoreBadge";
import { navScene } from "../components/nav/navScene";
import { HERO, ROUTE, STEPS, app } from "./content";
import "./ballaroundtheworld.css";

// Bespoke landing page for Ball Around the World. This URL is the Marketing URL
// in App Store Connect. Facts live in ./content.ts and src/lib/apps.ts.

const NAV_SCENE = { bg: "#8fc4f5", ink: "#0f2f63", muted: "#1d4279", accent: "#114fa0" };

const display = localFont({ src: "../../fonts/barlow-condensed-black.ttf", weight: "900", variable: "--font-batw", display: "swap" });

const TITLE = "Ball Around the World — a basketball dice board game";
const OG = "/assets/apps/ballaroundtheworld/og.png";

export const metadata: Metadata = {
  title: TITLE,
  description: app.description,
  alternates: { canonical: "/ballaroundtheworld" },
  ...smartAppBanner("ballaroundtheworld"),
  openGraph: { type: "website", url: "/ballaroundtheworld", title: TITLE, description: app.description, images: [{ url: OG, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: app.description, images: [OG] },
};

export default function BallAroundTheWorldPage() {
  const live = app.status === "live" && app.appStoreUrl;
  return (
    <div className={`batw ${display.variable}`} {...navScene(NAV_SCENE)}>
      <section className="batw-hero">
        <div className="batw-wrap batw-hero-grid">
          <div>
            <div className="batw-brand">
              <Image src={app.icon} alt="" width={56} height={56} priority />
              <strong>{app.name}</strong>
              {!live && <em>Coming soon</em>}
            </div>
            <h1>Take your ball around the world.</h1>
            <p className="batw-lede">
              A dice board game about one small basketball and 60 courts. Roll, build the court, get
              your ball signed, and hop to the next place.
            </p>
            <div className="batw-ctas">
              {live ? <AppStoreBadge href={app.appStoreUrl!} height={48} /> : <Link href="/#notify" className="batw-btn">Get notified</Link>}
            </div>
            <p className="batw-fine">Free to play on iPhone with iOS 27 or later. Rolls are the only thing sold. No ads.</p>
          </div>
          <div className="batw-phone batw-phone-lg">
            <Image src={HERO.src} alt={HERO.alt} fill sizes="(max-width: 880px) 72vw, 330px" priority />
          </div>
        </div>
      </section>

      <section className="batw-trip" aria-labelledby="batw-trip-title">
        <div className="batw-wrap">
          <h2 id="batw-trip-title">Three trips. Sixty courts.</h2>
          <p className="batw-body">
            Every trip visits the same 20 places, and you play a different court each time you come back.
          </p>
        </div>
        <ol className="batw-route" tabIndex={0} aria-label="Some of the stops on the first trip">
          {ROUTE.map((stop) => (
            <li key={stop.place}>
              <Image src={stop.src} alt="" width={512} height={512} sizes="190px" />
              <strong>{stop.place}</strong>
              <span>{stop.court}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="batw-wrap batw-section">
        <h2>How it plays</h2>
        <div className="batw-steps">
          {STEPS.map((step) => (
            <article key={step.title}>
              <div className="batw-phone">
                <Image src={step.src} alt={step.alt} fill sizes="(max-width: 880px) 72vw, 270px" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="batw-locals">
        <div className="batw-wrap batw-locals-grid">
          <Image src="/assets/apps/ballaroundtheworld/brick.webp" alt="Brick, a big bulldog in a red basketball uniform with his arms folded" width={420} height={760} sizes="(max-width: 880px) 46vw, 320px" />
          <div>
            <h2>Meet the Locals.</h2>
            <p className="batw-body">
              Every court has someone who runs it, and there are 60 of them. This is Brick, from
              Brooklyn. Collect a Local&rsquo;s six cards and they join your crew.
            </p>
          </div>
        </div>
      </section>

      <section className="batw-wrap batw-section batw-fair">
        <div>
          <h2>Chance decides everything.</h2>
          <p className="batw-body">
            There&rsquo;s nothing to aim or time, and nothing to study. The odds are in the game, and
            buying rolls never changes them. It&rsquo;s played for fun: no betting, and no prizes with real value.
          </p>
        </div>
        <div>
          <h2>Free, with no ads.</h2>
          <p className="batw-body">
            Rolls come back by themselves, five every 30 minutes up to 50. If you&rsquo;d like more, you can buy
            them. Cards and coins aren&rsquo;t for sale. There&rsquo;s no account, and nothing that tells us who you are.
          </p>
          <ul className="batw-prices">
            {app.inAppPurchases!.map((p) => (
              <li key={p.name}><span>{p.name}</span><strong>{p.price}</strong></li>
            ))}
          </ul>
        </div>
      </section>

      <nav className="batw-wrap batw-links" aria-label="Ball Around the World links">
        <Link href="/ballaroundtheworld/support">Support</Link>
        <Link href="/ballaroundtheworld/privacy">Privacy</Link>
        <Link href="/ballaroundtheworld/terms">Terms</Link>
      </nav>
      <p className="batw-wrap batw-small">
        An independent game, not connected to any league, team, player or place.
      </p>
    </div>
  );
}
