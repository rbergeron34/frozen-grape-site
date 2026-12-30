import type { Metadata } from "next";
import Link from "next/link";
import { smartAppBanner } from "@/lib/apps";
import { LegalHeader, SupportEmail, legalExt, legalH2, legalUl } from "../../components/legal";

// Mirrors release/legal/privacy.md in the game's repo (Hoops Board 3D), word for word. Change both together.
export const metadata: Metadata = {
  title: "Ball Around the World — Privacy Policy",
  description: "What Ball Around the World saves on your iPhone and in your iCloud, and the anonymous play counts it sends.",
  alternates: { canonical: "/ballaroundtheworld/privacy" },
  ...smartAppBanner("ballaroundtheworld"),
};

export default function BallAroundTheWorldPrivacyPage() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <LegalHeader title="Privacy Policy" effectiveDate="December 30, 2026" appName="Ball Around the World" />
      <div className="mt-8 space-y-5 text-[var(--ink)]/80 leading-relaxed border-t border-[var(--border)] pt-8">
        <p>Ball Around the World is a dice board game from Frozen Grape Studios.</p>
        <h2 id="in-short" className={legalH2}>In short</h2>
        <ul className={legalUl}>
          <li>Your game is saved on your iPhone. If iCloud is on, a copy also goes in your own iCloud. We can&rsquo;t see either one.</li>
          <li>There&rsquo;s no account, and there are no ads or tracking.</li>
          <li>The game sends us anonymous play counts, such as how many players finish the first court. They don&rsquo;t tell us who you are, and you can turn them off.</li>
          <li>Apple handles purchases. We never see your payment details.</li>
          <li>App Store privacy label: <strong>Data Not Linked to You</strong> (Purchases and Usage Data).</li>
        </ul>
        <h2 id="what-s-saved-on-your-iphone" className={legalH2}>What&rsquo;s saved on your iPhone</h2>
        <p>The game saves your progress: where you are, what you&rsquo;ve built, your coins, rolls, cards and gear, and which purchases have been added to your rolls. It also saves your settings, and a note of which play counts (below) it has already sent. It keeps a few spare copies, so one damaged file doesn&rsquo;t lose your game.</p>
        <p>We don&rsquo;t receive your saved game. Depending on your settings, it may be part of a device backup that Apple manages.</p>
        <h2 id="icloud" className={legalH2}>iCloud</h2>
        <p>If you&rsquo;re signed in to iCloud and it&rsquo;s on for Ball Around the World, the game keeps a copy of your progress there. It uses Apple&rsquo;s key-value storage, a small space that belongs to your Apple Account. If you play on another iPhone with the same account, the game there can use that copy.</p>
        <ul className={legalUl}>
          <li><strong>What&rsquo;s in it:</strong> the progress listed above. It has no name, email address or other contact details.</li>
          <li><strong>How your phones are told apart:</strong> each iPhone&rsquo;s copy is filed under a short code. The code is made from an ID that Apple gives our apps on that phone. We never receive it.</li>
          <li><strong>Who can see it:</strong> we run no server for it and can&rsquo;t read it. <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer" className={legalExt}>Apple&rsquo;s privacy policy</a> covers how Apple handles iCloud.</li>
          <li><strong>Turning it off:</strong> open Settings › [your name] › iCloud and turn off Ball Around the World. The game still works and saves on your iPhone.</li>
        </ul>
        <h2 id="purchases" className={legalH2}>Purchases</h2>
        <p>You can buy extra rolls. Apple processes the payment through your Apple Account. The game reads Apple&rsquo;s signed record of the purchase on your iPhone, adds the rolls, and notes the purchase number so it can&rsquo;t be counted twice. We never receive your card details. The play counts below include the first pack bought, but not who bought it. <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer" className={legalExt}>Apple&rsquo;s privacy policy</a> covers Apple&rsquo;s part. Buying needs a connection to the App Store.</p>
        <h2 id="what-we-collect" className={legalH2}>What we collect</h2>
        <p>Anonymous play counts, and nothing else. They show us where people stop playing, so we can make the game better.</p>
        <ul className={legalUl}>
          <li><strong>What&rsquo;s sent:</strong> a few firsts, once each. They are: opening the game, your first rolls, build, hoop game and courts, coming back a day, three days or a week later, running out of rolls, seeing or opening the shop, tapping a price, a purchase that was cancelled or didn&rsquo;t go through, and the first pack you buy. The game&rsquo;s version, the date you first opened it, and whether it&rsquo;s a test copy go with them.</li>
          <li><strong>What isn&rsquo;t:</strong> your name, email address, Apple Account, location, or any ID for you or your iPhone. Each send has a random number made for that send alone, so we don&rsquo;t count it twice. We delete those numbers after about 30 days.</li>
          <li><strong>What we keep:</strong> totals, such as &ldquo;40 players finished the first court&rdquo;. We can&rsquo;t tell which players they were. A few firsts can arrive together, but we add each one to its own total and don&rsquo;t keep that they came together.</li>
          <li><strong>Your internet address:</strong> anything sent online shows its internet address to the company that receives it. We don&rsquo;t save it with the counts, or use it to work out who or where you are.</li>
          <li><strong>Turning it off:</strong> in the game, open MAP, tap the three lines at the top left, then tap the switch beside SHARE ANONYMOUS PLAY COUNTS. From then on the game doesn&rsquo;t note or send any.</li>
        </ul>
        <p>There are no advertising or tracking tools in the game. It doesn&rsquo;t ask for your name, email address, location, contacts or photos.</p>
        <h2 id="apple-app-store-and-diagnostics" className={legalH2}>Apple App Store and diagnostics</h2>
        <p>When you download the game or buy something in it, Apple processes that under its own privacy policy and gives us sales totals. They don&rsquo;t tell us who you are. If you&rsquo;ve chosen to share analytics with app developers (Settings › Privacy &amp; Security › Analytics &amp; Improvements), Apple may also send us crash reports and usage statistics. Those don&rsquo;t tell us who you are either.</p>
        <h2 id="third-parties" className={legalH2}>Third parties</h2>
        <p>We don&rsquo;t sell the play counts or share them with advertisers. Two companies handle them for us: Vercel, which runs our website and receives them, and Neon, which stores the totals. Apple&rsquo;s services are described above.</p>
        <h2 id="keeping-and-deleting-your-data" className={legalH2}>Keeping and deleting your data</h2>
        <p>We hold only totals. They don&rsquo;t say who anyone is, so there&rsquo;s nothing about you for us to look up or delete, and they have no end date. You control what&rsquo;s on your phone and in your iCloud.</p>
        <ul className={legalUl}>
          <li><strong>Start over:</strong> in the game, open MAP, tap the three lines at the top left, tap START OVER, then tap TAP AGAIN TO ERASE. This erases your progress, any rolls you have left, and this iPhone&rsquo;s iCloud copy. A new game takes its place. An old copy may stay in the game&rsquo;s own files on this iPhone until you delete the game.</li>
          <li><strong>Delete the game:</strong> this removes everything the game saved on this iPhone. The iCloud copy stays, so you can carry on if you install the game again. If you don&rsquo;t want that, start over first.</li>
          <li><strong>Other iPhones:</strong> each iPhone you&rsquo;ve played on has its own iCloud copy. Start over on that iPhone to erase its copy.</li>
        </ul>
        <h2 id="when-you-contact-us" className={legalH2}>When you contact us</h2>
        <p>If you email us, we use what you send only to reply to you. Please never send passwords or payment details.</p>
        <h2 id="children" className={legalH2}>Children</h2>
        <p>The game isn&rsquo;t directed at children under 13. We don&rsquo;t ask for anything that says who a player is, whatever their age. Parents can turn off the play counts with the switch described above. They can also turn off purchases in Settings › Screen Time, or use Ask to Buy.</p>
        <h2 id="where-we-operate" className={legalH2}>Where we operate</h2>
        <p>Ball Around the World is operated by Frozen Grape from Texas, United States.</p>
        <h2 id="changes-to-this-policy" className={legalH2}>Changes to this policy</h2>
        <p>If what the game does with data changes, we&rsquo;ll update this page and its date before the change ships. We&rsquo;ll also note important changes in the release notes.</p>
        <h2 id="contact" className={legalH2}>Contact</h2>
        <p>Questions about privacy? Email <SupportEmail /> or visit <Link href="/ballaroundtheworld/support" className={legalExt}>Ball Around the World Support</Link>. We read every message.</p>
      </div>
    </article>
  );
}
