import type { Metadata } from "next";
import Link from "next/link";
import { LegalHeader, SupportEmail, legalExt, legalH2, legalUl } from "../../components/legal";

// Mirrors release/website-content/privacy.md in the Kartraption repo. Update both together.
// This URL is the Privacy Policy URL in App Store Connect.
const EFFECTIVE_DATE = "December 30, 2026";

export const metadata: Metadata = {
  title: "Kartraption — Privacy Policy",
  description:
    "No account, ads or tracking. Anonymous play counts are off unless you turn them on. When you race together, the iPhones talk straight to each other.",
  alternates: { canonical: "/kartraption/privacy" },
};

export default function KartraptionPrivacyPage() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <LegalHeader title="Privacy Policy" effectiveDate={EFFECTIVE_DATE} appName="Kartraption" />

      <div className="mt-8 space-y-5 text-[var(--ink)]/80 leading-relaxed border-t border-[var(--border)] pt-8">
        <p>
          Kartraption is a kart racing game for nearby iPhones from Frozen Grape Studios. It is coming
          soon. This policy describes version 1.0.
        </p>
        <h2 id="in-short" className={legalH2}>In short</h2>
        <ul className={legalUl}>
          <li>
            There&rsquo;s no Kartraption account, and there are no ads or tracking.
          </li>
          <li>
            If you turn them on, the game sends us anonymous play counts, such as how many players finish a race with a friend. They&rsquo;re off until you do, and they don&rsquo;t tell us who you are.
          </li>
          <li>
            When you race together, the phones talk straight to each other.
          </li>
          <li>
            Apple handles purchases. We never see your payment details.
          </li>
          <li>
            App Store privacy label: <strong>Data Not Linked to You</strong> (Purchases and Usage
            Data).
          </li>
        </ul>
        <h2 id="what-stays-on-your-iphone" className={legalH2}>What stays on your iPhone</h2>
        <p>
          Kartraption saves your player name, driver, kart look, story progress, best times,
          race record and settings on your iPhone. It remembers the names of up to eight friends you&rsquo;ve raced with, and never sends them to anybody. It also saves how many free races you&rsquo;ve hosted and whether
          you have the Party Pass or the Full Game, and notes which play counts (below) it has
          already sent. We don&rsquo;t receive your saved game. Depending on
          your settings, it may be included in a device backup that Apple manages.
        </p>
        <h2 id="racing-with-friends" className={legalH2}>Racing with friends</h2>
        <ul className={legalUl}>
          <li>
            <strong>To the phones in your race:</strong> your player name, your driver, how your kart
            looks, its race record (races, wins and crashes), where your kart is while you race, and your race and
            mission results.
          </li>
          <li>
            <strong>To phones nearby that are looking for a race:</strong> the driver of the person
            hosting, such as Nell. They don&rsquo;t see the name you typed.
          </li>
          <li>
            <strong>To us:</strong> nothing about the race itself, which doesn&rsquo;t pass through a
            server. If you&rsquo;ve turned the play counts on, they include that a race with friends was finished, but not who was in it.
          </li>
        </ul>
        <p>
          Kartraption has no chat and no online play. Pick a player name you&rsquo;re happy for the
          people in your race to see. You don&rsquo;t have to set one.
        </p>
        <h2 id="local-network-access" className={legalH2}>Local Network access</h2>
        <p>
          iOS asks for permission the first time you host or join a race. Kartraption uses it only to
          show a race you host to nearby iPhones, find races, and talk to the iPhones in your race. You can say no and still play alone. You can
          change it anytime in the iPhone&rsquo;s Settings › Apps › Kartraption.
        </p>
        <h2 id="what-we-collect" className={legalH2}>What we collect</h2>
        <p>
          Nothing, unless you turn on anonymous play counts. They show us which parts of the game people reach, so we can make it better. The game plays the same either way.
        </p>
        <ul className={legalUl}>
          <li>
            <strong>What&rsquo;s sent:</strong> a few firsts, once each. They are: opening the game, coming back a day or a week later, finishing a race alone, finishing the fourth story race, tapping RACE WITH FRIENDS, finding another phone, finishing a race with friends, a rematch, a race with three or more people, seeing the purchase screen, tapping a price, and which purchase you make first. The game&rsquo;s version, the date you first turned the counts on, and whether it&rsquo;s a test copy go with them.
          </li>
          <li>
            <strong>What isn&rsquo;t:</strong> your player name, your friends&rsquo; names, your email address, Apple Account, location, or any ID for you or your iPhone. Each send has a random number made for that send alone, so we don&rsquo;t count it twice. We delete those numbers after about 30 days.
          </li>
          <li>
            <strong>What we keep:</strong> totals, such as &ldquo;40 players finished a race with a friend&rdquo;. We can&rsquo;t tell which players they were. A few firsts can arrive together, but we add each one to its own total and don&rsquo;t keep that they came together.
          </li>
          <li>
            <strong>What any connection shows:</strong> anything sent online shows the company that receives it your internet address, and details such as the app&rsquo;s version, the iPhone&rsquo;s software and its language. We don&rsquo;t save those with the counts, or use them to work out who or where you are.
          </li>
          <li>
            <strong>Turning it on or off:</strong> on the home screen, tap the gear, then tap SHARE ANONYMOUS PLAY COUNTS. While it says OFF, the game doesn&rsquo;t note or send any.
          </li>
        </ul>
        <p>
          Kartraption has no advertising or tracking code. It doesn&rsquo;t collect your name, email,
          location, contacts or advertising identifier.
        </p>
        <h2 id="purchases" className={legalH2}>Purchases</h2>
        <p>
          Apple processes the two optional purchases, the Party Pass and the Full Game. Kartraption
          reads Apple&rsquo;s signed record of them on your iPhone to know what to open. We never
          receive your card details. If they&rsquo;re on, the play counts include which purchase came first, but not who made it.{" "}
          <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer" className={legalExt}>Apple&rsquo;s
          privacy policy</a> covers how Apple handles the payment. Buying and restoring need an
          internet connection.
        </p>
        <h2 id="third-parties" className={legalH2}>Third parties</h2>
        <p>
          We don&rsquo;t sell the play counts or share them with advertisers. Two companies handle them
          for us: Vercel, which runs our website and receives them, and Neon, which stores the totals.
          Apple provides the App Store and in-app purchases under its own privacy policy. If
          you&rsquo;ve chosen to share analytics with app developers in your iPhone&rsquo;s settings,
          Apple may also send us crash reports and usage statistics that don&rsquo;t say who you are.
        </p>
        <h2 id="keeping-and-deleting-your-data" className={legalH2}>Keeping and deleting your data</h2>
        <p>
          The play counts we hold are only totals. They don&rsquo;t say who anyone is, so there&rsquo;s
          nothing about you for us to look up or delete, and they have no end date.
        </p>
        <p>
          Your saved game stays on your iPhone until you delete Kartraption. Deleting the app deletes your
          progress, kart look and settings. A backup managed by Apple may keep a copy. Your purchases
          stay with your Apple Account.
        </p>
        <h2 id="children" className={legalH2}>Children</h2>
        <p>
          Kartraption isn&rsquo;t in the App Store&rsquo;s Kids category. It doesn&rsquo;t ask anyone, including children, for personal information, and it has no chat, ads or strangers. The play counts are off unless somebody turns them on.
        </p>
        <p>
          Some places, such as Texas, require apps to check a player&rsquo;s age group. There, on iOS 26.2 or later, the game asks Apple for it when it opens. Apple may tell you that it was shared. We use it only to keep the
          play counts away from anyone under 18, or whose age group we don&rsquo;t get. It isn&rsquo;t saved and
          never leaves the iPhone.
        </p>
        <h2 id="if-you-email-us" className={legalH2}>If you email us</h2>
        <p>
          We use what you send only to answer you. Please don&rsquo;t include anything sensitive. We
          don&rsquo;t sell your information.
        </p>
        <h2 id="changes" className={legalH2}>Changes</h2>
        <p>
          If Kartraption&rsquo;s data practices change, we&rsquo;ll update this page and its date
          before the change takes effect.
        </p>
        <h2 id="contact" className={legalH2}>Contact</h2>
        <p>
          Email <SupportEmail /> or visit{" "}
          <Link href="/kartraption/support" className={legalExt}>Kartraption Support</Link>.
        </p>
      </div>
    </article>
  );
}
