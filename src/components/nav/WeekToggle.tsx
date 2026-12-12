// The "This week / Next week" pill pair. Shared by Shop (/grocery) and Plan
// so both tabs switch weeks the same way.

import Link from "next/link";

export function fmtWeekDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

export function WeekToggle({
  thisMonday,
  nextMonday,
  thisHref,
  nextHref,
  active,
  className = "mt-5",
}: {
  thisMonday: string;
  nextMonday: string;
  thisHref: string;
  nextHref: string;
  active: "current" | "next" | null;
  className?: string;
}) {
  return (
    <div className={`${className} flex gap-2`}>
      <WeekPill
        label="This week"
        dateLabel={fmtWeekDate(thisMonday)}
        href={thisHref}
        active={active === "current"}
      />
      <WeekPill
        label="Next week"
        dateLabel={fmtWeekDate(nextMonday)}
        href={nextHref}
        active={active === "next"}
      />
    </div>
  );
}

function WeekPill({
  label,
  dateLabel,
  href,
  active,
}: {
  label: string;
  dateLabel: string;
  href: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex-1 rounded-2xl border px-3 py-2 text-center transition ${
        active
          ? "border-amber-400 bg-amber-500/20 text-amber-100"
          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20"
      }`}
    >
      <span className="block text-[11px] uppercase tracking-[0.14em]">
        {label}
      </span>
      <span className="block text-sm font-medium">{dateLabel}</span>
    </Link>
  );
}
