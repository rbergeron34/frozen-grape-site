import type { Metadata } from "next";
import Link from "next/link";
import { GOVERNING_LAW_STATE, LEGAL_ENTITY } from "@/lib/studio";
import { LegalHeader, SupportEmail, legalExt, legalH2, legalUl } from "../../components/legal";
import { EFFECTIVE_DATE, PRICES } from "../content";

// Mirrors release/website-content/terms.md in the Glowcount app repo — update both together.
// This URL is the Terms of Use link in the App Store description, and the app's Settings
// and paywall link here. Prices must match App Store Connect and the paywall exactly.

export const metadata: Metadata = {
  title: "Glowcount — Terms of Use",
  description:
    "Terms of use for Glowcount, including Glowcount Plus subscriptions, the lifetime purchase, the free trial, and data disclaimers.",
  alternates: { canonical: "/glowcount/terms" },
};

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={legalExt}>
    {label}
  </a>
);

const REPORT_A_PROBLEM = "https://reportaproblem.apple.com";

const PLANS = [
  { plan: "Yearly", price: PRICES.yearly, renews: "Every year" },
  { plan: "Monthly", price: PRICES.monthly, renews: "Every month" },
];

export default function GlowcountTermsPage() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <LegalHeader title="Terms of Use" effectiveDate={EFFECTIVE_DATE} appName="Glowcount" />

      <div className="mt-8 space-y-5 text-[var(--ink)]/80 leading-relaxed border-t border-[var(--border)] pt-8">
        <h2 id="agreement" className={legalH2}>
          Agreement
        </h2>
        <p>
          These terms govern your use of Glowcount. By downloading or using the app, you agree to
          them. If you don&rsquo;t agree, please don&rsquo;t use the app. They&rsquo;re written to be
          plainly readable. If anything is unclear, ask us at <SupportEmail />.
        </p>

        <h2 id="what-glowcount-is" className={legalH2}>
          What Glowcount is
        </h2>
        <p>
          Glowcount is a daily geography puzzle. Each night it offers three puzzles in which you
          paint where a share of a place&rsquo;s people live, then shows the least land that holds
          them and scores how close you came. It isn&rsquo;t a census, a map service or a source of
          official statistics.
        </p>

        <h2 id="license" className={legalH2}>
          License
        </h2>
        <p>
          We grant you a personal, non-exclusive, non-transferable license to use Glowcount on Apple
          devices you own or control, as the App Store terms permit. Your use is also governed by
          Apple&rsquo;s standard{" "}
          {ext(
            "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
            "Licensed Application End User License Agreement",
          )}
          . These terms add to it and don&rsquo;t replace it.
        </p>

        <h2 id="subscriptions" className={legalH2}>
          Subscriptions
        </h2>
        <p>
          Glowcount offers <strong>Glowcount Plus</strong>, an auto-renewable subscription:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--ink)]">
                <th scope="col" className="py-2 pr-4 font-bold">Plan</th>
                <th scope="col" className="py-2 pr-4 font-bold">Price</th>
                <th scope="col" className="py-2 font-bold">Renews</th>
              </tr>
            </thead>
            <tbody>
              {PLANS.map((p) => (
                <tr key={p.plan} className="border-b border-[var(--border)]">
                  <td className="py-2 pr-4">{p.plan}</td>
                  <td className="py-2 pr-4 tabular-nums">{p.price}</td>
                  <td className="py-2">{p.renews}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Prices are in US dollars. The App Store shows your local price before you confirm.
          Glowcount Plus includes every earlier night, unlimited fresh puzzles and Pick a place. The
          three nightly puzzles, the last 7 nights, the streak, sharing, the widget and the reminder
          stay free.
        </p>
        <ul className={legalUl}>
          <li>
            <strong>Payment.</strong> Payment is charged to your Apple Account when you confirm the
            purchase.
          </li>
          <li>
            <strong>Automatic renewal.</strong> The subscription renews automatically for the same
            period and at the same price, unless you turn off auto-renew at least 24 hours before the
            end of the current period.
          </li>
          <li>
            <strong>Renewal charge.</strong> Your account is charged for renewal within the 24 hours
            before the current period ends.
          </li>
          <li>
            <strong>Managing and cancelling.</strong> Manage or cancel anytime in Settings › [your
            name] › Subscriptions › Glowcount. Cancelling stops the next renewal, and you keep access
            until the end of the period you&rsquo;ve paid for. Deleting the app doesn&rsquo;t cancel
            a subscription.
          </li>
          <li>
            <strong>Free trial.</strong> The 1-week free trial on the yearly plan becomes a paid
            subscription at {PRICES.yearly} per year unless you cancel at least 24 hours before it
            ends. Any unused portion of a free trial is forfeited when you buy a subscription.
          </li>
          <li>
            <strong>Price changes.</strong> Apple tells you before a price increase and, where
            it&rsquo;s required, asks you to agree before the new price applies.
          </li>
          <li>
            <strong>Refunds.</strong> Apple handles refunds under its policies. Request one at{" "}
            {ext(REPORT_A_PROBLEM, "reportaproblem.apple.com")}.
          </li>
          <li>
            <strong>Restoring.</strong> Use Restore purchases (on the Plus screen, or in Settings)
            with the Apple Account that subscribed.
          </li>
        </ul>

        <h2 id="in-app-purchases" className={legalH2}>
          In-app purchases
        </h2>
        <p>
          Glowcount Plus, lifetime ({PRICES.lifetime}, one time) unlocks everything Glowcount Plus
          includes. It isn&rsquo;t a subscription and never renews.
        </p>
        <ul className={legalUl}>
          <li>Apple processes the payment through your Apple Account.</li>
          <li>
            Purchases are tied to your Apple Account. On a new device, use Restore purchases in
            Settings.
          </li>
          <li>
            Refunds are handled by Apple. Request one at{" "}
            {ext(REPORT_A_PROBLEM, "reportaproblem.apple.com")}.
          </li>
        </ul>

        <h2 id="important-disclaimers" className={legalH2}>
          Important disclaimers
        </h2>
        <ul className={legalUl}>
          <li>
            Glowcount&rsquo;s population figures are estimates from a global model (GHS-POP R2023A,
            European Commission Joint Research Centre), not a headcount. Answers are a good picture,
            not a census.
          </li>
          <li>
            Borders and place names come from Natural Earth. Their appearance in Glowcount
            isn&rsquo;t a statement about any border or territory, and Glowcount leaves out countries
            whose borders are disputed or legally sensitive.
          </li>
        </ul>

        <h2 id="acceptable-use" className={legalH2}>
          Acceptable use
        </h2>
        <p>
          Don&rsquo;t misuse the app. That means no reverse-engineering except where the law allows
          it, no reselling or redistributing the app or its content, no attempts to break its
          security, and no using it in a way that breaks the law or infringes anyone&rsquo;s rights.
        </p>

        <h2 id="intellectual-property" className={legalH2}>
          Intellectual property
        </h2>
        <p>
          The app, its name, icon, design and content belong to {LEGAL_ENTITY} unless noted
          otherwise, and are protected by intellectual-property law. Population data is used under
          CC BY 4.0 and credited in the app; Natural Earth data is in the public domain. You&rsquo;re
          welcome to take inspiration from the app. Please don&rsquo;t copy the brand.
        </p>

        <h2 id="updates-and-availability" className={legalH2}>
          Updates and availability
        </h2>
        <p>
          We update Glowcount to fix bugs, add features and keep up with iOS. Updates may add,
          change or remove features, and we&rsquo;ll note material changes in the release notes. We
          don&rsquo;t promise that any feature will be available at all times, and features that
          depend on our servers or on third-party services may be interrupted.
        </p>

        <h2 id="no-warranty" className={legalH2}>
          No warranty
        </h2>
        <p>
          Glowcount is provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without
          warranties of any kind, to the maximum extent permitted by law. That includes warranties
          of merchantability, fitness for a particular purpose and non-infringement.
        </p>

        <h2 id="limitation-of-liability" className={legalH2}>
          Limitation of liability
        </h2>
        <p>
          To the maximum extent permitted by law, {LEGAL_ENTITY}&rsquo;s total liability for any
          claim related to Glowcount is limited to the amount you paid for the app in the twelve
          months before the claim arose. We aren&rsquo;t liable for indirect, incidental,
          consequential or punitive damages, including lost data. Nothing here limits liability
          that the law doesn&rsquo;t allow us to limit.
        </p>

        <h2 id="termination" className={legalH2}>
          Termination
        </h2>
        <p>
          You can stop using Glowcount anytime by deleting it. We may suspend access to online
          features if you seriously or repeatedly break these terms. The sections on intellectual
          property, no warranty, limitation of liability and governing law still apply after you
          stop.
        </p>

        <h2 id="apple" className={legalH2}>
          Apple
        </h2>
        <p>
          These terms are between you and {LEGAL_ENTITY}, not Apple. Apple has no obligation to
          provide support or maintenance for the app. If the app fails to meet an applicable
          warranty, you can tell Apple, and Apple may refund the purchase price. Beyond that, Apple
          has no warranty obligation. We, not Apple, are responsible for handling claims about the
          app. Apple and its subsidiaries are third-party beneficiaries of these terms and may
          enforce them. You&rsquo;re also bound by the{" "}
          {ext("https://www.apple.com/legal/internet-services/itunes/", "Apple Media Services Terms")}{" "}
          for App Store purchases.
        </p>

        <h2 id="governing-law" className={legalH2}>
          Governing law
        </h2>
        <p>
          These terms are governed by the laws of the State of {GOVERNING_LAW_STATE}, United States,
          without regard to conflict-of-laws principles. If you live somewhere with mandatory
          consumer-protection rules, they still apply to you. Nothing here removes them.
        </p>

        <h2 id="changes" className={legalH2}>
          Changes
        </h2>
        <p>
          We may update these terms as the app changes. The effective date above changes when we
          do, and material changes are noted in the release notes. Continuing to use the app after a
          change means you accept the updated terms.
        </p>

        <h2 id="contact" className={legalH2}>
          Contact
        </h2>
        <p>
          Questions? Email <SupportEmail /> or visit{" "}
          <Link href="/glowcount/support" className={legalExt}>
            Glowcount Support
          </Link>
          . We read every message.
        </p>
      </div>
    </article>
  );
}
