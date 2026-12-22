import { createFileRoute } from "@tanstack/react-router";
import MolesPredictor from "@/components/soulai/predictors/MolesPredictor";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/moles")({
  component: MolesPredictor,
  head: () =>
    buildSeoHead({
      title: "Stake Moles Predictor AI — Optimal Hole Detection | SoulAI",
      description:
        "Real-time AI Moles prediction for Stake Originals. Safe holes and transition probabilities are highlighted automatically once a bet is detected.",
      path: "/moles",
      keywords: "stake moles predictor, moles predictor ai, stake originals moles bot",
    }),
});
