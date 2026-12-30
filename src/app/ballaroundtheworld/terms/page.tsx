import type { Metadata } from "next";
import Link from "next/link";
import { smartAppBanner } from "@/lib/apps";
import { LegalHeader, SupportEmail, legalExt, legalH2, legalUl } from "../../components/legal";

// Mirrors release/legal/terms.md in the game's repo (Hoops Board 3D), word for word. Change both together.
export const metadata: Metadata = {
  title: "Ball Around the World — Terms of Use",
  description: "The terms for Ball Around the World, including buying rolls and how chance works.",
  alternates: { canonical: "/ballaroundtheworld/terms" },
  ...smartAppBanner("ballaroundtheworld"),
};

export default function BallAroundTheWorldTermsPage() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <LegalHeader title="Terms of Use" effectiveDate="December 30, 2026" appName="Ball Around the World" />
      <div className="mt-8 space-y-5 text-[var(--ink)]/80 leading-relaxed border-t border-[var(--border)] pt-8">
        <h2 id="agreement" className={legalH2}>Agreement</h2>
        <p>These terms cover your use of Ball Around the World. By downloading or using the game, you agree to them. If you don&rsquo;t agree, please don&rsquo;t use it. If anything is unclear, ask us at <SupportEmail />.</p>
        <h2 id="what-the-game-is" className={legalH2}>What the game is</h2>
        <p>Ball Around the World is a dice board game about taking a basketball around 60 courts. You roll, collect things and build up each court. It isn&rsquo;t a gambling game, and it offers no cash or prizes with real value.</p>
        <h2 id="license" className={legalH2}>License</h2>
        <p>We give you a personal, non-exclusive, non-transferable license to use the game on Apple devices you own or control, as the App Store terms allow. Apple&rsquo;s standard <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer" className={legalExt}>Licensed Application End User License Agreement</a> also applies. These terms add to it and don&rsquo;t replace it.</p>
        <h2 id="buying-rolls" className={legalH2}>Buying rolls</h2>
        <p>The game is free to play, and rolls come back by themselves. If you&rsquo;d like more, you can buy them:</p>
        <table className="w-full max-w-sm text-left">
          <thead><tr><th scope="col" className="border-b border-[var(--border)] py-2 text-[var(--ink)]">Pack</th><th scope="col" className="border-b border-[var(--border)] py-2 text-[var(--ink)]">US price</th></tr></thead>
          <tbody>
            <tr><td className="border-b border-[var(--border)] py-2">60 rolls</td><td className="border-b border-[var(--border)] py-2">$0.99</td></tr>
            <tr><td className="border-b border-[var(--border)] py-2">340 rolls</td><td className="border-b border-[var(--border)] py-2">$4.99</td></tr>
            <tr><td className="border-b border-[var(--border)] py-2">800 rolls</td><td className="border-b border-[var(--border)] py-2">$9.99</td></tr>
            <tr><td className="border-b border-[var(--border)] py-2">1,800 rolls</td><td className="border-b border-[var(--border)] py-2">$19.99</td></tr>
            <tr><td className="border-b border-[var(--border)] py-2">Welcome offer, 200 rolls, once per player</td><td className="border-b border-[var(--border)] py-2">$1.99</td></tr>
          </tbody>
        </table>
        <ul className={legalUl}>
          <li>The first time you buy each pack in a game, it brings 50% more: 90, 510, 1,200 or 2,700 rolls. The welcome offer always brings 200.</li>
          <li>The App Store shows your local price before you confirm. Apple charges your Apple Account.</li>
          <li>Rolls are used up as you play. These aren&rsquo;t subscriptions, and nothing renews.</li>
          <li>Rolls you&rsquo;ve bought are part of your saved game. They can&rsquo;t be restored like a one-time unlock. They can only reach a new iPhone with your game, through your own iCloud, and we can&rsquo;t promise that it will arrive. Starting over erases them.</li>
          <li>Rolls are the only thing sold. Cards, coins and gear come from playing.</li>
          <li>We don&rsquo;t sell rolls in Washington State. Please don&rsquo;t buy them if you live there or while you&rsquo;re there. The game itself is free to play there, and the free rolls keep coming.</li>
          <li>Apple handles refunds. Request one at <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer" className={legalExt}>reportaproblem.apple.com</a>.</li>
          <li>If you&rsquo;re under 18, ask a parent or guardian before you buy.</li>
        </ul>
        <h2 id="chance-and-prizes" className={legalH2}>Chance and prizes</h2>
        <ul className={legalUl}>
          <li>Chance decides every result. Skill and knowledge don&rsquo;t change what you get, and neither does buying rolls. It gives you more turns with the same odds.</li>
          <li>The odds are in the game. Tap your rolls, then THE ODDS.</li>
          <li>Rolls, coins, cards, gear and other prizes exist only in the game. They have no cash value. You can&rsquo;t sell them, trade them, or exchange them for money, goods or services outside the game.</li>
        </ul>
        <h2 id="your-progress" className={legalH2}>Your progress</h2>
        <p>Your progress is saved on your iPhone and, if iCloud is on for the game, in your own iCloud. We don&rsquo;t have a copy, so we can&rsquo;t restore a lost game for you. The <Link href="/ballaroundtheworld/privacy" className={legalExt}>Privacy Policy</Link> explains what&rsquo;s saved and how to erase it.</p>
        <h2 id="names-and-places" className={legalH2}>Names and places</h2>
        <p>Ball Around the World is an independent game. It isn&rsquo;t connected to or endorsed by any sports league, team or player, or by any place shown in it.</p>
        <h2 id="acceptable-use" className={legalH2}>Acceptable use</h2>
        <p>Please don&rsquo;t misuse the game. Don&rsquo;t reverse-engineer it, except where the law allows it. Don&rsquo;t resell or redistribute the game or its content. Don&rsquo;t try to break its security, and don&rsquo;t use it in a way that breaks the law or anyone&rsquo;s rights.</p>
        <h2 id="intellectual-property" className={legalH2}>Intellectual property</h2>
        <p>The game, its name, icon, design and content belong to Frozen Grape unless noted otherwise, and are protected by intellectual-property law.</p>
        <h2 id="updates-and-availability" className={legalH2}>Updates and availability</h2>
        <p>We may update the game to fix problems, add features and keep up with iOS. Updates may add, change or remove features, prizes and the chances of getting them. The odds shown in the game change with them. We&rsquo;ll mention important changes in the release notes. We don&rsquo;t promise that any feature will always be available.</p>
        <h2 id="no-warranty" className={legalH2}>No warranty</h2>
        <p>The game is provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without warranties of any kind, to the maximum extent permitted by law. That includes warranties of merchantability, fitness for a particular purpose and non-infringement.</p>
        <h2 id="limitation-of-liability" className={legalH2}>Limitation of liability</h2>
        <p>To the maximum extent permitted by law, Frozen Grape&rsquo;s total liability for any claim related to the game is limited to the amount you paid in the game in the twelve months before the claim arose. We aren&rsquo;t liable for indirect, incidental, consequential or punitive damages, including lost data. Nothing here limits liability that the law doesn&rsquo;t allow us to limit.</p>
        <h2 id="ending-your-use" className={legalH2}>Ending your use</h2>
        <p>You can stop using the game anytime by deleting it. The sections on intellectual property, no warranty, limitation of liability and governing law still apply after you stop.</p>
        <h2 id="apple" className={legalH2}>Apple</h2>
        <p>These terms are between you and Frozen Grape, not Apple. Apple doesn&rsquo;t have to provide support or maintenance for the game. If the game fails to meet a warranty that applies, you can tell Apple, and Apple may refund the purchase price, if you paid one. Beyond that, Apple has no warranty obligation. We, not Apple, handle claims about the game. Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them. The <a href="https://www.apple.com/legal/internet-services/itunes/" target="_blank" rel="noopener noreferrer" className={legalExt}>Apple Media Services Terms</a> also apply when you use the App Store.</p>
        <h2 id="governing-law" className={legalH2}>Governing law</h2>
        <p>These terms are governed by the laws of the State of Texas, United States, without regard to conflict-of-laws principles. If you live somewhere with consumer-protection rules that can&rsquo;t be waived, they still apply to you.</p>
        <h2 id="changes" className={legalH2}>Changes</h2>
        <p>We may update these terms as the game changes. The effective date above changes when we do, and we&rsquo;ll note important changes in the release notes. If you keep using the game after a change, you accept the updated terms.</p>
        <h2 id="contact" className={legalH2}>Contact</h2>
        <p>Questions? Email <SupportEmail /> or visit <Link href="/ballaroundtheworld/support" className={legalExt}>Ball Around the World Support</Link>. We read every message.</p>
      </div>
    </article>
  );
}
