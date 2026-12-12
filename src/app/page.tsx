// HYETAS v2 Tonight — tonight's dinner, who's on shift, what's still to buy.
// Multi-family safe: derives household from the cookie member, falls back
// to onboarding when no households exist yet.

import Link from "next/link";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { enterAs } from "@/app/actions/whoami";
import { planningWeekMonday } from "@/lib/utils/rules";
import { Mascot } from "@/components/brand/Mascot";
import { Wordmark } from "@/components/brand/Wordmark";
import { Avatar } from "@/components/brand/Avatar";
import { Header } from "@/components/brand/Header";
import { Welcome } from "@/components/landing/Welcome";
import { resolveFeatures } from "@/lib/hyetas/features";
import { recipeStyle } from "@/lib/brand/recipeStyle";
import { resolvePlanPrefs, fmtClock } from "@/lib/hyetas/planPrefs";

export const dynamic = "force-dynamic";

type Member = {
  id: string;
  name: string;
  role: string;
  household_id: string;
  avatar_emoji: string | null;
};

type TodayRow = {
  assignment_id: string;
  due_at: string;
  status: "pending" | "done" | "skipped" | "overdue";
  chore_id: string;
  chore_name: string;
  chore_instructions_md: string | null;
  chore_hero_photo_url: string | null;
  member_id: string;
  member_name: string;
  is_for_me: boolean;
};

type PickerMember = Member & { pin_hash: string | null };

const ROLE_ORDER: Record<string, number> = {
  parent: 0,
  partner: 1,
  teen: 2,
  kid: 3,
  other: 4,
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{
    done?: string;
    error?: string;
    claim_sent?: string;
    claim_approved?: string;
    claim_declined?: string;
    claim_resubmitted?: string;
    welcome?: string;
    pin_for?: string;
  }>;
}) {
  const {
    done,
    error,
    claim_sent,
    claim_approved,
    claim_declined,
    claim_resubmitted,
    welcome,
    pin_for,
  } = await searchParams;
  const supabase = await createClient();
  const cookieStore = await cookies();
  const memberId = cookieStore.get("hyetas_member_id")?.value ?? null;
  const deviceHouseholdId =
    cookieStore.get("hyetas_household_id")?.value ?? null;

  // Who is signed in on this device (if anyone)?
  let me: Member | null = null;
  if (memberId) {
    const { data: meRow } = await supabase
      .from("members")
      .select("id, name, role, household_id, avatar_emoji")
      .eq("id", memberId)
      .maybeSingle();
    me = (meRow as Member | null) ?? null;
  }

  // Which household may this device show? The signed-in member's, else the
  // device-link cookie's. NEVER "all households" — a stranger's device has
  // neither cookie and gets the public welcome page instead of family data.
  const pickerHouseholdId = me?.household_id ?? deviceHouseholdId;

  /* ---------- Unknown device: public welcome, zero family data ---------- */
  if (!me && !pickerHouseholdId) {
    return <Welcome />;
  }

  /* ---------- Picker (device is linked, nobody signed in) ---------- */
  if (!me) {
    const { data: hh } = await supabase
      .from("households")
      .select("id, name, emoji")
      .eq("id", pickerHouseholdId!)
      .maybeSingle();
    const household =
      (hh as { id: string; name: string; emoji: string | null } | null) ??
      null;
    if (!household) return <Welcome />; // stale device link

    const { data: members } = await supabase
      .from("members")
      .select("id, name, role, household_id, avatar_emoji, pin_hash")
      .eq("household_id", household.id);

    const family: PickerMember[] = ((members as PickerMember[] | null) ?? [])
      .slice()
      .sort(
        (a, b) =>
          (ROLE_ORDER[a.role] ?? 9) - (ROLE_ORDER[b.role] ?? 9) ||
          a.name.localeCompare(b.name),
      );

    return (
      <main className="mx-auto flex min-h-dvh max-w-md flex-col px-6 pt-10 pb-12">
        <div className="flex flex-col items-center text-center">
          <Mascot size={120} />
          <Wordmark size="xl" className="mt-2" />
          <p className="mt-1 text-base text-slate-300">
            {household.emoji ?? "🏡"} {household.name}
          </p>
          <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-slate-500">
            Who&apos;s on this device?
          </p>
        </div>

        {error ? (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-rose-700/40 bg-rose-900/30 px-4 py-3 text-center text-sm text-rose-300"
          >
            {error}
          </p>
        ) : null}

        <section className="mt-6 grid grid-cols-2 gap-3">
          {family.map((m) =>
            m.pin_hash ? (
              <details
                key={m.id}
                open={pin_for === m.id}
                className="rounded-3xl border border-white/10 bg-white/[0.04]"
              >
                <summary className="flex cursor-pointer list-none flex-col items-center gap-3 px-4 py-6 transition hover:bg-white/[0.04] [&::-webkit-details-marker]:hidden">
                  <Avatar name={m.name} emoji={m.avatar_emoji} size={72} />
                  <span className="font-display text-2xl font-bold text-slate-100">
                    {m.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                    🔒 {m.role}
                  </span>
                </summary>
                <form action={enterAs} className="flex items-center gap-2 px-4 pb-4">
                  <input type="hidden" name="member_id" value={m.id} />
                  <input
                    name="pin"
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="PIN"
                    autoComplete="off"
                    className="w-full min-w-0 rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-center text-lg tracking-[0.3em] text-slate-100 focus:border-amber-300 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-amber-300 px-3 py-2 text-xs font-bold uppercase text-slate-950"
                  >
                    Go
                  </button>
                </form>
              </details>
            ) : (
              <form key={m.id} action={enterAs}>
                <input type="hidden" name="member_id" value={m.id} />
                <button
                  type="submit"
                  className="flex w-full flex-col items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.04] px-4 py-6 transition hover:bg-white/[0.08]"
                >
                  <Avatar name={m.name} emoji={m.avatar_emoji} size={72} />
                  <span className="text-2xl font-display font-bold text-slate-100">
                    {m.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                    {m.role}
                  </span>
                </button>
              </form>
            ),
          )}
        </section>

        <div className="mt-8 space-y-2 text-center">
          <Link
            href="/signin"
            className="block text-[11px] uppercase tracking-wider text-slate-500 hover:text-slate-300"
          >
            Grown-up on a new device? Sign in with email →
          </Link>
          <Link
            href="/onboarding"
            className="block text-[11px] uppercase tracking-wider text-amber-300/80 hover:text-amber-300"
          >
            Not your family? Start fresh or join with a code →
          </Link>
        </div>

        <p className="mt-auto pt-12 text-center text-[10px] uppercase tracking-wider text-slate-600">
          the system asks. you don&apos;t have to.
        </p>
      </main>
    );
  }

  /* -------------- Tonight view for the picked member -------------- */
  // Which features has this household switched on? (null = everything)
  const { data: hhFeatRow } = await supabase
    .from("households")
    .select("features, plan_prefs")
    .eq("id", me.household_id)
    .maybeSingle();
  const features = resolveFeatures(hhFeatRow?.features ?? null);
  const planPrefs = resolvePlanPrefs(hhFeatRow?.plan_prefs ?? null);

  // Tonight's dinner, from the weekly plan. Answers "what's for dinner?"
  // without anyone asking Lisa.
  type DinnerRow = {
    eating_at_home: boolean;
    plan_meta: Record<string, unknown> | null;
    dinner: { id: string; name: string; cuisine: string | null; prep_time_min: number | null } | null;
  };
  let dinnerRow: DinnerRow | null = null;
  if (features.meals && features.plan) {
    const todayIso = new Date().toLocaleDateString("en-CA", {
      timeZone: "Australia/Melbourne",
    });
    const { data: dr } = await supabase
      .from("meal_plan_days")
      .select(
        "eating_at_home, plan_meta, dinner:recipes!dinner_recipe_id(id, name, cuisine, prep_time_min)",
      )
      .eq("household_id", me.household_id)
      .eq("day_date", todayIso)
      .maybeSingle();
    dinnerRow = (dr as unknown as DinnerRow | null) ?? null;
  }

  // The next few nights, for the "rest of the week" strip.
  type WeekRow = {
    day_date: string;
    eating_at_home: boolean;
    dinner: { name: string; cuisine: string | null } | null;
  };
  let restOfWeek: WeekRow[] = [];
  let stillToBuy: string[] = [];
  if (features.meals && features.plan) {
    const tomorrow = new Date(Date.now() + 24 * 3600 * 1000).toLocaleDateString("en-CA", {
      timeZone: "Australia/Melbourne",
    });
    const fourOut = new Date(Date.now() + 4 * 24 * 3600 * 1000).toLocaleDateString("en-CA", {
      timeZone: "Australia/Melbourne",
    });
    const { data: wk } = await supabase
      .from("meal_plan_days")
      .select("day_date, eating_at_home, dinner:recipes!dinner_recipe_id(name, cuisine)")
      .eq("household_id", me.household_id)
      .gte("day_date", tomorrow)
      .lte("day_date", fourOut)
      .order("day_date");
    restOfWeek = (wk as unknown as WeekRow[] | null) ?? [];
  }
  if (features.grocery && dinnerRow?.dinner) {
    const { data: g } = await supabase
      .from("grocery_items")
      .select("item")
      .eq("household_id", me.household_id)
      .eq("week_of", planningWeekMonday())
      .eq("got_it", false)
      .ilike("for_recipes", `%${dinnerRow.dinner.name.replace(/[%_]/g, "")}%`)
      .limit(6);
    stillToBuy = ((g as { item: string }[] | null) ?? []).map((r) => r.item);
  }

  // Chores live under Account in v2; Tonight just shows a quiet count.
  let myJobsTonight = 0;
  if (features.chores) {
    await supabase.rpc("generate_assignments_for_today");
    const { data: rows } = await supabase.rpc("todays_assignments", {
      p_member_id: me.id,
    });
    myJobsTonight = ((rows as { is_for_me: boolean; status: string }[] | null) ?? []).filter(
      (r) => r.is_for_me && r.status === "pending",
    ).length;
  }

  // Anyone on a shift starting today? This is how the house knows someone is
  // working tonight and dinner needs to be early.
  type ShiftToday = {
    shift_id: string;
    member_id: string;
    member_name: string;
    shift_type: string;
    starts_at: string;
    ends_at: string;
    is_last_in_block: boolean;
  };
  let todaysShifts: ShiftToday[] = [];
  let nextShift: { starts_at: string } | null = null;
  if (features.shifts) {
    const { data: shiftRows } = await supabase
      .from("v_todays_shifts")
      .select(
        "shift_id, member_id, member_name, shift_type, starts_at, ends_at, is_last_in_block",
      )
      .eq("household_id", me.household_id)
      .order("starts_at");
    todaysShifts = (shiftRows as ShiftToday[] | null) ?? [];

    const inFourteenDays = new Date();
    inFourteenDays.setDate(inFourteenDays.getDate() + 14);
    const { data: upcomingShifts } = await supabase
      .from("shifts")
      .select("starts_at")
      .eq("member_id", me.id)
      .gt("starts_at", new Date().toISOString())
      .lte("starts_at", inFourteenDays.toISOString())
      .order("starts_at")
      .limit(1);
    nextShift = upcomingShifts?.[0] ?? null;
  }
  const someoneOnShift = todaysShifts.length > 0;

  const todayLabel = new Date().toLocaleDateString("en-AU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Australia/Melbourne",
  });

  const out = dinnerRow ? !dinnerRow.eating_at_home : false;
  const dinner = dinnerRow?.dinner ?? null;
  const st = dinner ? recipeStyle(dinner.name, dinner.cuisine) : null;
  const dinnerCall = someoneOnShift ? "6:00 pm" : fmtClock(planPrefs.push_time);

  return (
    <main className="mx-auto max-w-md px-5 pt-8 pb-8">
      <Header title="Tonight" subtitle={todayLabel} />

      {welcome ? (
        <p className="mt-5 rounded-2xl border border-emerald-700/40 bg-emerald-900/40 px-4 py-3 text-sm text-emerald-200">
          You&apos;re in. Welcome, {me.name}.
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="mt-5 rounded-2xl border border-rose-700/40 bg-rose-900/40 px-4 py-3 text-sm text-rose-200">
          {error}
        </p>
      ) : null}

      {/* ---------- Tonight's dinner ---------- */}
      {features.meals && features.plan ? (
        dinnerRow && (dinner || out) ? (
          <article className="v2-card mt-6 overflow-hidden">
            <div
              className="relative flex h-36 items-center justify-center"
              style={{ background: out ? "#2b251f" : st?.gradient }}
            >
              <span aria-hidden className="select-none text-[76px] leading-none drop-shadow-[0_8px_14px_rgba(0,0,0,0.35)]">
                {out ? "🍔" : st?.emoji}
              </span>
              <span className="absolute left-3.5 top-3.5 rounded-full bg-saffron px-3 py-1.5 text-xs font-bold text-on-saffron">
                {out ? "No cooking tonight" : `Dinner call · ${dinnerCall}`}
              </span>
            </div>
            <div className="space-y-4 px-5 pt-4 pb-5">
              <div>
                <h2 className="font-display text-[28px] font-semibold leading-[1.08] text-ink">
                  {out ? "Eating out" : dinner!.name}
                </h2>
                <p className="mt-1.5 text-sm text-muted">
                  {out
                    ? "Enjoy the night off."
                    : [dinner!.cuisine, dinner!.prep_time_min ? `${dinner!.prep_time_min} min` : null]
                        .filter(Boolean)
                        .join(" · ")}
                  {(dinnerRow.plan_meta?.surprise as string | undefined) === "pending"
                    ? " · New pick, a grown-up can say yes or no"
                    : ""}
                </p>
              </div>
              {!out ? (
                <div className="flex gap-2.5">
                  <Link
                    href={`/recipes/${dinner!.id}`}
                    className="flex min-h-12 flex-1 items-center justify-center rounded-xl bg-saffron text-[15px] font-bold text-on-saffron transition hover:brightness-105"
                  >
                    Open recipe
                  </Link>
                  <Link
                    href="/plan"
                    className="flex min-h-12 items-center justify-center rounded-xl border border-line px-5 text-[15px] font-semibold text-ink transition hover:bg-surface-2"
                  >
                    Swap
                  </Link>
                </div>
              ) : null}
            </div>
          </article>
        ) : (
          <Link href="/plan" className="v2-card mt-6 block p-5">
            <p className="font-display text-2xl font-semibold text-ink">Nothing planned tonight</p>
            <p className="mt-1 text-sm text-muted">
              {planPrefs.setup_completed_at
                ? "Pick something from the week's plan."
                : "Set up the weekly plan and Matilda will fill the week."}
            </p>
            <span className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-saffron px-4 text-sm font-bold text-on-saffron">
              {planPrefs.setup_completed_at ? "Plan the week" : "Set up the plan"}
            </span>
          </Link>
        )
      ) : null}

      {/* ---------- Shift alerts: who's working tonight ---------- */}
      {todaysShifts.map((s) => {
        const isMine = s.member_id === me.id;
        const sleepEnd = s.is_last_in_block ? "2:30 PM" : "5:30 PM";
        const inner = (
          <div className="flex items-start gap-3.5 rounded-[18px] border border-rose-400/30 bg-rose-900/40 px-4 py-4">
            <span aria-hidden className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-400 text-lg">
              🌙
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold text-ink">
                {isMine ? "You're" : `${s.member_name} is`} on {s.shift_type} tonight
              </p>
              <p className="mt-0.5 text-sm text-rose-200">
                Early dinner around 6 PM, before the shift.
                {isMine ? ` Sleep tomorrow 9 AM – ${sleepEnd}.` : ""}
                {s.is_last_in_block ? " Last night of the block." : ""}
              </p>
            </div>
            {isMine ? <span aria-hidden className="text-muted">›</span> : null}
          </div>
        );
        return isMine ? (
          <Link key={s.shift_id} href="/shifts" aria-label="Your roster" className="mt-4 block">
            {inner}
          </Link>
        ) : (
          <div key={s.shift_id} className="mt-4">
            {inner}
          </div>
        );
      })}

      {/* ---------- Rest of the week ---------- */}
      {features.meals && features.plan && restOfWeek.length > 0 ? (
        <section className="mt-7">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-xl font-semibold text-ink">Rest of the week</h2>
            <Link href="/plan" className="text-sm font-semibold text-saffron">
              See plan
            </Link>
          </div>
          <ul className="mt-3 grid grid-cols-4 gap-2.5">
            {restOfWeek.slice(0, 4).map((d) => {
              const s2 = d.dinner ? recipeStyle(d.dinner.name, d.dinner.cuisine) : null;
              const day = new Date(d.day_date + "T12:00:00").toLocaleDateString("en-AU", { weekday: "short" });
              return (
                <li key={d.day_date} className="v2-card flex flex-col items-center gap-1.5 px-1.5 py-2.5 text-center">
                  <span
                    aria-hidden
                    className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
                    style={{ background: s2?.gradient ?? "#2b251f" }}
                  >
                    {!d.eating_at_home ? "🍔" : s2?.emoji ?? "·"}
                  </span>
                  <span className="text-xs font-bold text-ink">{day}</span>
                  <span className="line-clamp-2 text-[11px] leading-tight text-muted">
                    {!d.eating_at_home ? "Eating out" : d.dinner?.name ?? "Not planned"}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {/* ---------- Still to buy ---------- */}
      {stillToBuy.length > 0 ? (
        <Link
          href="/grocery"
          className="mt-6 flex items-center gap-3.5 rounded-[18px] bg-saffron px-4 py-4 text-on-saffron"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-on-saffron text-base font-extrabold text-saffron">
            {stillToBuy.length}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-bold">Still to buy for tonight</span>
            <span className="block truncate text-sm opacity-80">{stillToBuy.join(", ")}</span>
          </span>
          <span aria-hidden className="text-xl">›</span>
        </Link>
      ) : null}

      {/* ---------- Quiet links: chores + roster ---------- */}
      {(features.chores && myJobsTonight > 0) ||
      (features.shifts && !todaysShifts.some((s) => s.member_id === me.id) && nextShift) ? (
        <div className="mt-6 space-y-2">
          {features.chores && myJobsTonight > 0 ? (
            <Link href="/chores/tonight" className="v2-card flex items-center gap-3 px-4 py-3.5">
              <span className="flex-1 text-[15px] text-ink">
                {myJobsTonight} {myJobsTonight === 1 ? "job" : "jobs"} on you tonight
              </span>
              <span aria-hidden className="text-muted">›</span>
            </Link>
          ) : null}
          {features.shifts && !todaysShifts.some((s) => s.member_id === me.id) && nextShift ? (
            <Link href="/shifts" className="v2-card flex items-center gap-3 px-4 py-3.5">
              <span className="flex-1 text-[15px] text-ink">
                Your next shift ·{" "}
                {new Date(nextShift.starts_at).toLocaleDateString("en-AU", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                  timeZone: "Australia/Melbourne",
                })}
              </span>
              <span aria-hidden className="text-muted">›</span>
            </Link>
          ) : null}
        </div>
      ) : null}
    </main>
  );
}
