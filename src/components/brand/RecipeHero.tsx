import { recipeStyle } from "@/lib/brand/recipeStyle";

type Props = {
  name: string;
  cuisine?: string | null;
  height?: number;
  showName?: boolean;
};

/** v2 dish tile: a flat warm block with the dish's emoji, centred. */
export function RecipeHero({ name, cuisine, height = 140, showName = false }: Props) {
  const { gradient, emoji } = recipeStyle(name, cuisine);
  return (
    <div
      className="relative flex items-center justify-center overflow-hidden rounded-2xl"
      style={{ background: gradient, height }}
    >
      <span
        aria-hidden
        className="select-none"
        style={{ fontSize: Math.round(height * 0.48), lineHeight: 1, filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.35))" }}
      >
        {emoji}
      </span>
      {showName ? (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-10">
          <p className="text-base font-semibold text-white">{name}</p>
        </div>
      ) : null}
    </div>
  );
}
