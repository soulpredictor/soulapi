import { createFileRoute } from "@tanstack/react-router";
import MinesPredictor from "@/components/soulai/predictors/MinesPredictor";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/mines")({
  component: () => <MinesPredictor />,
  head: () =>
    buildSeoHead({
      title: "Stake Mines Predictor AI — Safe Tile Detection | SoulAI",
      description:
        "Real-time Stake Mines predictor that scans active bets via Chrome extension and highlights high-probability safe tiles across 1–24 mines.",
      path: "/mines",
      keywords: "stake mines predictor, mines predictor ai, stake mines bot, mines safe tile predictor",
    }),
});
