import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { smartAppBanner } from "@/lib/apps";
import { SupportEmail, legalExt, legalH2, legalUl } from "../../components/legal";

// Mirrors release/legal/support.md in the game's repo (Hoops Board 3D), word for word. Change both together.
export const metadata: Metadata = {
  title: "Ball Around the World — Support",
  description: "Help with Ball Around the World: rolls, purchases, odds, saved games and moving to a new iPhone.",
  alternates: { canonical: "/ballaroundtheworld/support" },
  ...smartAppBanner("ballaroundtheworld"),
};

export default function BallAroundTheWorldSupportPage() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <div className="flex items-center gap-4">
        <Image src="/assets/apps/ballaroundtheworld/icon.png" alt="" width={72} height={72} className="rounded-2xl shadow-md" />
        <div>
          <p className="text-sm font-bold text-[#B84600]">Ball Around the World</p>
          <h1 className="text-4xl font-extrabold tracking-tight">Support</h1>
        </div>
      </div>
      <p className="mt-6">Email <SupportEmail />.</p>
      <div className="mt-8 space-y-5 text-[var(--ink)]/80 leading-relaxed border-t border-[var(--border)] pt-8">
        <p>Ball Around the World is a dice board game about taking a basketball around 60 courts. Stuck on something, or found a bug? We read every message.</p>
        <h2 id="report-a-problem" className={legalH2}>Report a problem</h2>
        <p>To help us fix it, include:</p>
        <ul className={legalUl}>
          <li>The game&rsquo;s version (in the game: MAP, the three lines at the top left, CREDITS)</li>
          <li>Your iPhone model and iOS version (Settings › General › About)</li>
          <li>What you were doing, what happened, and what you expected</li>
          <li>A screenshot or screen recording, if you can</li>
        </ul>
        <p>Never send passwords or payment details.</p>
        <h2 id="quick-answers" className={legalH2}>Quick answers</h2>
        <h3 id="i-m-out-of-rolls-what-now" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">I&rsquo;m out of rolls. What now?</h3>
        <p>When you have fewer than 50, five come back free every 30 minutes, whether the game is open or closed. Tap your rolls to pick up two more every 8 hours. Prizes can take you above 50. While you wait, you can still spend coins in BUILD or drop any balls you have in RIM DROP. If you&rsquo;d rather not wait, tap your rolls to buy more.</p>
        <h3 id="can-i-get-better-at-it" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">Can I get better at it?</h3>
        <p>No. Chance decides everything. There&rsquo;s nothing to aim or time, and tapping sooner or later doesn&rsquo;t change what you get.</p>
        <h3 id="what-can-i-buy" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">What can I buy?</h3>
        <p>Only rolls: 60 for $0.99, 340 for $4.99, 800 for $9.99 or 1,800 for $19.99 in the US, and a one-time welcome offer of 200 for $1.99. The first time you buy each of the four sizes, it brings 50% more. The App Store shows your local price. Cards and coins can&rsquo;t be bought, and there are no ads or subscriptions.</p>
        <h3 id="why-can-t-i-buy-rolls" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">Why can&rsquo;t I buy rolls?</h3>
        <p>We don&rsquo;t sell them in Washington State. The shop checks roughly where you are each time it opens, and in the US it asks you one question before your first purchase. If it can&rsquo;t tell, for example with a VPN on or no signal, the packs stay hidden. Try again on another connection. If you pressed the wrong answer, the game asks again after 90 days. The free rolls keep coming either way.</p>
        <h3 id="what-are-the-odds" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">What are the odds?</h3>
        <p>They&rsquo;re in the game. Tap your rolls, then THE ODDS. Buying rolls gives you more turns with the same odds.</p>
        <h3 id="i-bought-rolls-and-they-didn-t-come" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">I bought rolls and they didn&rsquo;t come</h3>
        <p>Check that you&rsquo;re online, then close the game and open it again. The App Store hands over a purchase that was cut off the next time the game opens. If you asked a parent to approve it, the rolls arrive once they do. If they still don&rsquo;t come, email us.</p>
        <h3 id="can-i-get-a-refund" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">Can I get a refund?</h3>
        <p>Apple processes every payment, so refunds go through Apple. Sign in at <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer" className={legalExt}>reportaproblem.apple.com</a>, choose &ldquo;I&rsquo;d like to&rdquo;, then &ldquo;Request a refund&rdquo;. We can&rsquo;t issue refunds ourselves.</p>
        <h3 id="can-i-restore-rolls-i-bought-before" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">Can I restore rolls I bought before?</h3>
        <p>Rolls are used up as you play, so there&rsquo;s nothing to restore. The ones you have left are part of your saved game.</p>
        <h3 id="where-is-my-game-saved" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">Where is my game saved?</h3>
        <p>On your iPhone, and in your own iCloud if it&rsquo;s on for Ball Around the World. We can&rsquo;t see it, so we can&rsquo;t restore a lost game for you.</p>
        <h3 id="how-do-i-move-to-a-new-iphone" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">How do I move to a new iPhone?</h3>
        <p>Use the same Apple Account on both, with iCloud on for Ball Around the World. Open the game on your old iPhone while it&rsquo;s online, play a roll, then leave the game so it saves. Install it on the new one and open it before you start playing. Your game can take a few minutes to arrive. This depends on iCloud, so keep the game on your old iPhone until you see your progress on the new one. If you&rsquo;ve already played for a while on the new iPhone, it keeps that game instead.</p>
        <h3 id="my-game-didn-t-come-across" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">My game didn&rsquo;t come across</h3>
        <p>Check that both iPhones use the same Apple Account, and that iCloud is on for Ball Around the World in Settings › [your name] › iCloud. Check that both are online. Then open the game on the old iPhone again, wait a minute, and reopen it on the new one.</p>
        <h3 id="it-says-to-update-the-game" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">It says to update the game</h3>
        <p>Your saved game is from a newer version than the one on this iPhone. Update Ball Around the World in the App Store and it carries on. Nothing is lost while you wait.</p>
        <h3 id="how-do-i-start-over" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">How do I start over?</h3>
        <p>Open MAP, tap the three lines at the top left, tap START OVER, then tap TAP AGAIN TO ERASE. This erases your progress on this iPhone and its iCloud copy, with any rolls you have left, bought ones too. You can&rsquo;t undo it.</p>
        <h3 id="how-do-i-turn-off-the-music-or-sound" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">How do I turn off the music or sound?</h3>
        <p>Open MAP and tap the three lines at the top left. SOUND and MUSIC each have a switch.</p>
        <h3 id="how-do-i-turn-the-play-counts-on-or-off" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">How do I turn the play counts on or off?</h3>
        <p>Open MAP and tap the three lines at the top left, then the switch beside SHARE ANONYMOUS PLAY COUNTS. They&rsquo;re off unless you said yes. They show us how far players get, not who they are.</p>
        <h3 id="can-i-have-less-movement-on-screen" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">Can I have less movement on screen?</h3>
        <p>Yes. Turn on Reduce Motion in Settings › Accessibility › Motion. The game follows it.</p>
        <h3 id="does-it-work-with-voiceover" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">Does it work with VoiceOver?</h3>
        <p>Yes. The buttons have names, and the game says what each roll brought. On the MAP, swipe up or down to move from court to court. If you find something it doesn&rsquo;t read, please tell us.</p>
        <h3 id="can-i-make-the-text-bigger" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">Can I make the text bigger?</h3>
        <p>A little. The game follows Text Size in Settings › Display &amp; Brightness, as far as each label has room.</p>
        <h3 id="does-it-work-offline" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">Does it work offline?</h3>
        <p>Yes. Only buying rolls, the iCloud copy and the anonymous play counts need a connection.</p>
        <h3 id="what-do-i-need" className="pt-2 font-bold text-[var(--ink)] scroll-mt-24">What do I need?</h3>
        <p>An iPhone with iOS 27 or later. The game is in English.</p>
        <h2 id="troubleshooting" className={legalH2}>Troubleshooting</h2>
        <ol className="list-decimal pl-5 space-y-2">
          <li><strong>Update.</strong> Install the latest version from the App Store and the latest iOS (Settings › General › Software Update).</li>
          <li><strong>Restart the game.</strong> Swipe up from the bottom of the screen and pause. Swipe the game away, then open it again.</li>
          <li><strong>Restart your iPhone.</strong></li>
          <li><strong>Email us before you delete the game.</strong> Deleting it removes what&rsquo;s saved on this iPhone. If iCloud was off, that progress is gone.</li>
        </ol>
        <h2 id="more" className={legalH2}>More</h2>
        <ul className={legalUl}>
          <li><Link href="/ballaroundtheworld/privacy" className={legalExt}>Privacy Policy</Link></li>
          <li><Link href="/ballaroundtheworld/terms" className={legalExt}>Terms of Use</Link></li>
          <li><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer" className={legalExt}>Apple Standard EULA</a></li>
          <li><Link href="/ballaroundtheworld" className={legalExt}>Ball Around the World home</Link></li>
        </ul>
      </div>
    </article>
  );
}
