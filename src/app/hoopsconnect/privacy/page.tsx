import type { Metadata } from "next";
import Link from "next/link";
import { LegalHeader, SupportEmail, legalH2, legalExt } from "../../components/legal";

export const metadata: Metadata = {
  title: "Hoops Slate — Privacy Policy",
  description: "How Hoops Slate handles your data.",
  alternates: { canonical: "/hoopsconnect/privacy" },
};

export default function HoopsPrivacyPage() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <LegalHeader title="Privacy Policy" effectiveDate="December 14, 2026" appName="Hoops Slate" />
      <div className="mt-8 space-y-5 text-[var(--ink)]/80 leading-relaxed border-t border-[var(--border)] pt-8">
        <h2 className={legalH2}>Your game data</h2>
        <p>
          You can play without a separate game account. Results, settings and in-progress puzzles
          are saved locally. The game has no advertising networks, third-party analytics or tracking.
          The optional features below are available from version 1.1.
        </p>

        <h2 className={legalH2}>iCloud and Game Center</h2>
        <p>
          If you enable career sync, Apple stores completed game history in your iCloud account
          so your devices can merge results and update streaks and cards. In-progress puzzles and
          friend scores stay local. Turning off sync or resetting local progress leaves the iCloud
          copy in place. Turning sync back on may restore previous results.
        </p>
        <p>
          When you choose to sync with Game Center in Settings, the app sends your career XP and
          supported achievements to Apple. Other players may see your Game Center profile and
          leaderboard score. Your private friend scores are excluded.
        </p>

        <h2 className={legalH2}>Sharing and leagues</h2>
        <p>
          A challenge link includes your nickname, dates, scores and any selected league’s name
          and identifier. Anyone with a current league link can join. Choose a nickname that
          does not identify you. Recipients can save or forward your results. Clearing local
          scores does not delete copies you shared. We do not host league standings.
        </p>

        <h2 className={legalH2}>Widgets</h2>
        <p>
          The app shares daily totals and your streak with its widget on the same device.
          Anyone who can see the widget may see those numbers.
        </p>

        <h2 className={legalH2}>Notifications</h2>
        <p>
          If you enable daily reminders or streak warnings, iOS schedules them on your device.
          We do not receive your notification settings or activity.
        </p>

        <h2 className={legalH2}>Purchases</h2>
        <p>
          Optional purchases and subscriptions are processed by Apple through your Apple Account.
          We never see or store your payment details. Apple may provide aggregate, anonymous sales
          reports that contain no personal information.
        </p>

        <h2 className={legalH2}>Apple App Store &amp; diagnostics</h2>
        <p>
          Apple processes the app download under its own privacy policy. If you choose to share
          diagnostics with developers in iOS Settings, Apple may send us anonymized crash reports.
          For details, see <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer" className={legalExt}>Apple&rsquo;s privacy policy</a>.
        </p>

        <h2 className={legalH2}>Children</h2>
        <p>Hoops Slate is rated 4+ and does not knowingly collect information from anyone, including children.</p>

        <h2 className={legalH2}>Changes</h2>
        <p>If the app&rsquo;s behavior changes, we&rsquo;ll update this policy and the effective date above.</p>

        <h2 className={legalH2}>Contact</h2>
        <p>
          Questions about privacy? Email <SupportEmail /> or visit the{" "}
          <Link href="/hoopsconnect/support" className={legalExt}>Hoops Slate support page</Link>.
        </p>
      </div>
    </article>
  );
}
