import type { Metadata } from "next";
import Link from "next/link";
import { LegalHeader, SupportEmail, legalExt, legalH2, legalUl } from "../../components/legal";

// Mirrors release/website-content/terms.md in the Kartraption repo. Update both together.
// Leave the price out until launch: the App Store shows it before anyone buys.
const EFFECTIVE_DATE = "December 29, 2026";

export const metadata: Metadata = {
  title: "Kartraption — Terms of Use",
  description:
    "Terms of use for Kartraption, a kart racing game for nearby iPhones.",
  alternates: { canonical: "/kartraption/terms" },
};

export default function KartraptionTermsPage() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <LegalHeader title="Terms of Use" effectiveDate={EFFECTIVE_DATE} appName="Kartraption" />

      <div className="mt-8 space-y-5 text-[var(--ink)]/80 leading-relaxed border-t border-[var(--border)] pt-8">
        <h2 id="agreement" className={legalH2}>Agreement</h2>
        <p>
          These terms cover your use of Kartraption. By downloading or using the app, you agree to
          them. If you don&rsquo;t agree, please don&rsquo;t use the app. If anything is unclear, ask
          us at <SupportEmail />.
        </p>
        <h2 id="what-kartraption-is" className={legalH2}>What Kartraption is</h2>
        <p>
          Kartraption is a kart racing game for two to four people on nearby iPhones, or for one person
          against computer karts. It is a game for fun. It has no prizes, gambling or in-game money.
        </p>
        <h2 id="license" className={legalH2}>License</h2>
        <p>
          We grant you a personal, non-exclusive, non-transferable license to use Kartraption on Apple
          devices you own or control, as the App Store terms permit. Your use is also governed by
          Apple&rsquo;s standard{" "}
          <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer" className={legalExt}>Licensed
          Application End User License Agreement</a>. These terms add to it and don&rsquo;t replace
          it.
        </p>
        <h2 id="in-app-purchases" className={legalH2}>In-app purchases</h2>
        <p>
          The download includes the first four story races, Quick Race in every world, joining any
          race, and hosting two races. There are two optional purchases. Each is paid once. Neither is
          a subscription, and neither renews. The App Store shows the price before you confirm.
        </p>
        <ul className={legalUl}>
          <li>
            <strong>Party Pass:</strong> unlimited hosting.
          </li>
          <li>
            <strong>Full Game:</strong> unlimited hosting and story races 5 to 48.
          </li>
        </ul>
        <p>
          The Party Pass isn&rsquo;t taken off the price of the Full Game. These also apply:
        </p>
        <ul className={legalUl}>
          <li>
            Apple takes the payment through your Apple Account.
          </li>
          <li>
            Purchases belong to your Apple Account. Both can also be shared through
            Apple&rsquo;s Family Sharing. On a new iPhone, tap the gear on the home screen, then FULL
            GAME, then RESTORE.
          </li>
          <li>
            People who join your race don&rsquo;t need to buy anything.
          </li>
          <li>
            Apple handles refunds. Ask for one at{" "}
            <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer" className={legalExt}>reportaproblem.apple.com</a>.
            After a refund, what that purchase opened locks again.
          </li>
        </ul>
        <h2 id="your-player-name-and-kart" className={legalH2}>Your player name and kart</h2>
        <p>
          The name you type and the way you decorate your kart are yours. The people in your race can
          see them. Keep the name kind, and don&rsquo;t use someone else&rsquo;s personal details.
        </p>
        <h2 id="racing-with-friends" className={legalH2}>Racing with friends</h2>
        <p>
          Racing together depends on the phones&rsquo; Wi-Fi and on how close they are. We can&rsquo;t
          promise that every pair of phones will connect every time. Everyone needs the same version
          of the game.
        </p>
        <p>
          Please don&rsquo;t play while you&rsquo;re driving, walking or anywhere you need to pay
          attention.
        </p>
        <h2 id="acceptable-use" className={legalH2}>Acceptable use</h2>
        <p>
          Don&rsquo;t reverse-engineer the app except where the law allows it. Don&rsquo;t resell or
          redistribute the app or its content, and don&rsquo;t use it to break the law or to harm
          someone else.
        </p>
        <h2 id="our-content" className={legalH2}>Our content</h2>
        <p>
          The game, its characters, art, music, sound and story belong to Frozen Grape or its
          licensors. Some art, voices and music were made with AI tools.
        </p>
        <h2 id="privacy" className={legalH2}>Privacy</h2>
        <p>
          The <Link href="/kartraption/privacy" className={legalExt}>Privacy Policy</Link> explains
          what stays on your iPhone and what goes to the other phones in your race.
        </p>
        <h2 id="as-is" className={legalH2}>As is</h2>
        <p>
          Kartraption is provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without
          warranties of any kind, to the extent the law allows. We don&rsquo;t promise that it will be
          free of errors or always work.
        </p>
        <h2 id="limit-of-liability" className={legalH2}>Limit of liability</h2>
        <p>
          To the extent the law allows, Frozen Grape isn&rsquo;t liable for indirect, incidental,
          special or consequential damages from your use of Kartraption. Nothing in these terms limits
          rights that the law says can&rsquo;t be limited.
        </p>
        <h2 id="changes" className={legalH2}>Changes</h2>
        <p>
          We may update these terms when the app or the law changes. The date at the top shows the
          latest version. If you keep using Kartraption after a change, you accept the new terms.
        </p>
        <h2 id="governing-law" className={legalH2}>Governing law</h2>
        <p>
          The laws of Texas, United States, govern these terms, except where the law where you live
          gives you rights that can&rsquo;t be waived.
        </p>
        <h2 id="contact" className={legalH2}>Contact</h2>
        <p>
          Email <SupportEmail />.
        </p>
      </div>
    </article>
  );
}
