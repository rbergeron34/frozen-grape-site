import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SUPPORT_EMAIL } from "@/lib/studio";
import { legalUl } from "../../components/legal";

// Mirrors release/website-content/support.md in the Kartraption repo. Update both together.
// This URL is the Support URL in App Store Connect. Menu names must match the game word for word.

export const metadata: Metadata = {
  title: "Kartraption — Support",
  description: "Help with Kartraption: racing with friends nearby, secret missions, the full game and restoring a purchase.",
  alternates: { canonical: "/kartraption/support" },
};

const mail = (subject: string) => `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`;

const QA: { q: string; a: ReactNode }[] = [
  {
    q: "How do we race together?",
    a: (
        <>
          <p>
            Turn on Wi-Fi on every iPhone and sit close together. One person taps RACE WITH FRIENDS,
            then HOST A RACE. Everyone else taps RACE WITH FRIENDS, then JOIN A RACE. When everyone is
            in, the host taps START. You don&rsquo;t need to be on the same Wi-Fi network or have
            internet.
          </p>
        </>
    ),
  },
  {
    q: "My friend can’t find my race",
    a: (
        <>
          <p>
            Check these on both iPhones:
          </p>
          <ul className={legalUl}>
            <li>
              Wi-Fi is turned on.
            </li>
            <li>
              Local Network access is on: Settings › Apps › Kartraption › Local Network.
            </li>
            <li>
              Both have the same version of Kartraption. If the screen says UPDATE THE GAME ON EVERY PHONE,
              update both.
            </li>
            <li>
              The race isn&rsquo;t full. Four people is the most.
            </li>
          </ul>
          <p>
            Then go back and try again, with the phones closer together.
          </p>
        </>
    ),
  },
  {
    q: "Can I play alone?",
    a: (
        <>
          <p>
            Yes. STORY and QUICK RACE are both for one person, against computer karts. They work without
            internet.
          </p>
        </>
    ),
  },
  {
    q: "Can I race someone who isn’t in the room?",
    a: (
        <>
          <p>
            No. Kartraption only connects iPhones that are near each other. There is no online play.
          </p>
        </>
    ),
  },
  {
    q: "How do I steer?",
    a: (
        <>
          <p>
            Your kart drives forward by itself. Drag on the left side of the screen to steer. Hold on
            the right side to drift, and let go on green for a boost.
          </p>
        </>
    ),
  },
  {
    q: "What are secret missions?",
    a: (
        <>
          <p>
            In Quick Race and races with friends, each racer gets a private goal, such as finishing
            ahead of someone or taking two jumps. Doing it adds three points to your finish. On the
            podium, one player&rsquo;s mission is shown to everyone. SCORES shows them all.
          </p>
        </>
    ),
  },
  {
    q: "What’s included, and what can I buy?",
    a: (
        <>
          <p>
            The download includes the first four story races, Quick Race in all six worlds, joining any
            race, and hosting two races. There are two optional purchases. You pay for each one once.
          </p>
          <ul className={legalUl}>
            <li>
              <strong>Party Pass:</strong> host as often as you like.
            </li>
            <li>
              <strong>Full Game:</strong> host as often as you like, plus story races 5 to 48.
            </li>
          </ul>
          <p>
            Friends who join your race don&rsquo;t need to buy anything.
          </p>
        </>
    ),
  },
  {
    q: "If I buy the Party Pass, does the Full Game cost less?",
    a: (
        <>
          <p>
            No. The Party Pass isn&rsquo;t taken off the price of the Full Game. The Full Game already
            includes unlimited hosting, so if you want the whole story, buy only the Full Game.
          </p>
        </>
    ),
  },
  {
    q: "Can my family share a purchase?",
    a: (
        <>
          <p>
            Both purchases work with Apple&rsquo;s Family Sharing, so one purchase can cover your family
            group. Purchase sharing has to be turned on in your Apple family settings.
          </p>
        </>
    ),
  },
  {
    q: "What counts as a hosted race?",
    a: (
        <>
          <p>
            A free hosted race is used only when a friend finishes it on their own iPhone. If every
            friend drops out, or you race only computer karts, it isn&rsquo;t used.
          </p>
        </>
    ),
  },
  {
    q: "How do I restore my purchase?",
    a: (
        <>
          <p>
            Use the Apple Account that bought it. On the home screen tap the gear, then FULL GAME, then
            RESTORE. You need an internet connection.
          </p>
        </>
    ),
  },
  {
    q: "My purchase is waiting for approval",
    a: (
        <>
          <p>
            A purchase that needs approval, such as Ask to Buy, opens when Apple confirms it. If it
            doesn&rsquo;t, open the game again or tap RESTORE.
          </p>
        </>
    ),
  },
  {
    q: "Where is my progress saved?",
    a: (
        <>
          <p>
            On your iPhone only. There&rsquo;s no account and no syncing, so progress doesn&rsquo;t move
            to another iPhone by itself. Deleting the app deletes your progress. It doesn&rsquo;t remove
            your purchases.
          </p>
        </>
    ),
  },
  {
    q: "Can I turn down the motion or the sound?",
    a: (
        <>
          <p>
            Yes. Tap the gear on the home screen. You can turn motion, music, effects, voice and haptics
            on or off, and change the Quick Race difficulty.
          </p>
        </>
    ),
  },
  {
    q: "Which iPhones does it work on?",
    a: (
        <>
          <p>
            Kartraption needs an iPhone with iOS 17 or later. You play with the phone on its side. It
            takes about 480 MB once installed.
          </p>
        </>
    ),
  },
];

export default function KartraptionSupportPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-28 pb-20">
      <div className="flex items-center gap-4">
        <Image src="/assets/apps/kartraption/icon.png" alt="Kartraption icon" width={72} height={72} className="rounded-2xl shadow-md" />
        <div>
          <p className="text-sm font-bold text-[#0F6E6A] uppercase tracking-wider">Kartraption · Coming soon</p>
          <h1 className="text-4xl font-extrabold tracking-tight">Support</h1>
        </div>
      </div>
      <p className="mt-6 text-[var(--muted)] text-lg max-w-2xl">
        Kartraption is a kart racing game for two to four nearby iPhones. Stuck on something, or found
        a bug? We read every message.
      </p>

      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        <a href={mail("Kartraption support")} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--ink)] transition-colors">
          <h2 className="font-bold text-lg">Contact support</h2>
          <p className="text-sm text-[var(--muted)] mt-1">{SUPPORT_EMAIL}</p>
        </a>
        <a href={mail("Kartraption bug report")} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--ink)] transition-colors">
          <h2 className="font-bold text-lg">Report a problem</h2>
          <p className="text-sm text-[var(--muted)] mt-1">
            Tell us the iPhone model and iOS version of everyone in the race, the app version (Settings
            › General › iPhone Storage › Kartraption), what happened and what you expected. A screenshot
            helps. Never send passwords or payment details.
          </p>
        </a>
      </div>

      <section className="mt-14 space-y-7 text-[var(--ink)]/80 leading-relaxed">
        <h2 className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">Quick answers</h2>
        {QA.map(({ q, a }) => (
          <div key={q}>
            <h3 className="font-bold text-[var(--ink)]">{q}</h3>
            <div className="mt-1 space-y-2">{a}</div>
          </div>
        ))}
      </section>

      <div className="mt-12 flex flex-wrap gap-5 text-sm">
        <Link href="/kartraption" className="font-medium underline">Kartraption home</Link>
        <Link href="/kartraption/privacy" className="font-medium underline">Privacy Policy</Link>
        <Link href="/kartraption/terms" className="font-medium underline">Terms of Use</Link>
      </div>
    </div>
  );
}
