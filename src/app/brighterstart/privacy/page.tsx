import type { Metadata } from "next";
import Link from "next/link";
import { GOVERNING_LAW_STATE, LEGAL_ENTITY } from "@/lib/studio";
import { LegalHeader, SupportEmail, legalH2, legalUl, legalExt } from "../../components/legal";

// Bespoke policy for BrighterStart 2.0 — this URL is the Privacy Policy URL in
// App Store Connect. Source copy lives in the app repo (docs/Site/privacy.md);
// keep the two in sync if the app's behavior changes.

// Set this to the day 2.0 is submitted, before merging.
const EFFECTIVE_DATE = "December 21, 2026";

export const metadata: Metadata = {
  title: "BrighterStart — Privacy Policy",
  description: "How BrighterStart handles your data.",
  alternates: { canonical: "/brighterstart/privacy" },
};

export default function BrighterStartPrivacyPage() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <LegalHeader title="Privacy Policy" effectiveDate={EFFECTIVE_DATE} appName="BrighterStart" />
      <div className="mt-8 space-y-5 text-[var(--ink)]/80 leading-relaxed border-t border-[var(--border)] pt-8">
        <p>BrighterStart is a wake-up alarm and guided morning routine from Frozen Grape Studios.</p>

        <h2 className={legalH2}>In short</h2>
        <ul className={legalUl}>
          <li>
            What you do in BrighterStart stays on your iPhone or iPad. There&rsquo;s no account,
            and we have no server to send it to.
          </li>
          <li>No ads, no analytics, no tracking.</li>
          <li>Apple handles purchases. We never see your payment details.</li>
          <li>App Store privacy label: <strong>Data Not Collected</strong>.</li>
        </ul>

        <h2 className={legalH2}>What stays on your device</h2>
        <p>
          BrighterStart keeps your alarms, routines, morning and night records, check-ins, app
          blocker choices, Apple Home choices and settings on your device. If you connect Apple
          Health, it also keeps the sleep times it reads. We don&rsquo;t receive any of it.
        </p>
        <p>
          BrighterStart doesn&rsquo;t sync between devices. If you back up your device, Apple may
          include the app&rsquo;s data in that backup.
        </p>

        <h2 className={legalH2}>What we collect</h2>
        <p>
          Nothing. BrighterStart has no advertising, analytics or tracking software in it. It
          doesn&rsquo;t collect your name, email, location, contacts, advertising identifier or any
          other personal information.
        </p>

        <h2 className={legalH2}>Purchases</h2>
        <p>
          Apple processes BrighterStart Yearly, Monthly and Lifetime through your Apple Account.
          The app asks Apple whether you have a plan, when it ends, and which version of
          BrighterStart you first downloaded, because people who had version 1.0 get version 2.0
          free. It keeps the answer on your device. We never receive your payment card information.
          Buying and restoring need a connection to the App Store.
        </p>
        <p>
          Apple gives us sales reports. They don&rsquo;t include your name, email or payment
          details. Apple&rsquo;s part is covered by{" "}
          <a
            href="https://www.apple.com/legal/privacy/"
            target="_blank"
            rel="noopener noreferrer"
            className={legalExt}
          >
            Apple&rsquo;s privacy policy
          </a>
          .
        </p>
        <p>
          Apple manages renewals and cancellations. You can see or cancel your subscription anytime
          in Settings &rsaquo; [your name] &rsaquo; Subscriptions.
        </p>

        <h2 className={legalH2}>Apple Health</h2>
        <p>
          With your permission, BrighterStart reads your sleep records from Apple Health. It uses
          them to:
        </p>
        <ul className={legalUl}>
          <li>show when you really woke up, and how much you slept</li>
          <li>give you suggestions in the sleep coach</li>
          <li>
            wake you earlier once you&rsquo;ve slept enough, if you turn on{" "}
            <strong>Use sleep goal</strong> for an alarm. For this, the app can check for new sleep
            records in the background.
          </li>
        </ul>
        <p>
          BrighterStart saves those sleep times on your device so your history stays in place. It
          never writes to Health. Your health data is never used for advertising or marketing, and
          never disclosed to anyone else. Your alarm works without Health. You can turn access off
          anytime in Settings &rsaquo; Privacy &amp; Security &rsaquo; Health.
        </p>

        <h2 className={legalH2}>Screen Time (the app blocker)</h2>
        <p>
          If you turn on the app blocker, BrighterStart uses Apple&rsquo;s Screen Time to quiet the
          apps you choose at night. Apple doesn&rsquo;t tell us which apps you picked, and
          doesn&rsquo;t tell the app either: it hands over private codes that only Screen Time can
          read. Your choices and schedule stay on your device. You can turn access off anytime in
          the Settings app, under Screen Time.
        </p>

        <h2 className={legalH2}>Apple Home</h2>
        <p>
          If you connect Apple Home, BrighterStart reads the homes, rooms, devices and scenes
          you&rsquo;ve set up, so you can choose what changes when your morning or wind-down
          starts. Your choices stay on your device. Commands go through Apple Home, not through us.
          You can turn access off anytime in Settings &rsaquo; Privacy &amp; Security &rsaquo;
          HomeKit.
        </p>

        <h2 className={legalH2}>Camera and motion</h2>
        <p>
          The photo wake-up task takes a photo and checks on your device that you&rsquo;re up. The
          photo isn&rsquo;t saved or sent anywhere. The steps task counts your steps on your device
          while the task is running. Both are optional.
        </p>

        <h2 className={legalH2}>Apple Music and speakers</h2>
        <p>
          If you choose music for after your alarm, BrighterStart reads your Apple Music library so
          you can pick a song or playlist. Apple Music plays it, and Apple&rsquo;s speaker button
          chooses where it plays. We never receive what&rsquo;s in your library or what you listen
          to.
        </p>

        <h2 className={legalH2}>Alarms and notifications</h2>
        <p>
          Alarms and reminders are scheduled on your device. That includes the reminder that your
          free trial is about to end. Nothing is sent to us to schedule them.
        </p>

        <h2 className={legalH2}>Sharing</h2>
        <p>
          If you tap Share after a morning, BrighterStart makes a picture and opens Apple&rsquo;s
          share sheet. Nothing is shared unless you choose where it goes. After that, the terms of
          the app or person you sent it to apply.
        </p>

        <h2 className={legalH2}>Apple App Store and diagnostics</h2>
        <p>
          When you download BrighterStart, Apple processes the download under its own privacy
          policy. If you&rsquo;ve chosen to share analytics with app developers (Settings &rsaquo;
          Privacy &amp; Security &rsaquo; Analytics &amp; Improvements), Apple may send us crash
          reports and usage statistics that don&rsquo;t identify you.
        </p>

        <h2 className={legalH2}>Third parties</h2>
        <p>
          BrighterStart doesn&rsquo;t share data with anyone. The only outside services involved
          are Apple&rsquo;s, described above.
        </p>

        <h2 className={legalH2}>Keeping and deleting your data</h2>
        <ul className={legalUl}>
          <li>
            <strong>On your device:</strong> your data stays until you delete the app. Deleting it
            removes the data from your device. An older device backup may still hold a copy.
          </li>
          <li>
            <strong>If you turn off a permission:</strong> the app stops reading new data. Sleep
            times it already saved stay on your device until you delete the app.
          </li>
          <li>
            <strong>Purchases:</strong> Apple keeps your purchase history with your Apple Account.
            Deleting the app doesn&rsquo;t cancel a subscription.
          </li>
        </ul>

        <h2 className={legalH2}>When you contact us</h2>
        <p>
          If you email us, we use what you send only to reply to you. Please leave out health
          details that we don&rsquo;t need, and never send passwords or payment details.
        </p>

        <h2 className={legalH2}>Children</h2>
        <p>
          BrighterStart isn&rsquo;t directed at children. It doesn&rsquo;t knowingly collect
          information from anyone, including children.
        </p>

        <h2 className={legalH2}>Where we operate</h2>
        <p>
          BrighterStart is operated by {LEGAL_ENTITY} from {GOVERNING_LAW_STATE}, United States.
        </p>

        <h2 className={legalH2}>Changes to this policy</h2>
        <p>
          If what BrighterStart does with data changes, we&rsquo;ll update this page and its
          effective date before the change ships. We&rsquo;ll also mention it in the app&rsquo;s
          release notes.
        </p>

        <h2 className={legalH2}>Contact</h2>
        <p>
          Questions about privacy? Email <SupportEmail /> or visit{" "}
          <Link href="/brighterstart/support" className={legalExt}>BrighterStart Support</Link>. We
          read every message.
        </p>
      </div>
    </article>
  );
}
