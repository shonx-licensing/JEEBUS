import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "./themes";

/* Sample data — mirrors the shapes the real pages read. */
const WEEK = [
  { day: "Fri", date: "12", name: "Sheet pan chicken fajitas", emoji: "🌮", mins: 35, cook: "Andrew", tile: 0 },
  { day: "Sat", date: "13", name: "Homemade margherita pizza", emoji: "🍕", mins: 50, cook: "Lisa", tile: 1 },
  { day: "Sun", date: "14", name: "Slow roast lamb & veg", emoji: "🍖", mins: 180, cook: "Nonna", tile: 3 },
  { day: "Mon", date: "15", name: "Spaghetti bolognese", emoji: "🍝", mins: 40, cook: "Andrew", tile: 0 },
  { day: "Tue", date: "16", name: "Honey garlic chicken stir-fry", emoji: "🥢", mins: 25, cook: "Hannah", tile: 2 },
  { day: "Wed", date: "17", name: "Tomato soup & grilled cheese", emoji: "🥪", mins: 30, cook: "Lisa", tile: 4 },
];

const RECIPES = [
  { name: "Chicken fajitas", emoji: "🌮", mins: 35, rating: 4.8, level: "Easy", tile: 0, mine: true },
  { name: "Margherita pizza", emoji: "🍕", mins: 50, rating: 4.6, level: "Medium", tile: 1, mine: false },
  { name: "Honey garlic stir-fry", emoji: "🥢", mins: 25, rating: 4.7, level: "Easy", tile: 2, mine: true },
  { name: "Slow roast lamb", emoji: "🍖", mins: 180, rating: 4.9, level: "Chef", tile: 3, mine: false },
  { name: "Tomato soup", emoji: "🍅", mins: 30, rating: 4.4, level: "Easy", tile: 4, mine: false },
  { name: "Banana pancakes", emoji: "🥞", mins: 20, rating: 4.5, level: "Easy", tile: 5, mine: true },
];

const SHOP = [
  {
    aisle: "Fruit & veg",
    items: [
      { name: "Capsicum", qty: "3", done: true, for: "Fajitas" },
      { name: "Red onion", qty: "2", done: true, for: "Fajitas" },
      { name: "Basil", qty: "1 bunch", done: false, for: "Pizza" },
      { name: "Bananas", qty: "6", done: false, for: "Pancakes" },
    ],
  },
  {
    aisle: "Dairy",
    items: [
      { name: "Sour cream", qty: "300 g", done: false, for: "Fajitas" },
      { name: "Mozzarella", qty: "250 g", done: false, for: "Pizza" },
    ],
  },
  {
    aisle: "Every week",
    items: [
      { name: "Milk", qty: "3 L", done: false, for: "Standing" },
      { name: "Bread", qty: "1", done: false, for: "Standing" },
    ],
  },
];

const MEMBERS = [
  { name: "Lisa", home: true },
  { name: "Andrew", home: true },
  { name: "Hannah", home: true },
  { name: "Alex", home: false },
];

/* ---------- primitives ---------- */

function Display({ t, size, children, style }: { t: Theme; size: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        fontFamily: t.display,
        fontWeight: t.displayWeight,
        letterSpacing: t.displayTracking,
        fontSize: size,
        lineHeight: 1.05,
        textTransform: t.displayCase ?? "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function card(t: Theme, extra?: CSSProperties): CSSProperties {
  return {
    background: t.surface,
    border: t.cardBorder,
    borderRadius: t.radius,
    boxShadow: t.cardShadow,
    ...extra,
  };
}

function Tile({ t, i, emoji, size, radius }: { t: Theme; i: number; emoji: string; size: number; radius?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: radius ?? Math.round(t.radius * 0.7),
        background: t.tiles[i % t.tiles.length],
        border: t.id === "lunchbox" ? "2px solid #17142B" : undefined,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: Math.round(size * 0.5),
      }}
      aria-hidden
    >
      {emoji}
    </div>
  );
}

function Chip({ t, children, off, idle }: { t: Theme; children: ReactNode; off?: boolean; idle?: boolean }) {
  return (
    <span
      style={{
        background: off || idle ? t.surfaceAlt : t.chip,
        color: off ? t.muted : idle ? t.ink : t.chipInk,
        whiteSpace: "nowrap",
        textDecoration: off ? "line-through" : undefined,
        border: t.id === "lunchbox" ? "2px solid #17142B" : undefined,
        fontSize: 13,
        fontWeight: 600,
        padding: "6px 11px",
        borderRadius: 999,
      }}
    >
      {children}
    </span>
  );
}

function Btn({ t, children, kind = "primary", grow }: { t: Theme; children: ReactNode; kind?: "primary" | "ghost" | "accent"; grow?: boolean }) {
  const base: CSSProperties = {
    minHeight: 48,
    padding: "0 18px",
    borderRadius: Math.round(t.radius * 0.65),
    fontSize: 15,
    fontWeight: 700,
    flex: grow ? 1 : undefined,
    border: t.id === "lunchbox" ? "2px solid #17142B" : "0",
    boxShadow: t.id === "lunchbox" ? "3px 3px 0 #17142B" : undefined,
    fontFamily: "inherit",
  };
  if (kind === "primary") return <button type="button" style={{ ...base, background: t.primary, color: t.onPrimary }}>{children}</button>;
  if (kind === "accent") return <button type="button" style={{ ...base, background: t.accent, color: t.onAccent }}>{children}</button>;
  return (
    <button type="button" style={{ ...base, background: "transparent", color: t.ink, border: t.id === "lunchbox" ? base.border : `1px solid ${t.line}` }}>
      {children}
    </button>
  );
}

const ICONS: Record<string, ReactNode> = {
  Tonight: <path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5Z" strokeLinejoin="round" />,
  Plan: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" strokeLinecap="round" />
    </>
  ),
  Recipes: (
    <>
      <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v17.5a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 20.5Z" strokeLinejoin="round" />
      <path d="M9 8h6M9 12h6" strokeLinecap="round" />
    </>
  ),
  Shop: (
    <>
      <path d="M3 4h2l2.4 11.5a2 2 0 0 0 2 1.5h7.6a2 2 0 0 0 2-1.5L21 7H6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9.5" cy="20" r="1.4" />
      <circle cx="17.5" cy="20" r="1.4" />
    </>
  ),
};

function Nav({ t, active }: { t: Theme; active: string }) {
  return (
    <nav
      aria-label="Primary"
      style={{
        display: "flex",
        padding: "8px 10px 26px",
        background: t.navBg,
        borderTop: t.id === "lunchbox" ? "2px solid #17142B" : `1px solid ${t.line}`,
      }}
    >
      {Object.keys(ICONS).map((k) => {
        const on = k === active;
        const col = on ? t.navActiveInk : t.navInk;
        return (
          <a
            key={k}
            href={`#${k}`}
            aria-current={on ? "page" : undefined}
            style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, color: on && t.id !== "supper" ? t.navActiveInk : t.navInk, fontSize: 11, fontWeight: 700, textDecoration: "none" }}
          >
            <span
              style={{
                width: 58,
                height: 32,
                borderRadius: 16,
                background: on ? t.navActiveBg : "transparent",
                border: on && t.id === "lunchbox" ? "2px solid #17142B" : undefined,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke={col} strokeWidth={2} aria-hidden>
                {ICONS[k]}
              </svg>
            </span>
            {k}
          </a>
        );
      })}
    </nav>
  );
}

function Shell({ t, active, children }: { t: Theme; active: string; children: ReactNode }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: t.bg,
        color: t.ink,
        fontFamily: "var(--font-body), system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ flex: 1, overflow: "hidden", padding: "22px 20px 0", display: "flex", flexDirection: "column", gap: 20 }}>{children}</div>
      <Nav t={t} active={active} />
    </div>
  );
}

function TopBar({ t, kicker, title, right }: { t: Theme; kicker: string; title: string; right?: ReactNode }) {
  return (
    <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: t.muted }}>{kicker}</div>
        <Display t={t} size={32} style={{ marginTop: 2 }}>
          {title}
        </Display>
      </div>
      {right ?? (
        <div
          aria-label="Account, Lisa"
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            background: t.accent,
            color: t.onAccent,
            border: t.id === "lunchbox" ? "2px solid #17142B" : undefined,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 800,
          }}
        >
          L
        </div>
      )}
    </header>
  );
}

/* ---------- screens ---------- */

export function TonightScreen({ t }: { t: Theme }) {
  const today = WEEK[0];
  return (
    <Shell t={t} active="Tonight">
      <TopBar t={t} kicker="Friday 12 December" title="Tonight" />
      <article style={card(t, { overflow: "hidden", flexShrink: 0 })}>
        <div
          style={{
            height: 140,
            background: t.tiles[today.tile],
            borderBottom: t.id === "lunchbox" ? "2px solid #17142B" : undefined,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 80,
          }}
        >
          <span aria-hidden>{today.emoji}</span>
          <span
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              background: t.dark,
              color: t.onDark,
              fontSize: 12,
              fontWeight: 700,
              padding: "6px 11px",
              borderRadius: 999,
            }}
          >
            Dinner call · 6:00 pm
          </span>
        </div>
        <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <Display t={t} size={28}>
              {today.name}
            </Display>
            <div style={{ marginTop: 6, fontSize: 14, color: t.muted }}>
              {today.mins} min · Easy · {today.cook} is cooking
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {MEMBERS.map((m) => (
              <Chip key={m.name} t={t} off={!m.home}>
                {m.name}
              </Chip>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Btn t={t} grow>
              Open recipe
            </Btn>
            <Btn t={t} kind="ghost">
              Swap
            </Btn>
          </div>
        </div>
      </article>

      <section style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <Display t={t} size={20}>
            Rest of the week
          </Display>
          <span style={{ fontSize: 14, fontWeight: 700, color: t.id === "supper" ? t.primary : t.primary }}>See plan</span>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {WEEK.slice(1, 5).map((d) => (
            <div key={d.day} style={card(t, { flex: 1, padding: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 })}>
              <Tile t={t} i={d.tile} emoji={d.emoji} size={50} />
              <span style={{ fontSize: 12, fontWeight: 800 }}>{d.day}</span>
              <span style={{ fontSize: 11, color: t.muted, textAlign: "center", lineHeight: 1.25 }}>{d.name.split(" ").slice(0, 2).join(" ")}</span>
            </div>
          ))}
        </div>
      </section>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          background: t.dark,
          color: t.onDark,
          borderRadius: t.radius,
          border: t.id === "lunchbox" ? "2px solid #17142B" : undefined,
          boxShadow: t.id === "lunchbox" ? t.cardShadow : undefined,
          padding: "16px 18px",
        }}
      >
        <span
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: t.id === "supper" ? "#1A140D" : t.accent,
            color: t.id === "supper" ? "#F0A93B" : t.onAccent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 800,
          }}
        >
          2
        </span>
        <span style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
          <span style={{ fontSize: 15, fontWeight: 700 }}>Still to buy for tonight</span>
          <span style={{ fontSize: 13, opacity: 0.8 }}>Sour cream, tortillas</span>
        </span>
        <span aria-hidden style={{ fontSize: 20 }}>›</span>
      </div>
    </Shell>
  );
}

export function PlanScreen({ t }: { t: Theme }) {
  return (
    <Shell t={t} active="Plan">
      <TopBar t={t} kicker="12 – 18 December" title="This week" />
      <div style={card(t, { padding: 16, display: "flex", gap: 14, alignItems: "center", background: t.chip, border: t.id === "lunchbox" ? t.cardBorder : "0" })}>
        <div
          aria-hidden
          style={{
            width: 46,
            height: 46,
            borderRadius: 23,
            background: t.surface,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            border: t.id === "lunchbox" ? "2px solid #17142B" : undefined,
          }}
        >
          👩‍🍳
        </div>
        <div style={{ flex: 1, color: t.chipInk }}>
          <div style={{ fontSize: 15, fontWeight: 800 }}>Matilda</div>
          <div style={{ fontSize: 13, lineHeight: 1.35 }}>6 dinners planned, about $142 at Coles. Want me to fill Thursday?</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {WEEK.map((d, i) => (
          <div key={d.day} style={card(t, { padding: 10, display: "flex", alignItems: "center", gap: 12, outline: i === 0 && t.id !== "lunchbox" ? `2px solid ${t.primary}` : undefined })}>
            <div style={{ width: 38, textAlign: "center" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: t.muted, textTransform: "uppercase" }}>{d.day}</div>
              <div style={{ fontSize: 20, fontWeight: 800 }}>{d.date}</div>
            </div>
            <Tile t={t} i={d.tile} emoji={d.emoji} size={48} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{d.name}</div>
              <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>
                {d.mins} min · {d.cook}
              </div>
            </div>
            <span aria-hidden style={{ color: t.muted, fontSize: 18, paddingRight: 6 }}>⋯</span>
          </div>
        ))}
        <div
          style={{
            border: `2px dashed ${t.id === "lunchbox" ? "#17142B" : t.line}`,
            borderRadius: t.radius,
            padding: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            color: t.muted,
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          Thu 18 · Add a dinner or Surprise me
        </div>
      </div>
    </Shell>
  );
}

export function RecipesScreen({ t }: { t: Theme }) {
  return (
    <Shell t={t} active="Recipes">
      <TopBar
        t={t}
        kicker="56 in your book · 38 from everyone"
        title="Recipes"
        right={
          <div style={{ display: "flex", gap: 8 }}>
            <Btn t={t} kind="accent">
              + Add
            </Btn>
          </div>
        }
      />
      <div style={card(t, { padding: "0 14px", height: 48, display: "flex", alignItems: "center", gap: 10, color: t.muted, fontSize: 15 })}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={t.muted} strokeWidth={2} aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" strokeLinecap="round" />
        </svg>
        Search dishes or ingredients
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "nowrap", overflow: "hidden" }}>
        <Chip t={t}>Our book</Chip>
        <Chip t={t} idle>Everyone</Chip>
        <Chip t={t} idle>Under 30 min</Chip>
        <Chip t={t} idle>Top rated</Chip>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
        {RECIPES.map((r) => (
          <div key={r.name} style={card(t, { overflow: "hidden" })}>
            <div
              style={{
                height: 96,
                background: t.tiles[r.tile],
                borderBottom: t.id === "lunchbox" ? "2px solid #17142B" : undefined,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 48,
                position: "relative",
              }}
            >
              <span aria-hidden>{r.emoji}</span>
              <span
                style={{
                  position: "absolute",
                  bottom: 8,
                  right: 8,
                  background: t.dark,
                  color: t.onDark,
                  fontSize: 11,
                  fontWeight: 800,
                  padding: "3px 8px",
                  borderRadius: 999,
                }}
              >
                ★ {r.rating}
              </span>
            </div>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: 14, fontWeight: 800, lineHeight: 1.2 }}>{r.name}</div>
              <div style={{ fontSize: 12, color: t.muted, marginTop: 4 }}>
                {r.mins} min · {r.level}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}

export function ShopScreen({ t }: { t: Theme }) {
  const total = SHOP.reduce((n, a) => n + a.items.length, 0);
  const done = SHOP.reduce((n, a) => n + a.items.filter((i) => i.done).length, 0);
  return (
    <Shell t={t} active="Shop">
      <TopBar t={t} kicker="Coles Carindale · about $142" title="Shopping list" />
      <div style={card(t, { padding: 14, display: "flex", flexDirection: "column", gap: 10 })}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
          <span>
            {done} of {total} in the trolley
          </span>
          <span style={{ color: t.primary }}>Shop mode</span>
        </div>
        <div style={{ height: 10, borderRadius: 5, background: t.surfaceAlt, overflow: "hidden", border: t.id === "lunchbox" ? "2px solid #17142B" : undefined }}>
          <div style={{ width: `${Math.round((done / total) * 100)}%`, height: "100%", background: t.primary }} />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {SHOP.map((a) => (
          <section key={a.aisle} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Display t={t} size={17}>
              {a.aisle}
            </Display>
            <div style={card(t, { overflow: "hidden" })}>
              {a.items.map((it, idx) => (
                <div
                  key={it.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "11px 14px",
                    borderTop: idx === 0 ? undefined : `1px solid ${t.id === "lunchbox" ? "#D7D0F5" : t.line}`,
                  }}
                >
                  <span
                    aria-hidden
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 8,
                      border: it.done ? "0" : `2px solid ${t.id === "lunchbox" ? "#17142B" : t.muted}`,
                      background: it.done ? t.primary : "transparent",
                      color: t.onPrimary,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 14,
                      fontWeight: 800,
                    }}
                  >
                    {it.done ? "✓" : ""}
                  </span>
                  <span style={{ flex: 1, fontSize: 15, fontWeight: 600, textDecoration: it.done ? "line-through" : undefined, color: it.done ? t.muted : t.ink }}>
                    {it.name}
                  </span>
                  <span style={{ fontSize: 12, color: t.muted }}>{it.for}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, minWidth: 52, textAlign: "right" }}>{it.qty}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Shell>
  );
}
