import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import { getApp, smartAppBanner } from "@/lib/apps";
import { shareTags } from "@/lib/share";
import "./lockin.css";
import { AppStoreBadge } from "../components/AppStoreBadge";
import { WatchFrame } from "../components/WatchFrame";
import { navScene } from "../components/nav/navScene";

// The top nav takes on this page's palette.
const NAV_SCENE = { bg: "#0a0a0b", ink: "#f4f6ef", muted: "#8b8f85", accent: "#d2ff3a" };

// Bespoke, app-branded landing page for LockIN, written for version 1.1.
// Every claim here comes from the App Store description Ryan approved on
// 2026-10-31, checked against the live 1.1 listing on 2026-12-29, and the copy
// fields in src/lib/apps.ts say the same things — update both together, and
// add nothing the listing doesn't say. The privacy cards must match the
// privacy policy generated from apps.ts. Visual language follows the app's own identity brief:
// Volt Lime on near-black, band-box brackets, condensed numerals.

const barlow = localFont({
  src: [
    { path: "../../fonts/barlow-condensed-600.woff2", weight: "600" },
    { path: "../../fonts/barlow-condensed-700.woff2", weight: "700" },
  ],
  variable: "--font-barlow",
  display: "swap",
});

const APP_SLUG = "lockin";

const LEAD = "Keep your easy runs easy, with a coach in your ear.";

export const metadata: Metadata = {
  title: "LockIN — Keep your easy runs easy",
  description:
    "Keep your easy runs easy, with a coach in your ear. LockIN uses your Apple Watch heart rate to show your training zone and tells you, out loud, when you drift outside it.",
  alternates: { canonical: "/lockin" },
  ...smartAppBanner(APP_SLUG),
  ...shareTags(APP_SLUG, {
    url: "/lockin",
    title: "LockIN — Keep your easy runs easy",
    description:
      "A running coach for iPhone and Apple Watch that tells you, out loud, when your heart rate drifts outside your training zone. Seven coaches, plans for every goal, and your runs on a map.",
  }),
};

// Phone: the day around the run. Watch: the run itself — that's where a
// runner actually looks.
const SHOTS = [
  { src: "/assets/apps/lockin/screen-1.png", caption: "Today: your next session", alt: "LockIN's Today screen: keep it easy, a 30-minute run in the 138–150 bpm band, and a Start today's run button" },
  { src: "/assets/apps/lockin/screen-2.png", caption: "Your plan, with your coach", alt: "LockIN's Plan screen: week 1 of a 10K plan with coach Nova, and a 10-week journey" },
  { src: "/assets/apps/lockin/screen-3.png", caption: "Progress", alt: "LockIN's Progress screen with past runs, minutes in zone by week, and a link to the Health report" },
  { src: "/assets/apps/lockin/screen-4.png", caption: "Maps: where your heart rate climbed", alt: "LockIN's Maps screen with a sample run around a reservoir, colored by heart rate" },
];

const WATCH = {
  locked: { src: "/assets/apps/lockin/watch-locked.png", alt: "LockIN on Apple Watch mid-run: 144 bpm inside the 138–150 training band" },
  high: { src: "/assets/apps/lockin/watch-high.png", alt: "LockIN on Apple Watch at 167 bpm, 17 over the band, telling the runner to walk it back" },
};

const COACHES = [
  { name: "Elise", free: true },
  { name: "Nova" },
  { name: "Mark" },
  { name: "Finn" },
  { name: "Theo" },
  { name: "June" },
  { name: "Dez" },
];

const GOALS = [
  "5K",
  "10K",
  "Half marathon",
  "Marathon",
  "Building base",
  "Getting fit",
  "Learning to run",
  "Staying fit",
  "Coming back from a break",
];

const WORKOUTS = [
  "Easy runs with strides",
  "Long runs",
  "Progression runs",
  "Tempo",
  "Threshold reps",
  "Intervals",
  "Hill repeats",
];

const FREE = [
  "Elise, your coach from your first run",
  "Heart-rate coaching",
  "Every plan and workout",
  "The guided field test",
  "Run history and Maps",
  "Music",
];

const HEALTH_REPORT = [
  "Zone minutes",
  "Running efficiency",
  "Heart-rate recovery",
  "Resting heart rate",
  "HRV",
  "VO₂max",
];

// Music level for the cue graphic: full, dipped while the coach speaks, back up.
const MIX = [62, 78, 70, 88, 74, 82, 68, 90, 76, 22, 18, 24, 16, 20, 72, 86, 70, 84, 66, 80, 74, 88];
const CUE_START = 9;
const CUE_END = 13;

export default function LockInPage() {
  const app = getApp(APP_SLUG);
  const privacyHref = app?.legal?.privacy ?? "/privacy";
  const termsHref = app?.legal?.terms ?? "/terms";
  const appStoreUrl = app?.appStoreUrl ?? "/apps/lockin";

  return (
    <div className={`lk ${barlow.variable}`} {...navScene(NAV_SCENE)}>
      <div className="lk-bleed">
        {/* ---------- hero ---------- */}
        <section className="lk-hero">
          <div className="lk-wrap lk-hero-grid">
            <div>
              <div>
                <span className="lk-badge">
                  <i />
                  Now on the App Store
                </span>
              </div>

              <h1 className="lk-mark" style={{ marginTop: 22 }}>
                Lock<span className="lk-in">IN</span>
              </h1>

              <p className="lk-tag">{LEAD}</p>
              <p className="lk-sub">
                LockIN uses your Apple Watch heart rate to show your training zone and tells you,
                out loud, when you drift outside it. Hear the cue, adjust your pace, and keep
                running.
              </p>

              <div className="lk-ctas">
                <AppStoreBadge href={appStoreUrl} height={48} />
                <Link href={`/apps/${APP_SLUG}`} className="lk-btn lk-btn-ghost">
                  App details
                </Link>
              </div>
            </div>

            <div className="lk-duo">
              <div className="lk-phone">
                <div className="lk-phone-screen">
                  <Image
                    src={SHOTS[0].src}
                    alt={SHOTS[0].alt}
                    fill
                    priority
                    sizes="(max-width: 880px) 320px, 320px"
                  />
                </div>
              </div>
              <div className="lk-duo-watch">
                <WatchFrame src={WATCH.locked.src} alt={WATCH.locked.alt} sizes="160px" priority />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- stat strip ---------- */}
        <div className="lk-stats">
          <div className="lk-stat">
            <div className="lk-num">7 coaches</div>
            <p>Each with their own voice. Elise is free for everyone.</p>
          </div>
          <div className="lk-stat">
            <div className="lk-num">5K–Marathon</div>
            <p>Plus plans for building base, getting fit, learning to run, staying fit, or coming back from a break.</p>
          </div>
          <div className="lk-stat">
            <div className="lk-num">Free</div>
            <p>Elise, heart-rate coaching, every plan and workout, the field test, run history, Maps and music.</p>
          </div>
        </div>

        {/* ---------- coaches ---------- */}
        <section className="lk-wrap lk-row">
          <div className="lk-row-copy">
            <span className="lk-micro">Your coach</span>
            <h2>
              Seven coaches.
              <br />
              <span className="lk-lime">Each with their own voice.</span>
            </h2>
            <p className="lk-body">
              Elise is free for everyone: calm, steady coaching from your first run. Premium adds
              Nova, Mark, Finn, Theo, June and Dez, each with a different personality and way of
              talking you through a run.
            </p>
            <p className="lk-body">
              Pick a coach for each plan, and hear them introduce themselves before you choose.
            </p>
          </div>
          <ul className="lk-roster" aria-label="LockIN coaches">
            {COACHES.map((c) => (
              <li key={c.name} className={c.free ? "lk-coach is-free" : "lk-coach"}>
                <span className="lk-voice" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="lk-coach-name">{c.name}</span>
                <span className="lk-coach-tier">{c.free ? "Free" : "Premium"}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- heart rate ---------- */}
        <section className="lk-wrap lk-row lk-flip">
          <div className="lk-row-copy">
            <span className="lk-micro">Your heart rate</span>
            <h2>
              Train with
              <br />
              <span className="lk-lime">your heart rate.</span>
            </h2>
            <p className="lk-body">
              See your heart rate against your personal training band on Apple Watch and iPhone.
              Hear coaching cues through your iPhone while your watch tracks the run.
            </p>
            <p className="lk-body">
              Use the guided field test to help set your training zones. Every run is
              saved as a workout in Apple Health.
            </p>
            <div className="lk-cues">
              <div className="lk-cue in">
                <b>✓</b>
                <span>
                  In your band <small>— keep running</small>
                </span>
              </div>
              <div className="lk-cue hi">
                <b>↓</b>
                <span>
                  Over your band <small>— ease your pace</small>
                </span>
              </div>
              <div className="lk-cue lo">
                <b>↑</b>
                <span>
                  Under your band <small>— pick up your pace</small>
                </span>
              </div>
            </div>
          </div>
          <div className="lk-watches">
            <figure>
              <WatchFrame src={WATCH.locked.src} alt={WATCH.locked.alt} sizes="220px" />
              <figcaption>Inside the band</figcaption>
            </figure>
            <figure>
              <WatchFrame src={WATCH.high.src} alt={WATCH.high.alt} sizes="220px" />
              <figcaption>Drifting over</figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- plan ---------- */}
        <section className="lk-wrap lk-row">
          <div className="lk-row-copy">
            <span className="lk-micro">Your plan</span>
            <h2>
              A plan
              <br />
              <span className="lk-lime">for your goal.</span>
            </h2>
            <h3 className="lk-chips-label">Plans for</h3>
            <ul className="lk-chips">
              {GOALS.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
            <h3 className="lk-chips-label">A workouts library</h3>
            <ul className="lk-chips lk-chips-dim">
              {WORKOUTS.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <p className="lk-body">
              Today shows your next session, your last run and your week when you open the app.
            </p>
          </div>
          <div className="lk-phone">
            <div className="lk-phone-screen">
              <Image src={SHOTS[1].src} alt={SHOTS[1].alt} fill sizes="(max-width: 880px) 320px, 400px" />
            </div>
          </div>
        </section>

        {/* ---------- runs ---------- */}
        <section className="lk-wrap lk-row lk-flip">
          <div className="lk-row-copy">
            <span className="lk-micro">Your runs</span>
            <h2>
              Your runs,
              <br />
              <span className="lk-lime">kept.</span>
            </h2>
            <p className="lk-body">
              Run history and Maps: replay a route, see where your heart rate climbed, and compare
              runs on the same loop.
            </p>
            <p className="lk-body">Bring in past runs from Apple Health.</p>
          </div>
          <div className="lk-phone">
            <div className="lk-phone-screen">
              <Image src={SHOTS[3].src} alt={SHOTS[3].alt} fill sizes="(max-width: 880px) 320px, 400px" />
            </div>
          </div>
        </section>

        {/* ---------- music ---------- */}
        <section className="lk-wrap lk-row">
          <div className="lk-row-copy">
            <span className="lk-micro">Your music</span>
            <h2>
              Run to
              <br />
              <span className="lk-lime">your music.</span>
            </h2>
            <p className="lk-body">
              Build an Apple Music mix that fits the length of your run. Coaching cues lower your
              music, speak, and bring it back up.
            </p>
          </div>
          <figure className="lk-mix">
            <div className="lk-mix-head">
              <span>Your mix</span>
              <span>Fits your run</span>
            </div>
            <div className="lk-mix-bars" aria-hidden="true">
              {MIX.map((h, i) => (
                <i
                  key={i}
                  className={i >= CUE_START && i <= CUE_END ? "is-cue" : undefined}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <figcaption className="lk-mix-legend">
              <span>Music</span>
              <span className="lk-lime">Cue</span>
              <span>Music</span>
            </figcaption>
          </figure>
        </section>

        {/* ---------- free & premium ---------- */}
        <section className="lk-wrap lk-tiers-wrap">
          <span className="lk-micro">Free and Premium</span>
          <h2 style={{ marginTop: 12 }}>
            What&rsquo;s free.
            <br />
            <span className="lk-lime">What&rsquo;s Premium.</span>
          </h2>
          <div className="lk-tiers">
            <div className="lk-tier">
              <h3>Free</h3>
              <ul className="lk-ticks">
                {FREE.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="lk-tier is-premium">
              <h3>Premium</h3>
              <ul className="lk-ticks">
                <li>Six more coaches: Nova, Mark, Finn, Theo, June and Dez</li>
                <li>
                  The Health report, over time:
                  <span className="lk-report">
                    {HEALTH_REPORT.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </span>
                </li>
                <li>Trends that only call a change when it&rsquo;s bigger than the day-to-day noise</li>
              </ul>
              <p className="lk-tier-note">Monthly, yearly, or a one-time lifetime purchase.</p>
            </div>
          </div>
        </section>

        {/* ---------- gallery ---------- */}
        <section className="lk-wrap lk-gallery">
          <span className="lk-micro">Screens</span>
          <h2 style={{ marginTop: 12 }}>The whole run.</h2>
          <div className="lk-shots">
            {SHOTS.map((s) => (
              <figure className="lk-shot" key={s.src}>
                <div className="lk-phone">
                  <div className="lk-phone-screen">
                    <Image src={s.src} alt={s.alt} fill sizes="(max-width: 880px) 45vw, 240px" />
                  </div>
                </div>
                <figcaption>
                  <p>{s.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ---------- privacy ---------- */}
        <section className="lk-wrap lk-privacy">
          <span className="lk-micro">Your data</span>
          <h2 style={{ marginTop: 12 }}>
            It stays <span className="lk-lime">on your phone.</span>
          </h2>
          <div className="lk-plist">
            <div className="lk-pitem">
              <i>✓</i>
              <p>
                <strong>No servers.</strong> LockIN has no backend. Your runs, routes, and heart
                rate are stored on your device and in Apple Health.
              </p>
            </div>
            <div className="lk-pitem">
              <i>✓</i>
              <p>
                <strong>No analytics, no tracking.</strong> No advertising, no cross-app
                tracking. The one thing LockIN sends is a crash report if the app crashes, and
                it&rsquo;s never linked to you.
              </p>
            </div>
            <div className="lk-pitem">
              <i>✓</i>
              <p>
                <strong>AI runs locally.</strong> Playlists are drafted on-device with Apple
                Intelligence — only music searches reach Apple Music.
              </p>
            </div>
            <div className="lk-pitem">
              <i>✓</i>
              <p>
                <strong>Location is optional.</strong> Coaching works without it; routes are
                saved only on your device.
              </p>
            </div>
          </div>
          <div className="lk-ctas" style={{ marginTop: 26 }}>
            <Link href={privacyHref} className="lk-btn lk-btn-ghost">
              Read the privacy policy →
            </Link>
          </div>
        </section>

        {/* ---------- close ---------- */}
        <section className="lk-wrap lk-close">
          <h2>
            Keep your easy runs
            <br />
            <span className="lk-lime">easy.</span>
          </h2>
          <p>
            Elise, heart-rate coaching, every plan and workout, the field test, run history, Maps
            and music are free.
          </p>
          <div className="lk-ctas">
            <AppStoreBadge href={appStoreUrl} height={48} />
          </div>
          <p className="lk-req">
            Requires iPhone with iOS 26 or later. Live heart rate needs Apple Watch with watchOS 26
            or later. Apple Music is optional.
          </p>
          <div className="lk-legal">
            <Link href={privacyHref}>Privacy Policy</Link>
            <Link href={termsHref}>Terms of Use</Link>
            <Link href="/lockin/support">Support</Link>
            <Link href="/">Frozen Grape</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
