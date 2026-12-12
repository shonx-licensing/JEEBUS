export type Theme = {
  id: string;
  name: string;
  tagline: string;
  bg: string;
  surface: string;
  surfaceAlt: string;
  ink: string;
  muted: string;
  line: string;
  primary: string;
  onPrimary: string;
  accent: string;
  onAccent: string;
  chip: string;
  chipInk: string;
  dark: string; // contrast block
  onDark: string;
  radius: number;
  cardBorder: string;
  cardShadow: string;
  display: string; // css var name of display font
  displayWeight: number;
  displayTracking: string;
  displayCase?: "none" | "uppercase";
  navBg: string;
  navActiveBg: string;
  navActiveInk: string;
  navInk: string;
  tiles: string[];
  tileInk: string[];
};

export const THEMES: Record<string, Theme> = {
  fresh: {
    id: "fresh",
    name: "A · Market Fresh",
    tagline: "Bright, calm, food-first. Herb green + tomato on a clean bench.",
    bg: "#FBFAF7",
    surface: "#FFFFFF",
    surfaceAlt: "#F1EFE9",
    ink: "#1C2420",
    muted: "#5F6A63",
    line: "#E6E3DA",
    primary: "#1F6B4A",
    onPrimary: "#FFFFFF",
    accent: "#E4572E",
    onAccent: "#FFFFFF",
    chip: "#DCEBDD",
    chipInk: "#164D36",
    dark: "#1C2420",
    onDark: "#FBFAF7",
    radius: 22,
    cardBorder: "1px solid #E6E3DA",
    cardShadow: "0 1px 2px rgba(28,36,32,0.04)",
    display: "var(--font-bricolage)",
    displayWeight: 800,
    displayTracking: "-0.02em",
    navBg: "#FFFFFF",
    navActiveBg: "#DCEBDD",
    navActiveInk: "#1F6B4A",
    navInk: "#6B746E",
    tiles: ["#E4572E", "#F2C14E", "#1F6B4A", "#8C5A3C", "#7FA7C9", "#C98BB9"],
    tileInk: ["#F2C14E", "#E4572E", "#F2C14E", "#F2C14E", "#FFFFFF", "#FFFFFF"],
  },
  supper: {
    id: "supper",
    name: "B · Late Supper",
    tagline: "Moody and grown-up. Warm charcoal, saffron, serif menu type.",
    bg: "#14110E",
    surface: "#211C17",
    surfaceAlt: "#2B251F",
    ink: "#F4EDE2",
    muted: "#B3A795",
    line: "#3A322A",
    primary: "#F0A93B",
    onPrimary: "#1A140D",
    accent: "#D9776B",
    onAccent: "#1A140D",
    chip: "#3A2F22",
    chipInk: "#F5CF8E",
    dark: "#F0A93B",
    onDark: "#1A140D",
    radius: 18,
    cardBorder: "1px solid #3A322A",
    cardShadow: "0 18px 40px -24px rgba(0,0,0,0.8)",
    display: "var(--font-fraunces)",
    displayWeight: 600,
    displayTracking: "-0.01em",
    navBg: "#1A1612",
    navActiveBg: "#F0A93B",
    navActiveInk: "#1A140D",
    navInk: "#B3A795",
    tiles: ["#7A3B2E", "#8A6A2C", "#2F4A3A", "#4A3550", "#2E4253", "#6B4A2F"],
    tileInk: ["#F0A93B", "#F4EDE2", "#F0A93B", "#F0A93B", "#F4EDE2", "#F0A93B"],
  },
  lunchbox: {
    id: "lunchbox",
    name: "C · Lunchbox",
    tagline: "Loud and playful. Chunky outlines, hard shadows, big colour.",
    bg: "#F3EFFF",
    surface: "#FFFFFF",
    surfaceAlt: "#E6DFFF",
    ink: "#17142B",
    muted: "#4E4870",
    line: "#17142B",
    primary: "#5B3DF5",
    onPrimary: "#FFFFFF",
    accent: "#C6F432",
    onAccent: "#17142B",
    chip: "#C6F432",
    chipInk: "#17142B",
    dark: "#17142B",
    onDark: "#FFFFFF",
    radius: 20,
    cardBorder: "2px solid #17142B",
    cardShadow: "4px 4px 0 #17142B",
    display: "var(--font-space)",
    displayWeight: 700,
    displayTracking: "-0.03em",
    navBg: "#FFFFFF",
    navActiveBg: "#C6F432",
    navActiveInk: "#17142B",
    navInk: "#4E4870",
    tiles: ["#FF6B57", "#FFC93C", "#5B3DF5", "#2EC4B6", "#FF8FD1", "#C6F432"],
    tileInk: ["#17142B", "#17142B", "#FFFFFF", "#17142B", "#17142B", "#17142B"],
  },
};
