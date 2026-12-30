import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getApp, smartAppBanner } from "@/lib/apps";
import { shareTags } from "@/lib/share";
import "./hoopsconnect.css";
import { AppStoreBadge } from "../components/AppStoreBadge";
import { navScene } from "../components/nav/navScene";

// The top nav takes on this page's palette.
const NAV_SCENE = { bg: "#fbf9f4", ink: "#14181e", muted: "#5f636a", accent: "#d2742e" };

const APP_STORE_URL = getApp("hoops-connect")?.appStoreUrl ?? "/apps/hoops-connect";

export const metadata: Metadata = {
  title: "Hoops Slate — Six basketball puzzles. One slate.",
  description:
    "A fresh slate of six quick basketball puzzles every day: Box Out, Hoop Connections, Lineup, Journey, Crossover, and HoopGrid.",
  alternates: { canonical: "/hoopsconnect" },
  ...smartAppBanner("hoops-connect"),
  ...shareTags("hoops-connect", {
    url: "/hoopsconnect",
    title: "Hoops Slate — Six basketball puzzles. One slate.",
    description: "Six daily basketball puzzles, built for the group chat.",
  }),
};

const games = [
  ["01", "Box Out", "Fill a crossword with player last names."],
  ["02", "Hoop Connections", "Sort 16 names into their four hidden squads."],
  ["03", "Lineup", "Guess the mystery player in eight tries."],
  ["04", "Journey", "Name the player from their career path."],
  ["05", "Crossover", "Spot the odd one out across five rounds."],
  ["06", "HoopGrid", "Nine cells, nine guesses. Fill the grid."],
];

const shots = [
  ["/assets/apps/hoops-connect/home-1-1.png", "Hoops Slate home screen with today's six basketball games"],
  ["/assets/apps/hoops-connect/box-out-1-1.png", "Box Out, a crossword of basketball player names, partly filled in"],
  ["/assets/apps/hoops-connect/final-1-1.png", "A finished slate, with buttons to challenge friends or share the front page"],
  ["/assets/apps/hoops-connect/connections-1-1.png", "Hoop Connections, sorting 16 names into four groups"],
];

export default function HoopsConnectPage() {
  return (
    <div className="hs" {...navScene(NAV_SCENE)}>
      <section className="hs-hero">
        <div className="hs-wrap hs-hero-grid">
          <div>
            <p className="hs-kicker">A daily basketball puzzle suite</p>
            <h1>HOOPS<br /><span>SLATE</span></h1>
            <p className="hs-tagline">Six puzzles. One slate.</p>
            <p className="hs-lede">
              Every midnight, a fresh slate of six quick games drops for basketball obsessives.
              Keep your streak alive, finish the slate, then flex the spoiler-free front page in
              the group chat.
            </p>
            <div className="hs-actions">
              <AppStoreBadge href={APP_STORE_URL} height={48} />
              <a href="#games" className="hs-button hs-button-secondary">Meet the games</a>
            </div>
            <div className="hs-proof" aria-label="App highlights">
              <span>No ads</span><span>No account</span><span>Play offline</span>
            </div>
          </div>
          <div className="hs-hero-shot">
            <Image src={shots[0][0]} alt={shots[0][1]} fill priority sizes="(max-width: 850px) 72vw, 360px" />
          </div>
        </div>
      </section>

      <section id="games" className="hs-section hs-wrap">
        <p className="hs-kicker">Today&rsquo;s card</p>
        <h2>Something different every possession.</h2>
        <div className="hs-games">
          {games.map(([number, title, description]) => (
            <article key={title}>
              <span>{number}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="hs-gallery">
        <div className="hs-wrap">
          <p className="hs-kicker">One fresh slate, every day</p>
          <h2>Made for the group chat.</h2>
          <p className="hs-copy">
            Everyone plays the same hand-curated puzzles. Build a daily streak by finishing any
            of today&rsquo;s puzzles, win or lose. Send a score link or start a league, and
            compare a week of scores with friends.
          </p>
          <div className="hs-shots">
            {shots.slice(1).map(([src, alt], index) => (
              <div className={index === 1 ? "hs-shot hs-shot-raised" : "hs-shot"} key={src}>
                <Image src={src} alt={alt} fill sizes="(max-width: 760px) 76vw, 300px" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hs-close hs-wrap">
        <div>
          <p className="hs-kicker">Free on iPhone</p>
          <h2>Your next daily ritual tips off at midnight.</h2>
          <p>No ads. Play offline without a game account.</p>
        </div>
        <AppStoreBadge href={APP_STORE_URL} height={48} />
      </section>

      <nav className="hs-links" aria-label="Hoops Slate links">
        <Link href="/hoopsconnect/support">Support</Link>
        <Link href="/hoopsconnect/privacy">Privacy Policy</Link>
        <Link href="/hoopsconnect/terms">Terms of Use</Link>
        <Link href="/">Frozen Grape</Link>
      </nav>
    </div>
  );
}
