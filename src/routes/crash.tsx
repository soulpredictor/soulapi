import { createFileRoute } from "@tanstack/react-router";
import CrashPredictor from "@/components/soulai/predictors/CrashPredictor";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/crash")({
  component: () => <CrashPredictor />,
  head: () =>
    buildSeoHead({
      title: "Stake Crash Predictor AI — Safe & Medium Cashout Targets | SoulAI",
      description:
        "Live Stake Crash predictor with auto-fetch 3s refresh, Safe and Medium cashout targets, and real-time round tracking.",
      path: "/crash",
      keywords: "stake crash predictor, crash predictor ai, crash multiplier bot, crash cashout target",
    }),
});
