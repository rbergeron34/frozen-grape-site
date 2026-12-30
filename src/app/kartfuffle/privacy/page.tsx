import type { Metadata } from "next";
import Link from "next/link";
import { LegalHeader, SupportEmail, legalExt, legalH2, legalUl } from "../../components/legal";

// Mirrors release/website-content/privacy.md in the Kartfuffle repo. Update both together.
// This URL is the Privacy Policy URL in App Store Connect.
const EFFECTIVE_DATE = "December 29, 2026";

export const metadata: Metadata = {
  title: "Kartfuffle — Privacy Policy",
  description:
    "Kartfuffle collects no data: no account, ads, analytics or tracking. When you race together, the iPhones talk straight to each other.",
  alternates: { canonical: "/kartfuffle/privacy" },
};

export default function KartfufflePrivacyPage() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <LegalHeader title="Privacy Policy" effectiveDate={EFFECTIVE_DATE} appName="Kartfuffle" />

      <div className="mt-8 space-y-5 text-[var(--ink)]/80 leading-relaxed border-t border-[var(--border)] pt-8">
        <p>
          Kartfuffle is a kart racing game for nearby iPhones from Frozen Grape Studios. It is coming
          soon. This policy describes version 1.0.
        </p>
        <h2 id="in-short" className={legalH2}>In short</h2>
        <ul className={legalUl}>
          <li>
            Kartfuffle collects no data about you. There&rsquo;s no Kartfuffle account and no server of
            ours.
          </li>
          <li>
            No ads, no third-party analytics, no tracking.
          </li>
          <li>
            When you race together, the phones talk straight to each other.
          </li>
          <li>
            Apple handles purchases. We never see your payment details.
          </li>
          <li>
            App Store privacy label: <strong>Data Not Collected</strong>.
          </li>
        </ul>
        <h2 id="what-stays-on-your-iphone" className={legalH2}>What stays on your iPhone</h2>
        <p>
          Kartfuffle saves your player name, driver, kart look, story progress, best times,
          race record and settings on your iPhone. It remembers the names of up to eight friends
          you&rsquo;ve raced with. It also saves how many free races you&rsquo;ve hosted and whether
          you have the Party Pass or the Full Game. We don&rsquo;t receive any of it. Depending on
          your settings, it may be included in a device backup that Apple manages.
        </p>
        <h2 id="racing-with-friends" className={legalH2}>Racing with friends</h2>
        <ul className={legalUl}>
          <li>
            <strong>To the phones in your race:</strong> your player name, your driver, how your kart
            looks, its race record (races, wins and crashes), up to three names of friends
            you&rsquo;ve raced with most, where your kart is while you race, and your race and
            mission results.
          </li>
          <li>
            <strong>To phones nearby that are looking for a race:</strong> the driver of the person
            hosting, such as Nell. They don&rsquo;t see the name you typed.
          </li>
          <li>
            <strong>To us:</strong> nothing. The race doesn&rsquo;t pass through a server.
          </li>
        </ul>
        <p>
          Kartfuffle has no chat and no online play. Pick a player name you&rsquo;re happy for the
          people in your race to see. You don&rsquo;t have to set one.
        </p>
        <h2 id="local-network-access" className={legalH2}>Local Network access</h2>
        <p>
          iOS asks for permission the first time you host or join a race. Kartfuffle uses it only to
          show a race you host to nearby iPhones, find races, and talk to the iPhones in your race. You can say no and still play alone. You can
          change it anytime in the iPhone&rsquo;s Settings › Apps › Kartfuffle.
        </p>
        <h2 id="what-we-collect" className={legalH2}>What we collect</h2>
        <p>
          Nothing. Kartfuffle has no advertising, analytics or tracking code. It doesn&rsquo;t collect
          your name, email, location, contacts, advertising identifier or any other personal
          information.
        </p>
        <h2 id="purchases" className={legalH2}>Purchases</h2>
        <p>
          Apple processes the two optional purchases, the Party Pass and the Full Game. Kartfuffle
          reads Apple&rsquo;s signed record of them on your iPhone to know what to open. We never
          receive your card details.{" "}
          <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer" className={legalExt}>Apple&rsquo;s
          privacy policy</a> covers how Apple handles the payment. Buying and restoring need an
          internet connection.
        </p>
        <h2 id="third-parties" className={legalH2}>Third parties</h2>
        <p>
          Kartfuffle sends no personal data to any company. Apple provides the App Store and in-app
          purchases under its own privacy policy.
        </p>
        <h2 id="keeping-and-deleting-your-data" className={legalH2}>Keeping and deleting your data</h2>
        <p>
          Your data stays on your iPhone until you delete Kartfuffle. Deleting the app deletes your
          progress, kart look and settings. A backup managed by Apple may keep a copy. Your purchases
          stay with your Apple Account.
        </p>
        <h2 id="children" className={legalH2}>Children</h2>
        <p>
          Kartfuffle isn&rsquo;t in the App Store&rsquo;s Kids category. It doesn&rsquo;t collect
          personal information from anyone, including children. It has no chat, ads or strangers.
        </p>
        <h2 id="if-you-email-us" className={legalH2}>If you email us</h2>
        <p>
          We use what you send only to answer you. Please don&rsquo;t include anything sensitive. We
          don&rsquo;t sell your information.
        </p>
        <h2 id="changes" className={legalH2}>Changes</h2>
        <p>
          If Kartfuffle&rsquo;s data practices change, we&rsquo;ll update this page and its date
          before the change takes effect.
        </p>
        <h2 id="contact" className={legalH2}>Contact</h2>
        <p>
          Email <SupportEmail /> or visit{" "}
          <Link href="/kartfuffle/support" className={legalExt}>Kartfuffle Support</Link>.
        </p>
      </div>
    </article>
  );
}
