import { createFileRoute } from "@tanstack/react-router";
import BlackjackPredictor from "@/components/soulai/predictors/BlackjackPredictor";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/blackjack")({
  component: BlackjackPredictor,
  head: () =>
    buildSeoHead({
      title: "Stake Blackjack Predictor AI — Live Hit, Stand, Double & Split | SoulAI",
      description:
        "Real-time AI Blackjack strategy advisor for Stake Originals. Get instant Hit, Stand, Double, or Split recommendations synced to your live hand.",
      path: "/blackjack",
      keywords: "stake blackjack predictor, blackjack ai advisor, stake blackjack strategy bot",
    }),
});
