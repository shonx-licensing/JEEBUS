import { notFound } from "next/navigation";
import { Bricolage_Grotesque, Fraunces, Space_Grotesk } from "next/font/google";
import { THEMES } from "@/components/v2preview/themes";
import { TonightScreen, PlanScreen, RecipesScreen, ShopScreen } from "@/components/v2preview/Screens";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", weight: ["500", "700", "800"] });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", weight: ["500", "600", "700"] });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", weight: ["500", "700"] });

const SCREENS = { tonight: TonightScreen, plan: PlanScreen, recipes: RecipesScreen, shop: ShopScreen };

export default async function V2Preview({ params }: { params: Promise<{ theme: string; screen: string }> }) {
  const { theme, screen } = await params;
  const t = THEMES[theme];
  const S = SCREENS[screen as keyof typeof SCREENS];
  if (!t || !S) notFound();
  return (
    <div className={`${bricolage.variable} ${fraunces.variable} ${space.variable}`}>
      <S t={t} />
    </div>
  );
}
