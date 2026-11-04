import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { smartAppBanner } from "@/lib/apps";
import { SUPPORT_EMAIL } from "@/lib/studio";

// This URL becomes the Support URL in App Store Connect for LockIN.

export const metadata: Metadata = {
  title: "LockIN — Support",
  description: "Get help with LockIN, report a problem, or contact support.",
  alternates: { canonical: "/lockin/support" },
  ...smartAppBanner("lockin"),
};

const mail = (subject: string) => `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`;

export default function LockInSupportPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-28 pb-20">
      <div className="flex items-center gap-4">
        <Image src="/assets/apps/lockin/icon.png" alt="LockIN icon" width={72} height={72} className="rounded-2xl shadow-md" />
        <div><p className="text-sm font-bold text-[#65A30D] uppercase tracking-wider">LockIN</p><h1 className="text-4xl font-extrabold tracking-tight">Support</h1></div>
      </div>
      <p className="mt-6 text-[var(--muted)] text-lg max-w-2xl">
        LockIN keeps your easy runs easy, with a coach in your ear, on iPhone and Apple Watch.
        Questions about coaches, zones, Premium, or your data? We read every message.
      </p>

      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        <a href={mail("LockIN support")} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--ink)] transition-colors">
          <h2 className="font-bold text-lg">Contact support</h2><p className="text-sm text-[var(--muted)] mt-1">Include your iPhone and Apple Watch models plus OS versions if you can.</p>
        </a>
        <a href={mail("LockIN bug report")} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--ink)] transition-colors">
          <h2 className="font-bold text-lg">Report a problem</h2><p className="text-sm text-[var(--muted)] mt-1">Tell us what happened — before a run, mid-run, or reviewing one after.</p>
        </a>
      </div>

      <section className="mt-14 space-y-5 text-[var(--ink)]/80 leading-relaxed">
        <h2 className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">Quick answers</h2>
        <div><h3 className="font-bold text-[var(--ink)]">What do I need to use LockIN?</h3><p className="mt-1">An iPhone with iOS 26 or later. For live heart rate, you also need an Apple Watch with watchOS 26 or later. Apple Music is optional.</p></div>
        <div><h3 className="font-bold text-[var(--ink)]">Do I need an Apple Watch?</h3><p className="mt-1">For live heart-rate coaching, yes. LockIN uses your Apple Watch heart rate to show your training zone, on both your watch and your iPhone. Coaching cues play through your iPhone while your watch tracks the run.</p></div>
        <div><h3 className="font-bold text-[var(--ink)]">Which coaches are free?</h3><p className="mt-1">Elise is free for everyone: calm, steady coaching from your first run. Premium adds six more coaches &mdash; Nova, Mark, Finn, Theo, June and Dez &mdash; each with a different personality and way of talking you through a run.</p></div>
        <div><h3 className="font-bold text-[var(--ink)]">How do I choose a coach?</h3><p className="mt-1">You pick a coach for each plan. Before you choose, you can hear each coach introduce themselves.</p></div>
        <div><h3 className="font-bold text-[var(--ink)]">What does LockIN Premium include?</h3><p className="mt-1">Six more coaches, and the Health report: zone minutes, running efficiency, heart-rate recovery, resting heart rate, HRV and VO₂max over time, with trends that only call a change when it&rsquo;s bigger than the day-to-day noise. Premium is available monthly, yearly, or as a one-time lifetime purchase.</p></div>
        <div><h3 className="font-bold text-[var(--ink)]">What&rsquo;s free?</h3><p className="mt-1">Elise, heart-rate coaching, every plan and workout, the field test, run history, Maps and music.</p></div>
        <div><h3 className="font-bold text-[var(--ink)]">How are my training zones set?</h3><p className="mt-1">Use the guided field test in LockIN to help set your training zones.</p></div>
        <div><h3 className="font-bold text-[var(--ink)]">Can I bring in runs from before I used LockIN?</h3><p className="mt-1">Yes. LockIN can bring in past runs from Apple Health.</p></div>
        <div><h3 className="font-bold text-[var(--ink)]">How do music mixes work?</h3><p className="mt-1">Build an Apple Music mix that fits the length of your run. When your coach has a cue, LockIN lowers your music, speaks, and brings it back up. Apple Music is optional.</p></div>
        <div><h3 className="font-bold text-[var(--ink)]">What health data does LockIN use?</h3><p className="mt-1">With your permission, LockIN uses your heart rate to coach you, saves your workouts and routes to Apple Health, and can bring in past runs from Apple Health. The <Link href="/apps/lockin/privacy" className="font-medium underline">privacy policy</Link> explains what LockIN uses and how it&rsquo;s handled.</p></div>
        <div><h3 className="font-bold text-[var(--ink)]">Is location required?</h3><p className="mt-1">No — GPS routes and pace are optional. Heart-rate coaching works fully without location access.</p></div>
        <div><h3 className="font-bold text-[var(--ink)]">How do I restore LockIN Premium?</h3><p className="mt-1">Open Premium from Settings, then tap <strong>Restore Purchases</strong>. Use the same Apple Account that made the purchase.</p></div>
      </section>

      <div className="mt-12 flex flex-wrap gap-5 text-sm">
        <Link href="/lockin" className="font-medium underline">About LockIN</Link>
        <Link href="/apps/lockin/privacy" className="font-medium underline">Privacy Policy</Link>
        <Link href="/apps/lockin/terms" className="font-medium underline">Terms of Use</Link>
      </div>
    </div>
  );
}
