// Public welcome page — what a stranger sees at the root URL on a device
// that isn't linked to any household yet. No family data, no member names.

import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";

const FEATURES = [
  {
    emoji: "🗓️",
    title: "The week, planned in a minute",
    blurb:
      "Tell Matilda who's home and what you're after. She builds the week's dinners around your family's favourites and your budget.",
  },
  {
    emoji: "📖",
    title: "A recipe book everyone adds to",
    blurb:
      "Your own dishes plus the best from other families. Make any of them your way, rate them, keep the keepers.",
  },
  {
    emoji: "🛒",
    title: "The list writes itself",
    blurb:
      "Plan the week and the shopping list follows, sorted by aisle, with Coles and Woolies prices side by side.",
  },
  {
    emoji: "🌙",
    title: "Nobody asks what's for dinner",
    blurb:
      "Tonight's dinner is on every phone, with a dinner call at the time you choose, and an early one before a night shift.",
  },
];

export function Welcome() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-6 pt-14 pb-12">
      <div>
        <Wordmark size="lg" />
        <h1 className="mt-6 font-display text-[44px] font-semibold leading-[1.02] text-ink">
          What&apos;s for dinner, sorted.
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-muted">
          Meal plans, a family recipe book and the shopping list, all in one
          calm place, so one person doesn&apos;t have to carry it in their head.
        </p>
      </div>

      <section className="mt-8 space-y-3">
        {FEATURES.map((f) => (
          <div key={f.title} className="v2-card flex items-start gap-3.5 px-4 py-4">
            <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-xl">
              {f.emoji}
            </span>
            <div>
              <p className="text-[15px] font-semibold text-ink">{f.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{f.blurb}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-8 space-y-3">
        <Link
          href="/onboarding/start"
          className="flex min-h-14 flex-col items-center justify-center rounded-2xl bg-saffron px-5 py-3 text-center text-on-saffron transition hover:brightness-105"
        >
          <span className="text-[17px] font-bold">Start your household</span>
          <span className="text-[13px] opacity-80">Two minutes of setup, then invite the others.</span>
        </Link>
        <Link
          href="/onboarding/join"
          className="flex min-h-14 flex-col items-center justify-center rounded-2xl border border-line bg-surface px-5 py-3 text-center transition hover:border-saffron/50"
        >
          <span className="text-[15px] font-semibold text-ink">Join with an invite</span>
          <span className="text-[13px] text-muted">Got a link or a 6-letter code? In you come.</span>
        </Link>
        <Link href="/signin" className="block py-2 text-center text-sm font-semibold text-saffron">
          Been here before? Sign back in
        </Link>
      </section>

      <p className="mt-6 text-center text-xs text-muted">
        It&apos;s your family&apos;s data.{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
          Here&apos;s exactly how we look after it
        </Link>
        .
      </p>
    </main>
  );
}
