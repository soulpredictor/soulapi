import { createFileRoute } from "@tanstack/react-router";
import SoulAILanding from "@/components/soulai/SoulAILanding";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  component: SoulAILanding,
  head: () =>
    buildSeoHead({
      title: "SoulAI — Stake AI Predictor, Mines Larp & Balance Larp Suite",
      description:
        "One tool carries whole Stake. Launch real-time AI predictors for Mines, Crash, Blackjack & Moles plus Mines Larp and Balance Larp with instant panel sync, Crypto & INR checkout.",
      path: "/",
      keywords: "stake ai predictor, stake mines predictor, stake crash predictor, popper larps, stake balance larp",
    }),
});
