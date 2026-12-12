"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Features } from "@/lib/hyetas/features";

/**
 * v2 primary nav: four food-first tabs. Chores, shifts and the account
 * live behind the avatar on each screen (see /account).
 */
type Tab = {
  href: string;
  label: string;
  feature?: keyof Features;
  /** Other path prefixes that light this tab. */
  also?: string[];
  icon: React.ReactNode;
};

const TABS: Tab[] = [
  {
    href: "/",
    label: "Tonight",
    icon: <path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5Z" strokeLinejoin="round" />,
  },
  {
    href: "/plan",
    label: "Plan",
    feature: "meals",
    also: ["/meals"],
    icon: (
      <>
        <rect x="3.5" y="5" width="17" height="15" rx="3" />
        <path d="M3.5 10h17M8 3v4M16 3v4" strokeLinecap="round" />
      </>
    ),
  },
  {
    href: "/recipes",
    label: "Recipes",
    feature: "meals",
    also: ["/dish"],
    icon: (
      <>
        <path
          d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v17.5a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 20.5Z"
          strokeLinejoin="round"
        />
        <path d="M9 8h6M9 12h6" strokeLinecap="round" />
      </>
    ),
  },
  {
    href: "/grocery",
    label: "Shop",
    feature: "grocery",
    icon: (
      <>
        <path
          d="M3 4h2l2.4 11.5a2 2 0 0 0 2 1.5h7.6a2 2 0 0 0 2-1.5L21 7H6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9.5" cy="20" r="1.4" />
        <circle cx="17.5" cy="20" r="1.4" />
      </>
    ),
  },
];

export function BottomNav({ features }: { features: Features }) {
  const pathname = usePathname();

  // Focused flows and the public pages get no nav.
  if (
    pathname.startsWith("/onboarding") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/signin")
  )
    return null;

  const tabs = TABS.filter((t) => !t.feature || features[t.feature]);

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-[#1a1612]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
      aria-label="Primary"
    >
      <ul className="mx-auto flex max-w-md px-2 pt-2 pb-3">
        {tabs.map((t) => {
          const active =
            t.href === "/"
              ? pathname === "/"
              : pathname === t.href ||
                pathname.startsWith(t.href + "/") ||
                (t.also ?? []).some((p) => pathname.startsWith(p));
          return (
            <li key={t.href} className="flex flex-1">
              <Link
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[52px] flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition ${
                  active ? "text-saffron" : "text-muted hover:text-ink"
                }`}
              >
                <span
                  className={`flex h-8 w-14 items-center justify-center rounded-full transition ${
                    active ? "bg-saffron" : ""
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke={active ? "#1a140d" : "currentColor"}
                    strokeWidth={2}
                    aria-hidden
                  >
                    {t.icon}
                  </svg>
                </span>
                <span>{t.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
