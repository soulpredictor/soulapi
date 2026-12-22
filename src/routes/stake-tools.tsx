import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import LarpPreviewSection, {
  BALANCE_LARP_THUMBS,
  MINES_LARP_THUMBS,
  type LarpPreviewTab,
} from "@/components/soulai/LarpPreviewSection";
import SoulAICategoryPage, { type CategoryPlan, type CategoryPlanGroup } from "@/components/soulai/SoulAICategoryPage";
import { STAKE_ORIGINALS_MEDIA } from "@/components/soulai/stakeGames";
import { buildSeoHead } from "@/lib/seo";

const PREDICTOR_GAME_IMAGES = [
  { name: "Mines", image: STAKE_ORIGINALS_MEDIA.mines },
  { name: "Crash", image: STAKE_ORIGINALS_MEDIA.crash },
  { name: "Blackjack", image: STAKE_ORIGINALS_MEDIA.blackjack },
  { name: "Moles", image: STAKE_ORIGINALS_MEDIA.moles },
];

const PREDICTOR_PLANS: CategoryPlan[] = [
  {
    name: "Free",
    tag: "Try predictors",
    badge: "Starter",
    priceWeekly: "$0",
    priceMonthly: "$0",
    priceSubtitle: "Free trial access • No card required",
    ctaHref: "/login",
    ctaLabel: "Try Free",
    gameImages: PREDICTOR_GAME_IMAGES,
    features: [
      "4 predictions per 24 hours",
      "65–75% estimated accuracy",
      "Mines, Crash, Blackjack & Moles",
    ],
  },
  {
    name: "Diamond",
    tag: "Most popular",
    badge: "Popular",
    highlight: true,
    saleBadge: "35% OFF Xmas",
    priceWeekly: "7.99€",
    originalPriceWeekly: "11.99€",
    priceWeeklyInr: "₹249",
    originalPriceWeeklyInr: "₹399",
    priceMonthly: "12.99€",
    originalPriceMonthly: "19.99€",
    priceMonthlyInr: "₹349",
    originalPriceMonthlyInr: "₹549",
    gameImages: PREDICTOR_GAME_IMAGES,
    features: ["Unlimited predictions"],
    featuresWeekly: [
      "Unlimited predictions",
      "90% success rate",
      "Website panel access",
      "Mines, Crash, Blackjack & Moles",
    ],
    featuresMonthly: [
      "Unlimited predictions • 97% rate",
      "Website VVIP panel access",
      "Telegram VVIP & Discord channels",
      "Direct priority support",
      "Mines, Crash, Blackjack & Moles",
    ],
    ctaHrefWeekly: "https://pay.oxapay.com/16579184",
    ctaHrefMonthly: "https://pay.oxapay.com/11522416",
  },
  {
    name: "Obsidian",
    tag: "Max performance",
    badge: "Pro Tier",
    saleBadge: "36% OFF Xmas",
    priceWeekly: "9.99€",
    originalPriceWeekly: "14.99€",
    priceWeeklyInr: "₹449",
    originalPriceWeeklyInr: "₹699",
    priceMonthly: "15.99€",
    originalPriceMonthly: "24.99€",
    priceMonthlyInr: "₹549",
    originalPriceMonthlyInr: "₹849",
    gameImages: PREDICTOR_GAME_IMAGES,
    features: ["Unlimited predictions"],
    featuresWeekly: [
      "Unlimited predictions • 95% rate",
      "Website panel access",
      "Telegram VIP & Discord channels",
      "Direct support • All 4 predictors",
    ],
    featuresMonthly: [
      "Unlimited predictions • 99% rate",
      "Website VVIP+ panel access",
      "Telegram VVIP & Discord channels",
      "Direct priority support",
      "Mines, Crash, Blackjack & Moles",
    ],
    ctaHrefWeekly: "https://pay.oxapay.com/15532063",
    ctaHrefMonthly: "https://pay.oxapay.com/17254239",
  },
];

function StakeToolsPage() {
  const [activePreviewTab, setActivePreviewTab] = useState<LarpPreviewTab>("mines-larp");

  const jumpToPreview = (tab: LarpPreviewTab) => {
    setActivePreviewTab(tab);
    const el = document.getElementById("larp-previews");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const planGroups = useMemo<CategoryPlanGroup[]>(
    () => [
      {
        id: "predictors",
        label: "Predictors",
        pricingMode: "toggle",
        plans: PREDICTOR_PLANS,
      },
      {
        id: "mines-larp",
        label: "Mines Larp",
        pricingMode: "single",
        plans: [
          {
            name: "Mines Larp",
            tag: "Mines Suite",
            badge: "Weekly • Monthly • Custom",
            highlight: true,
            priceWeekly: "Custom",
            priceMonthly: "Custom",
            priceSingle: "Custom Pricing",
            saleBadge: "Xmas Sale",
            priceSubtitle: "Christmas Sale active • Weekly, Monthly & Customised plans via Telegram",
            ctaHref: "https://t.me/oglibe",
            ctaLabel: "Contact on Telegram",
            previewThumbs: MINES_LARP_THUMBS,
            previewLabel: "See Mines Larp UI Previews (3)",
            onPreviewClick: () => jumpToPreview("mines-larp"),
            gameImages: [{ name: "Mines", image: STAKE_ORIGINALS_MEDIA.mines }],
            features: [
              "1–24 Mines • No deposit required",
              "100% replica + simulated bet & history",
              "PC & Mobile • Web, TG bot & extension",
              "Simulated balance included",
            ],
          },
        ],
      },
      {
        id: "balance-larp",
        label: "Balance Larp",
        pricingMode: "single",
        plans: [
          {
            name: "Balance Larp",
            tag: "Slots & Originals",
            badge: "Weekly • Monthly • Custom",
            highlight: true,
            priceWeekly: "Custom",
            priceMonthly: "Custom",
            priceSingle: "Custom Pricing",
            saleBadge: "Xmas Sale",
            priceSubtitle: "Christmas Sale active • Weekly, Monthly & Customised plans via Telegram",
            ctaHref: "https://t.me/oglibe",
            ctaLabel: "Contact on Telegram",
            previewThumbs: BALANCE_LARP_THUMBS,
            previewLabel: "See Balance Larp Preview",
            onPreviewClick: () => jumpToPreview("balance-larp"),
            gameImages: [
              { name: "All Stake Originals & Slots", image: STAKE_ORIGINALS_MEDIA.originalsAndSlots },
            ],
            features: [
              "Unlimited balance inject (non-withdrawable)",
              "Works across Stake Originals & Pragmatic Slots",
              "All currencies supported • Automated setup",
              "Weekly, Monthly & Customised plans",
            ],
          },
        ],
      },
    ],
    [],
  );

  return (
    <SoulAICategoryPage
      heroEyebrow="Christmas Sale • Stake Tools"
      heroTitle={
        <>
          <span className="text-gradient">One tool.</span> Carries whole Stake.
        </>
      }
      heroDescription="Christmas Sale live — Predictors, Mines Larp, and Balance Larp packages at discounted rates with Crypto and INR checkout."
      heroShowcaseTitle="Supported Stake Games"
      heroShowcaseBadge="Up to 35% OFF"
      heroShowcaseItems={[
        { title: "Mines", subtitle: "Live Predictor", image: STAKE_ORIGINALS_MEDIA.mines },
        { title: "Crash", subtitle: "Auto Predictor", image: STAKE_ORIGINALS_MEDIA.crash },
        { title: "Blackjack", subtitle: "Live Advisor", image: STAKE_ORIGINALS_MEDIA.blackjack },
        { title: "Moles", subtitle: "Hole Predictor", image: STAKE_ORIGINALS_MEDIA.moles },
        { title: "Mines Larp", subtitle: "Popper v4.0", image: STAKE_ORIGINALS_MEDIA.mines },
        { title: "Balance Larp", subtitle: "Originals & Slots", image: STAKE_ORIGINALS_MEDIA.originalsAndSlots },
      ]}
      pricingEyebrow="Pricing"
      pricingTitle={<>Choose your plan</>}
      pricingDescription="Switch between Predictors, Mines Larp, and Balance Larp. Toggle Global (EUR) or INR on Predictor cards."
      planGroups={planGroups}
      onGroupChange={(groupId) => {
        if (groupId === "mines-larp" || groupId === "balance-larp") {
          setActivePreviewTab(groupId);
        }
      }}
      pricingTone="darker"
      belowPricing={
        <LarpPreviewSection
          id="larp-previews"
          activeTab={activePreviewTab}
          onTabChange={setActivePreviewTab}
        />
      }
    />
  );
}

export const Route = createFileRoute("/stake-tools")({
  component: StakeToolsPage,
  head: () =>
    buildSeoHead({
      title: "Stake Tools Pricing — Predictors, Mines Larp & Balance Larp | SoulAI",
      description:
        "Compare Free, Diamond, and Obsidian Stake predictor plans alongside Mines Larp (Popper Larps v4.0) and Balance Larp for Stake Originals and Slots in EUR & INR.",
      path: "/stake-tools",
      keywords: "stake predictor pricing, mines larp, balance larp, stake predictor inr, soul predictor diamond obsidian",
    }),
});
