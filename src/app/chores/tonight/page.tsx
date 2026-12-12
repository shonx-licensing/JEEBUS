// Tonight's jobs — the chore rotation, tucked away under Account in v2.
// Moved here from the old Tonight page; household-scoped via the cookie member
// (todays_assignments is keyed on the member, who belongs to one household).

import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentMember } from "@/lib/hyetas/whoami";
import { markDone } from "@/app/actions/done";
import { formatLocalTime } from "@/lib/utils/time";
import { Header } from "@/components/brand/Header";
import { Avatar } from "@/components/brand/Avatar";
import { memberStyle } from "@/lib/brand/memberStyle";

export const dynamic = "force-dynamic";

type TodayRow = {
  assignment_id: string;
  due_at: string;
  status: "pending" | "done" | "skipped" | "overdue";
  chore_name: string;
  chore_instructions_md: string | null;
  member_name: string;
  is_for_me: boolean;
};

export default async function TonightsJobs({
  searchParams,
}: {
  searchParams: Promise<{ done?: string; error?: string }>;
}) {
  const { done, error } = await searchParams;
  const me = await getCurrentMember();
  if (!me) redirect("/");

  const supabase = await createClient();
  await supabase.rpc("generate_assignments_for_today");
  const { data: rows } = await supabase.rpc("todays_assignments", {
    p_member_id: me!.id,
  });
  const today = (rows as TodayRow[] | null) ?? [];

  const myPending = today.filter((r) => r.is_for_me && r.status === "pending");
  const myDone = today.filter((r) => r.is_for_me && r.status === "done");
  const others = today.filter((r) => !r.is_for_me && r.status !== "skipped");

  return (
    <main className="mx-auto max-w-md px-5 pt-8 pb-10">
      <Header title="Tonight's jobs" subtitle="Chores" />

      {done ? (
        <p className="mt-5 rounded-2xl border border-emerald-700/40 bg-emerald-900/40 px-4 py-3 text-sm text-emerald-200">
          Done and logged.
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="mt-5 rounded-2xl border border-rose-700/40 bg-rose-900/40 px-4 py-3 text-sm text-rose-200">
          {error}
        </p>
      ) : null}

      <section className="mt-6 space-y-3">
        <h2 className="text-[13px] font-semibold text-muted">For you</h2>
        {myPending.length === 0 && myDone.length === 0 ? (
          <div className="v2-card p-5 text-sm text-muted">Nothing on your plate tonight.</div>
        ) : null}

        {myPending.map((row) => (
          <article key={row.assignment_id} className="v2-card overflow-hidden">
            <div className="flex items-start gap-3 px-5 pt-5">
              <span
                aria-hidden
                className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: memberStyle(row.member_name).accent }}
              />
              <div>
                <p className="font-display text-2xl font-semibold text-ink">{row.chore_name}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {row.member_name} · {formatLocalTime(row.due_at)}
                </p>
              </div>
            </div>
            <div className="space-y-3 px-5 pt-3 pb-5">
              {row.chore_instructions_md ? (
                <details>
                  <summary className="cursor-pointer text-sm font-semibold text-saffron">How to</summary>
                  <pre className="mt-2 whitespace-pre-wrap font-body text-sm text-slate-300">
                    {row.chore_instructions_md}
                  </pre>
                </details>
              ) : null}
              <form action={markDone}>
                <input type="hidden" name="assignment_id" value={row.assignment_id} />
                <button
                  type="submit"
                  className="min-h-12 w-full rounded-xl bg-saffron px-4 text-[15px] font-bold text-on-saffron transition hover:brightness-105"
                >
                  Mark done
                </button>
              </form>
            </div>
          </article>
        ))}

        {myDone.map((row) => (
          <div key={row.assignment_id} className="v2-card flex items-center gap-3 px-5 py-4 opacity-70">
            <span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500 text-sm font-bold text-slate-950">
              ✓
            </span>
            <p className="flex-1 text-[15px] text-slate-300 line-through">{row.chore_name}</p>
          </div>
        ))}
      </section>

      {others.length > 0 ? (
        <section className="mt-8 space-y-2">
          <h2 className="text-[13px] font-semibold text-muted">Everyone else</h2>
          <div className="v2-card divide-y divide-line">
            {others.map((row) => (
              <div key={row.assignment_id} className={`flex items-center gap-3 px-4 py-3 ${row.status === "done" ? "opacity-60" : ""}`}>
                <Avatar name={row.member_name} size={34} />
                <div className="flex-1">
                  <p className={`text-[15px] text-ink ${row.status === "done" ? "line-through" : ""}`}>{row.chore_name}</p>
                  <p className="text-xs text-muted">
                    {row.member_name} · {row.status === "done" ? "done" : formatLocalTime(row.due_at)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <Link href="/chores" className="mt-8 block text-center text-sm font-semibold text-saffron">
        Manage the chore rotation
      </Link>
    </main>
  );
}
