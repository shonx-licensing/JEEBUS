import Link from "next/link";

type Props = {
  /** Big serif page title. Without one, the subtitle is promoted to the title. */
  title?: string;
  subtitle?: string;
  /** Replaces the default account button on the right. */
  rightSlot?: React.ReactNode;
};

/** v2 page header: small kicker line, serif title, account button. */
export function Header({ title, subtitle, rightSlot }: Props) {
  const heading = title ?? subtitle ?? "";
  const kicker = title ? subtitle : null;
  return (
    <header className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        {kicker ? (
          <p className="text-[13px] font-semibold text-muted">{kicker}</p>
        ) : null}
        <h1
          className={`font-display font-semibold leading-[1.05] text-ink ${
            title ? "mt-0.5 text-[34px]" : "text-[26px]"
          }`}
        >
          {heading}
        </h1>
      </div>
      {rightSlot ?? <AccountButton />}
    </header>
  );
}

export function AccountButton() {
  return (
    <Link
      href="/account"
      aria-label="You, family and settings"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:text-saffron"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" strokeLinecap="round" />
      </svg>
    </Link>
  );
}
