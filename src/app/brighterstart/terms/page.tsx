import type { Metadata } from "next";
import Link from "next/link";
import { GOVERNING_LAW_STATE, LEGAL_ENTITY } from "@/lib/studio";
import { LegalHeader, SupportEmail, legalH2, legalUl, legalExt } from "../../components/legal";

// Bespoke terms for BrighterStart 2.0 — the generated /apps/brighterstart/terms
// redirects here. Source copy lives in the app repo (docs/Site/terms.md);
// keep the two in sync if the app's behavior changes.

// Set this to the day 2.0 is submitted, before merging.
const EFFECTIVE_DATE = "December 21, 2026";

export const metadata: Metadata = {
  title: "BrighterStart — Terms of Use",
  description: "Terms of use for BrighterStart.",
  alternates: { canonical: "/brighterstart/terms" },
};

const plans = [
  ["BrighterStart Yearly", "$39.99", "Every year", "14 days, for new subscribers"],
  ["BrighterStart Monthly", "$9.99", "Every month", "None"],
  ["BrighterStart Lifetime", "$49.99, once", "Never", "None"],
];

export default function BrighterStartTermsPage() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <LegalHeader title="Terms of Use" effectiveDate={EFFECTIVE_DATE} appName="BrighterStart" />
      <div className="mt-8 space-y-5 text-[var(--ink)]/80 leading-relaxed border-t border-[var(--border)] pt-8">
        <h2 className={legalH2}>Agreement</h2>
        <p>
          These terms govern your use of BrighterStart. By downloading or using the app, you agree
          to them. If you don&rsquo;t agree, please don&rsquo;t use the app. They&rsquo;re written
          to be plainly readable. If anything is unclear, ask us at <SupportEmail />.
        </p>

        <h2 className={legalH2}>What BrighterStart is</h2>
        <p>
          BrighterStart is a wake-up alarm and guided morning routine for personal use. It
          isn&rsquo;t a medical device, a parental control or an emergency alert.
        </p>

        <h2 className={legalH2}>License</h2>
        <p>
          We grant you a personal, non-exclusive, non-transferable license to use BrighterStart on
          Apple devices you own or control, as the App Store terms permit. Your use is also
          governed by Apple&rsquo;s standard{" "}
          <a
            href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
            target="_blank"
            rel="noopener noreferrer"
            className={legalExt}
          >
            Licensed Application End User License Agreement
          </a>
          . These terms add to it and don&rsquo;t replace it.
        </p>

        <h2 className={legalH2}>What it costs</h2>
        <p>
          These prices are for version 2.0 and later. BrighterStart is free to download, and using
          it needs one of these plans. Each one opens the whole app.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--ink)]">
                {["Plan", "Price", "Renews", "Free trial"].map((heading) => (
                  <th key={heading} scope="col" className="py-2 pr-3 align-bottom">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plans.map((row) => (
                <tr key={row[0]} className="border-b border-[var(--border)]">
                  {row.map((cell, index) => (
                    <td key={index} className="py-2 pr-3 align-top">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Prices are in US dollars. The App Store shows your local price before you confirm.</p>
        <p>
          <strong>If you had version 1.0.</strong> If you first downloaded BrighterStart from the
          App Store before version 2.0, all of version 2.0 is free for you. Use the same Apple
          Account you downloaded it with.
        </p>

        <h2 className={legalH2}>Subscriptions</h2>
        <p>These apply to the yearly and monthly plans.</p>
        <ul className={legalUl}>
          <li>
            <strong>Payment.</strong> Payment is charged to your Apple Account when you confirm the
            purchase, or when your free trial ends.
          </li>
          <li>
            <strong>Automatic renewal.</strong> Your subscription renews for the same period at the
            same price, unless you turn off auto-renew at least 24 hours before the current period
            ends.
          </li>
          <li>
            <strong>Renewal charge.</strong> Your account is charged within the 24 hours before the
            current period ends.
          </li>
          <li>
            <strong>Free trial.</strong> The 14-day free trial becomes a yearly subscription at
            $39.99 a year unless you cancel at least 24 hours before it ends. Each Apple Account
            can use the free trial once. Any unused part of a trial ends when you buy a
            subscription.
          </li>
          <li>
            <strong>Managing and cancelling.</strong> Manage or cancel anytime in Settings &rsaquo;
            [your name] &rsaquo; Subscriptions. Cancelling stops the next renewal, and you keep
            access until the end of the period. Deleting the app doesn&rsquo;t cancel a
            subscription.
          </li>
          <li>
            <strong>Price changes.</strong> Apple tells you before a price increase and, where
            it&rsquo;s required, asks you to agree before the new price applies.
          </li>
        </ul>

        <h2 className={legalH2}>Lifetime</h2>
        <p>
          BrighterStart Lifetime is a one-time purchase. It isn&rsquo;t a subscription and never
          renews. <strong>Buying it doesn&rsquo;t cancel a subscription you already have.</strong>{" "}
          Cancel that yourself, or it will keep renewing. The app reminds you and shows you where.
        </p>

        <h2 className={legalH2}>If your trial or subscription ends</h2>
        <ul className={legalUl}>
          <li>
            <strong>Alarms you&rsquo;ve already set keep ringing,</strong> and you can always stop
            them, turn them off or remove them.
          </li>
          <li>
            You&rsquo;ll need a plan to add or change an alarm, and to use routines, the sleep
            coach, Apple Home, music and the bedside clock.
          </li>
          <li>The app blocker switches off, so your apps aren&rsquo;t left blocked.</li>
          <li>A routine you&rsquo;ve already started can be finished.</li>
        </ul>

        <h2 className={legalH2}>Refunds and restoring</h2>
        <ul className={legalUl}>
          <li>
            Apple handles payments and refunds. Request a refund at{" "}
            <a
              href="https://reportaproblem.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className={legalExt}
            >
              reportaproblem.apple.com
            </a>
            .
          </li>
          <li>
            To get a purchase back on a new device, use <strong>Restore</strong> on the payment
            screen or under <strong>Your plan</strong> in BrighterStart&rsquo;s Settings, with the
            Apple Account that bought it.
          </li>
        </ul>

        <h2 className={legalH2}>Alarm reliability</h2>
        <p>
          BrighterStart uses Apple&rsquo;s alarm system. Even so, no app can ring on a phone that
          is turned off, out of battery, or where you&rsquo;ve turned off permission for alarms.{" "}
          <strong>
            Don&rsquo;t rely on BrighterStart as your only alarm when missing a wake-up could put
            you or someone else at risk.
          </strong>
        </p>
        <p>
          If you use a sleep goal, an earlier alarm depends on sleep records arriving from your
          Apple Watch in time. If they don&rsquo;t, your latest alarm still applies.
        </p>

        <h2 className={legalH2}>Not medical advice</h2>
        <p>
          The sleep coach, wake charts and suggestions are general wellness information based on
          your own use. They aren&rsquo;t medical advice, diagnosis or treatment. BrighterStart
          doesn&rsquo;t diagnose, treat or cure ADHD, insomnia or any other condition. If you have
          a sleep disorder or another medical condition, or think you might, talk to a qualified
          professional.
        </p>

        <h2 className={legalH2}>The app blocker</h2>
        <p>
          The app blocker is a tool you turn on, set up and can end yourself inside BrighterStart.
          It isn&rsquo;t a parental control, and shouldn&rsquo;t be relied on as one.
        </p>

        <h2 className={legalH2}>Apple Home</h2>
        <p>
          BrighterStart asks Apple Home to change the devices you choose when a routine starts.
          Choose only devices that are safe to switch while you&rsquo;re asleep or in another room.
          We don&rsquo;t control your devices and can&rsquo;t promise that each one will respond.
        </p>

        <h2 className={legalH2}>Your data</h2>
        <p>
          Your data stays on your device. The{" "}
          <Link href="/brighterstart/privacy" className={legalExt}>Privacy Policy</Link> has the
          details.
        </p>

        <h2 className={legalH2}>Acceptable use</h2>
        <p>
          Don&rsquo;t misuse the app. That means no reverse-engineering except where the law allows
          it, no reselling or redistributing the app or its content, no attempts to break its
          security, and no using it in a way that breaks the law or infringes anyone&rsquo;s
          rights.
        </p>

        <h2 className={legalH2}>Intellectual property</h2>
        <p>
          The app, its name, icon, design and content belong to {LEGAL_ENTITY} unless noted
          otherwise, and are protected by intellectual-property law.
        </p>

        <h2 className={legalH2}>Updates and availability</h2>
        <p>
          We update BrighterStart to fix bugs, add features and keep up with iOS. Updates may add,
          change or remove features, and we&rsquo;ll note material changes in the release notes. We
          don&rsquo;t promise that any feature will be available at all times.
        </p>

        <h2 className={legalH2}>No warranty</h2>
        <p>
          BrighterStart is provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without
          warranties of any kind, to the maximum extent permitted by law. That includes warranties
          of merchantability, fitness for a particular purpose and non-infringement.
        </p>

        <h2 className={legalH2}>Limitation of liability</h2>
        <p>
          To the maximum extent permitted by law, {LEGAL_ENTITY}&rsquo;s total liability for any
          claim related to BrighterStart is limited to the amount you paid for the app in the
          twelve months before the claim arose. We aren&rsquo;t liable for indirect, incidental,
          consequential or punitive damages, including damages from a missed or late alarm and lost
          data. Nothing here limits liability that the law doesn&rsquo;t allow us to limit.
        </p>

        <h2 className={legalH2}>Ending these terms</h2>
        <p>
          You can stop using BrighterStart anytime by deleting it. Cancel any subscription
          separately. The sections on intellectual property, no warranty, limitation of liability
          and governing law still apply after you stop.
        </p>

        <h2 className={legalH2}>Apple</h2>
        <p>
          These terms are between you and {LEGAL_ENTITY}, not Apple. Apple has no obligation to
          provide support or maintenance for the app. If the app fails to meet an applicable
          warranty, you can tell Apple, and Apple may refund the purchase price. Beyond that, Apple
          has no warranty obligation. We, not Apple, are responsible for handling claims about the
          app. Apple and its subsidiaries are third-party beneficiaries of these terms and may
          enforce them. You&rsquo;re also bound by the{" "}
          <a
            href="https://www.apple.com/legal/internet-services/itunes/"
            target="_blank"
            rel="noopener noreferrer"
            className={legalExt}
          >
            Apple Media Services Terms
          </a>{" "}
          for App Store purchases.
        </p>

        <h2 className={legalH2}>Governing law</h2>
        <p>
          These terms are governed by the laws of the State of {GOVERNING_LAW_STATE}, United
          States, without regard to conflict-of-laws principles. If you live somewhere with
          mandatory consumer-protection rules, they still apply to you. Nothing here removes them.
        </p>

        <h2 className={legalH2}>Changes</h2>
        <p>
          We may update these terms as the app changes. The effective date above changes when we
          do, and material changes are noted in the release notes. Continuing to use the app after
          a change means you accept the updated terms.
        </p>

        <h2 className={legalH2}>Contact</h2>
        <p>
          Questions? Email <SupportEmail /> or visit{" "}
          <Link href="/brighterstart/support" className={legalExt}>BrighterStart Support</Link>. We
          read every message.
        </p>
      </div>
    </article>
  );
}
