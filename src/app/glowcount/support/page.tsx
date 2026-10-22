import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { smartAppBanner } from "@/lib/apps";
import { SUPPORT_EMAIL } from "@/lib/studio";
import { SupportEmail, legalExt } from "../../components/legal";
import { glowcountLinks } from "../content";

// This URL is the Support URL in App Store Connect for Glowcount, and the app's
// Settings links here. Text mirrors release/website-content/support.md in the
// Glowcount app repo — update both together.

export const metadata: Metadata = {
  title: "Glowcount — Support",
  description:
    "Get help with Glowcount: new puzzles, scoring, your streak, what's free, restoring or cancelling Glowcount Plus, notifications, and how to reach us.",
  alternates: { canonical: "/glowcount/support" },
  ...smartAppBanner("glowcount"),
};

const mail = (subject: string) => `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={legalExt}>
    {label}
  </a>
);

const QA: { q: string; a: React.ReactNode }[] = [
  {
    q: "When do new puzzles come out?",
    a: "At midnight where you are. Tonight shows a countdown to the next three.",
  },
  {
    q: "How does scoring work?",
    a: "The least land is the smallest area, made of finger-sized blocks, that holds the target share of the people. Your score is 100 × √(least land ÷ your land), up to 100. If your paint covers less than the target, the score is 0. Glowcount › Settings › About the data and scoring explains more.",
  },
  {
    q: "Why is my Your country puzzle somewhere else?",
    a: "Your country follows your App Store country. If Glowcount doesn't have puzzles for it, the slot shows a second Wildcard until you pick a country in Settings › Your country.",
  },
  {
    q: "What counts for my streak?",
    a: "Finishing any daily on its own night. Catching up on an earlier night doesn't count, and doesn't break it either. Your streak lives on your iPhone.",
  },
  {
    q: "What's free?",
    a: "All three puzzles every night, the last 7 nights, the streak, sharing, the widget and the reminder. Glowcount Plus adds every earlier night, unlimited fresh puzzles and Pick a place. There are no ads.",
  },
  {
    q: "How do I restore my purchase?",
    a: (
      <>
        Use the Apple Account that made the purchase. Open Glowcount › Settings and tap{" "}
        <strong>Restore purchases</strong>. Restoring needs an internet connection.
      </>
    ),
  },
  {
    q: "My purchase is pending",
    a: "A purchase that needs approval, such as Ask to Buy, doesn't unlock anything until Apple confirms it. After approval, Glowcount updates by itself. You can also reopen the app or tap Restore purchases.",
  },
  {
    q: "How do I cancel my subscription?",
    a: (
      <>
        Apple manages subscriptions. Open Settings › [your name] › Subscriptions › Glowcount ›{" "}
        <strong>Cancel Subscription</strong>. You keep access until the end of the period
        you&rsquo;ve paid for. Deleting the app doesn&rsquo;t cancel a subscription.
      </>
    ),
  },
  {
    q: "Can I get a refund?",
    a: (
      <>
        Apple processes every payment, so refunds go through Apple: sign in at{" "}
        {ext("https://reportaproblem.apple.com", "reportaproblem.apple.com")}, choose &ldquo;I&rsquo;d
        like to&rdquo;, then &ldquo;Request a refund&rdquo;. We can&rsquo;t issue refunds ourselves.
      </>
    ),
  },
  {
    q: "Where is my data stored?",
    a: "On your iPhone. There's no Glowcount account, and we never receive your results or streak. They may be included in your device backup, depending on your settings.",
  },
  {
    q: "How do I delete my data?",
    a: "Deleting Glowcount removes everything it stored on your iPhone, including your results and streak. Apart from the puzzle server's request log, which is deleted after a day, there's nothing of yours on our servers.",
  },
  {
    q: "Why does Glowcount ask to send notifications?",
    a: "Only if you ask for the daily reminder. It's one reminder a night at the time you choose, skipped once you've played. Glowcount works fully without it. To change it later, open Settings › Glowcount.",
  },
  {
    q: "Does it work offline?",
    a: "Puzzles you've opened before play offline. New puzzles need a connection to download, and so do buying and restoring.",
  },
  {
    q: "What do I need?",
    a: "Glowcount needs iOS 27 or later on iPhone.",
  },
  {
    q: "Where does the data come from?",
    a: "Population comes from GHS-POP R2023A, from the European Commission's Joint Research Centre (CC BY 4.0). Borders and places come from Natural Earth. It's a model of where people live, not a census.",
  },
];

const TROUBLESHOOTING: { step: string; detail: string }[] = [
  {
    step: "Update.",
    detail:
      "Install the latest Glowcount from the App Store (open the App Store, tap your profile picture, then Update), and the latest iOS (Settings › General › Software Update).",
  },
  {
    step: "Restart the app.",
    detail: "Swipe up from the bottom of the screen and pause, then swipe Glowcount away and reopen it.",
  },
  { step: "Restart your device.", detail: "" },
  {
    step: "Check permissions.",
    detail: "Open Settings › Glowcount and make sure notifications are allowed if you want the reminder.",
  },
  {
    step: "Purchase missing?",
    detail:
      "Make sure you're signed in to the Apple Account that bought it (Settings › [your name] › Media & Purchases), then tap Restore purchases.",
  },
  {
    step: "Reinstall, as a last resort.",
    detail: "Deleting the app deletes your results and streak on this device.",
  },
];

export default function GlowcountSupportPage() {
  const links = glowcountLinks();
  return (
    <div className="max-w-3xl mx-auto px-6 pt-28 pb-20">
      <div className="flex items-center gap-4">
        <Image src="/assets/apps/glowcount/icon.png" alt="Glowcount icon" width={72} height={72} className="rounded-2xl shadow-md" />
        <div>
          <p className="text-sm font-bold text-[#436838] uppercase tracking-wider">Glowcount</p>
          <h1 className="text-4xl font-extrabold tracking-tight">Support</h1>
        </div>
      </div>
      <p className="mt-6 text-[var(--muted)] text-lg max-w-2xl">
        Glowcount is a daily geography puzzle: paint where the people live, then watch the
        fireflies show you how close you got. Stuck on something, or found a bug? We read every
        message.
      </p>

      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        <a href={mail("Glowcount support")} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--ink)] transition-colors">
          <h2 className="font-bold text-lg">Contact us</h2>
          <p className="text-sm text-[var(--muted)] mt-1">
            Email {SUPPORT_EMAIL}. We usually reply within two working days.
          </p>
        </a>
        <a href={mail("Glowcount bug report")} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--ink)] transition-colors">
          <h2 className="font-bold text-lg">Report a problem</h2>
          <div className="text-sm text-[var(--muted)] mt-1 space-y-2">
            <p>To help us fix it quickly, include:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>The app version (Glowcount › Settings, at the bottom)</li>
              <li>Your device model and iOS version (Settings › General › About)</li>
              <li>
                Which puzzle it was (the night and the place), what you did, what happened, and
                what you expected
              </li>
              <li>A screenshot or screen recording, if you can</li>
            </ul>
            <p>Never send passwords or payment details.</p>
          </div>
        </a>
      </div>

      <section className="mt-14 space-y-5 text-[var(--ink)]/80 leading-relaxed">
        <h2 className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">Quick answers</h2>
        {QA.map(({ q, a }) => (
          <div key={q}>
            <h3 className="font-bold text-[var(--ink)]">{q}</h3>
            <p className="mt-1">{a}</p>
          </div>
        ))}
      </section>

      <section className="mt-14 text-[var(--ink)]/80 leading-relaxed">
        <h2 className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">Troubleshooting</h2>
        <ol className="mt-5 list-decimal pl-5 space-y-3">
          {TROUBLESHOOTING.map(({ step, detail }) => (
            <li key={step}>
              <strong className="text-[var(--ink)]">{step}</strong>
              {detail && ` ${detail}`}
            </li>
          ))}
        </ol>
        <p className="mt-6">
          Still stuck? Email <SupportEmail /> with the details listed under &ldquo;Report a
          problem&rdquo;.
        </p>
      </section>

      <div className="mt-12 flex flex-wrap gap-5 text-sm">
        <Link href={links.privacy} className="font-medium underline">Privacy Policy</Link>
        <Link href={links.terms} className="font-medium underline">Terms of Use</Link>
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer" className="font-medium underline">Apple Standard EULA</a>
        <Link href="/glowcount" className="font-medium underline">Glowcount home</Link>
      </div>
    </div>
  );
}
