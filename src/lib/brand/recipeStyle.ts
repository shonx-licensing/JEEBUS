/**
 * Per-recipe visual treatment: a cuisine-tinted gradient + a hero emoji.
 * Falls back to a sensible default if no entry matches.
 */
type Style = { gradient: string; emoji: string };

const RECIPE_OVERRIDES: Record<string, Style> = {
  "Spaghetti Bolognese": {
    gradient: "linear-gradient(135deg, #ef4444 0%, #f97316 60%, #f0a93b 100%)",
    emoji: "🍝",
  },
  "Banana Pancakes": {
    gradient: "linear-gradient(135deg, #f9d89a 0%, #f0a93b 60%, #f97316 100%)",
    emoji: "🥞",
  },
  "Pasta Salad": {
    gradient: "linear-gradient(135deg, #f9d89a 0%, #f0a93b 50%, #ef4444 100%)",
    emoji: "🥗",
  },
  "Bacon & Eggs": {
    gradient: "linear-gradient(135deg, #fcd34d 0%, #f97316 50%, #b91c1c 100%)",
    emoji: "🥓",
  },
  "Tomato Soup & Grilled Cheese": {
    gradient: "linear-gradient(135deg, #fca5a5 0%, #ef4444 60%, #f0a93b 100%)",
    emoji: "🥪",
  },
  "Homemade Margherita Pizza": {
    gradient: "linear-gradient(135deg, #ef4444 0%, #f0a93b 50%, #16a34a 100%)",
    emoji: "🍕",
  },
  "Honey Garlic Chicken Stir-Fry": {
    gradient: "linear-gradient(135deg, #34d399 0%, #f0a93b 60%, #f59e0b 100%)",
    emoji: "🥢",
  },
  "Sheet Pan Chicken Fajitas": {
    gradient: "linear-gradient(135deg, #f0a93b 0%, #ef4444 60%, #be123c 100%)",
    emoji: "🌶️",
  },
  "Buttermilk Pancakes": {
    gradient: "linear-gradient(135deg, #fef3c7 0%, #f0a93b 60%, #d97706 100%)",
    emoji: "🥞",
  },
  "Baked Salmon & Veggies": {
    gradient: "linear-gradient(135deg, #fb7185 0%, #f97316 60%, #f0a93b 100%)",
    emoji: "🐟",
  },
  "Scrambled Eggs & Toast": {
    gradient: "linear-gradient(135deg, #f9d89a 0%, #f0a93b 60%, #f59e0b 100%)",
    emoji: "🍳",
  },
  "Yogurt Parfaits": {
    gradient: "linear-gradient(135deg, #fbcfe8 0%, #f9a8d4 60%, #c084fc 100%)",
    emoji: "🥄",
  },
  "Chicken Caesar Salad": {
    gradient: "linear-gradient(135deg, #86efac 0%, #34d399 60%, #f0a93b 100%)",
    emoji: "🥗",
  },
  "Beef Tacos": {
    gradient: "linear-gradient(135deg, #f0a93b 0%, #ef4444 60%, #7c2d12 100%)",
    emoji: "🌮",
  },
  "Berry Smoothie Bowls": {
    gradient: "linear-gradient(135deg, #fda4af 0%, #c084fc 60%, #38bdf8 100%)",
    emoji: "🥤",
  },
  "Turkey & Cheese Wraps": {
    gradient: "linear-gradient(135deg, #f9d89a 0%, #f0a93b 60%, #65a30d 100%)",
    emoji: "🌯",
  },
  "Avocado Toast with Egg": {
    gradient: "linear-gradient(135deg, #bef264 0%, #65a30d 60%, #14532d 100%)",
    emoji: "🥑",
  },
  "Roast Chicken & Veggies": {
    gradient: "linear-gradient(135deg, #fcd34d 0%, #f59e0b 60%, #92400e 100%)",
    emoji: "🍗",
  },
  "Overnight Oats with Berries": {
    gradient: "linear-gradient(135deg, #fda4af 0%, #c084fc 60%, #6366f1 100%)",
    emoji: "🥣",
  },
};


/** Best-guess dish emoji from words in its name, for dishes without an override. */
const NAME_EMOJI: [RegExp, string][] = [
  [/pizza/i, "🍕"],
  [/lasagn|spag|pasta|carbonara|bolognese|penne|fettuc|gnocchi|mac/i, "🍝"],
  [/soup|broth|chowder/i, "🍲"],
  [/curry|korma|masala|butter chicken|dal/i, "🍛"],
  [/taco|fajita|quesadilla|burrito|nacho|enchilada/i, "🌮"],
  [/wrap/i, "🌯"],
  [/burger/i, "🍔"],
  [/salad/i, "🥗"],
  [/stir.?fry|noodle|ramen|pad thai|teriyaki/i, "🥢"],
  [/sushi/i, "🍣"],
  [/fish|salmon|prawn|tuna|barra/i, "🐟"],
  [/steak|beef|lamb|roast/i, "🥩"],
  [/chicken|schnitzel|drumstick/i, "🍗"],
  [/rice|risotto|paella|fried rice/i, "🍚"],
  [/pancake|crepe|waffle/i, "🥞"],
  [/egg|omelette|frittata/i, "🍳"],
  [/sandwich|toastie|grilled cheese/i, "🥪"],
  [/pie|slice|quiche/i, "🥧"],
  [/sausage|snag|hot dog/i, "🌭"],
];

function emojiFromName(name: string): string {
  for (const [re, e] of NAME_EMOJI) if (re.test(name)) return e;
  return "🍽";
}

/** v2 "Late Supper" dish tiles: flat, warm, low-saturation blocks. */
export const DISH_TILES = [
  "#7a3b2e", // paprika
  "#8a6a2c", // mustard
  "#2f4a3a", // herb
  "#4a3550", // plum
  "#2e4253", // dusk
  "#6b4a2f", // walnut
];

const CUISINE_TILE: Record<string, string> = {
  Italian: DISH_TILES[0],
  Mexican: DISH_TILES[1],
  Asian: DISH_TILES[2],
  American: DISH_TILES[4],
  Mediterranean: DISH_TILES[2],
  Indian: DISH_TILES[3],
};

function tileFor(name: string, cuisine?: string | null): string {
  if (cuisine && CUISINE_TILE[cuisine]) return CUISINE_TILE[cuisine];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return DISH_TILES[h % DISH_TILES.length];
}

export function recipeStyle(
  name: string,
  cuisine?: string | null,
): Style {
  const direct = RECIPE_OVERRIDES[name];
  // v2: keep each dish's emoji, but swap the v1 rainbow gradient for a flat tile.
  const emoji = direct?.emoji ?? emojiFromName(name);
  return { gradient: tileFor(name, cuisine), emoji };
}
