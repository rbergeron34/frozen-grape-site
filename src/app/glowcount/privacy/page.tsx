import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_ENTITY, STUDIO_LOCATION, STUDIO_NAME_LONG } from "@/lib/studio";
import { LegalHeader, SupportEmail, legalExt, legalH2, legalUl } from "../../components/legal";
import { EFFECTIVE_DATE } from "../content";

// Mirrors release/website-content/privacy.md in the Glowcount app repo — update both together.
// This URL is the Privacy Policy URL in App Store Connect, and the app's Settings links here.

export const metadata: Metadata = {
  title: "Glowcount — Privacy Policy",
  description:
    "Glowcount keeps your results, streak and settings on your iPhone: no account, no ads, no tracking. Puzzles download from a server whose request logs are deleted after a day.",
  alternates: { canonical: "/glowcount/privacy" },
};

const legalH3 = "font-bold text-[var(--ink)] pt-2";

const applePrivacy = (
  <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer" className={legalExt}>
    Apple&rsquo;s privacy policy
  </a>
);

export default function GlowcountPrivacyPage() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <LegalHeader title="Privacy Policy" effectiveDate={EFFECTIVE_DATE} appName="Glowcount" />

      <div className="mt-8 space-y-5 text-[var(--ink)]/80 leading-relaxed border-t border-[var(--border)] pt-8">
        <p>Glowcount is a daily geography puzzle about where people live, from {STUDIO_NAME_LONG}.</p>

        <h2 id="in-short" className={legalH2}>
          In short
        </h2>
        <ul className={legalUl}>
          <li>Your results, streak and settings stay on your iPhone. There&rsquo;s no Glowcount account.</li>
          <li>
            Each night&rsquo;s puzzles download from our puzzle server. Its host keeps a log of
            those requests, including your network address, for one day, then deletes it.
          </li>
          <li>No ads, no third-party analytics, no tracking.</li>
          <li>
            App Store privacy label: <strong>Data Not Linked to You: Location</strong> (that
            one-day log), used only to deliver puzzles.
          </li>
          <li>Apple handles purchases. We never see your payment details.</li>
        </ul>

        <h2 id="what-stays-on-your-device" className={legalH2}>
          What stays on your device
        </h2>
        <p>
          Glowcount stores your puzzle results and scores, your streak, paint you&rsquo;ve left on
          an unfinished puzzle, your settings (your chosen country and reminder time) and a summary
          for the Home Screen widget on your iPhone. We don&rsquo;t receive any of it. Depending on
          your device settings, it may be included in a device backup that Apple manages.
        </p>

        <h2 id="what-we-collect" className={legalH2}>
          What we collect
        </h2>
        <p>
          Nothing that identifies you. Glowcount contains no advertising, analytics or tracking
          code, and it doesn&rsquo;t collect your name, email, precise location, contacts or
          advertising identifier. The one thing kept, briefly, is the puzzle server&rsquo;s request
          log below.
        </p>

        <h3 id="what-our-puzzle-server-receives" className={legalH3}>
          What our puzzle server receives
        </h3>
        <ul className={legalUl}>
          <li>
            <strong>Requests for puzzle files.</strong> To show each night&rsquo;s puzzles, the app
            downloads them from our puzzle server: the night&rsquo;s list of puzzles, then the
            puzzles themselves, including the one for your country. Like any web request, each one
            comes from your device&rsquo;s network address. The server only checks that a
            puzzle&rsquo;s date has begun somewhere in the world, then sends it.
          </li>
          <li>
            <strong>The request log.</strong> Our host keeps a log of these requests for one day,
            then deletes it. Each entry holds the network address, the device and app type the
            request reports (its user agent), the time, and which file was asked for. A network
            address gives a rough idea of where a device is, which is why the App Store label lists
            Location, not linked to you. We use the log only to keep the puzzle server working. We
            don&rsquo;t combine it with anything else, use it for advertising, or try to work out
            who you are.
          </li>
        </ul>
        <p>
          The puzzle server runs on Vercel, with the puzzle files stored on Cloudflare; both
          process these requests on our behalf.
        </p>

        <h3 id="your-country" className={legalH3}>
          Your country
        </h3>
        <p>
          Glowcount reads your App Store country from your device to choose your Your country
          puzzle. You can pick a different country in Settings › Your country. Which country&rsquo;s
          puzzle the app downloads is the only thing about you a puzzle request could suggest, and
          it&rsquo;s in the request log for one day only.
        </p>

        <h2 id="notifications" className={legalH2}>
          Notifications
        </h2>
        <p>
          If you turn on the daily reminder, it&rsquo;s scheduled on your iPhone at the time you
          choose, and it&rsquo;s skipped on nights you&rsquo;ve already played. Nothing about your
          activity is sent anywhere to schedule it. You can turn it off in Glowcount&rsquo;s
          Settings or in iOS Settings › Glowcount › Notifications.
        </p>

        <h2 id="game-center" className={legalH2}>
          Game Center
        </h2>
        <p>
          If you&rsquo;re signed in to Game Center, Glowcount posts your World daily score and your
          longest streak to Apple&rsquo;s Game Center leaderboards. Your Game Center nickname and
          scores are processed by Apple under {applePrivacy}. We never receive your Game Center
          identity or contact information. If you&rsquo;re not signed in, nothing is posted.
        </p>

        <h2 id="sharing" className={legalH2}>
          Sharing
        </h2>
        <p>
          When you share your night, Glowcount makes an image and a line of text on your iPhone and
          hands them to the iOS share sheet. You choose where they go; nothing is sent through us.
        </p>

        <h2 id="purchases" className={legalH2}>
          Purchases
        </h2>
        <p>
          Apple processes Glowcount Plus (monthly, yearly or lifetime) through your Apple Account.
          Glowcount reads Apple&rsquo;s signed transaction information on your iPhone to check what
          you&rsquo;ve unlocked. We never receive your payment card information. Apple&rsquo;s
          processing is covered by {applePrivacy}. Buying and restoring need a connection to the
          App Store.
        </p>
        <p>
          Apple manages renewals and cancellations. You can see or cancel your subscription anytime
          in Settings › [your name] › Subscriptions.
        </p>

        <h2 id="apple-app-store-and-diagnostics" className={legalH2}>
          Apple App Store &amp; diagnostics
        </h2>
        <p>
          When you download Glowcount, Apple processes the download under its own privacy policy. If
          you&rsquo;ve chosen to share analytics with app developers (Settings › Privacy &amp;
          Security › Analytics &amp; Improvements), Apple may send us anonymized crash reports and
          usage statistics. They contain no personal information.
        </p>

        <h2 id="third-parties" className={legalH2}>
          Third parties
        </h2>
        <p>
          The services named on this page are the complete list: Vercel and Cloudflare, which run
          our puzzle server and store its files, and Apple. Each one processes data only to provide
          its part of the app. We don&rsquo;t sell, rent or trade data, and we don&rsquo;t use it
          for advertising.
        </p>

        <h2 id="keeping-and-deleting-your-data" className={legalH2}>
          Keeping and deleting your data
        </h2>
        <ul className={legalUl}>
          <li>
            <strong>Delete:</strong> deleting Glowcount removes everything it stored on your iPhone,
            including the widget&rsquo;s summary, subject to Apple&rsquo;s backup and restore
            behavior.
          </li>
          <li>
            <strong>On our server:</strong> the request log is deleted after one day. Nothing else
            about you is kept.
          </li>
          <li>
            <strong>Purchases:</strong> your purchase history is kept by Apple with your Apple
            Account.
          </li>
        </ul>

        <h2 id="when-you-contact-us" className={legalH2}>
          When you contact us
        </h2>
        <p>
          If you email us, we use what you choose to send only to reply to you. Please don&rsquo;t
          include sensitive information that support doesn&rsquo;t need, and never send passwords
          or payment details.
        </p>

        <h2 id="children" className={legalH2}>
          Children
        </h2>
        <p>
          Glowcount is rated 4+. It doesn&rsquo;t knowingly collect information from anyone,
          including children.
        </p>

        <h2 id="where-we-operate" className={legalH2}>
          Where we operate
        </h2>
        <p>
          Glowcount is operated by {LEGAL_ENTITY} from {STUDIO_LOCATION}.
        </p>

        <h2 id="changes-to-this-policy" className={legalH2}>
          Changes to this policy
        </h2>
        <p>
          If Glowcount&rsquo;s data practices change, we&rsquo;ll update this page and its effective
          date before the change ships. Material changes will also be noted in the app&rsquo;s
          release notes.
        </p>

        <h2 id="contact" className={legalH2}>
          Contact
        </h2>
        <p>
          Questions about privacy in Glowcount? Email <SupportEmail /> or visit{" "}
          <Link href="/glowcount/support" className={legalExt}>
            Glowcount Support
          </Link>
          . We read every message.
        </p>
      </div>
    </article>
  );
}
