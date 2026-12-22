import { createFileRoute } from "@tanstack/react-router";
import SoulAICategoryPage, { type CategoryPlan } from "@/components/soulai/SoulAICategoryPage";
import { buildSeoHead } from "@/lib/seo";

const PLANS: CategoryPlan[] = [
  {
    name: "AI Automation",
    tag: "For operations",
    badge: "Custom Scope",
    priceWeekly: "Contact!",
    priceMonthly: "Contact!",
    priceSingle: "Custom Quote",
    priceSubtitle: "Tailored workflows & API integrations",
    ctaHref: "https://t.me/oglibe",
    ctaLabel: "Contact on Telegram",
    features: [
      "Automation blueprint",
      "Workflow build + testing",
      "Tool integrations (API / Webhooks)",
      "Documentation included",
    ],
  },
  {
    name: "Bots + Community",
    tag: "Most popular",
    badge: "Popular",
    highlight: true,
    saleBadge: "Xmas Sale",
    priceWeekly: "Contact!",
    priceMonthly: "Contact!",
    priceSingle: "Custom Quote",
    priceSubtitle: "Christmas Sale — ask for holiday discount on Telegram",
    ctaHref: "https://t.me/oglibe",
    ctaLabel: "Contact on Telegram",
    features: [
      "Discord bot + moderation tools",
      "Custom commands + roles",
      "Analytics + live alerts",
      "Deploy + priority support",
    ],
  },
  {
    name: "Custom Product",
    tag: "Build anything",
    badge: "Full Stack",
    priceWeekly: "Contact!",
    priceMonthly: "Contact!",
    priceSingle: "Custom Quote",
    priceSubtitle: "End-to-end software & web platforms",
    ctaHref: "https://t.me/oglibe",
    ctaLabel: "Contact on Telegram",
    features: [
      "Full-stack app development",
      "Architecture + roadmap",
      "Security + performance",
      "Dedicated engineering support",
    ],
  },
];

export const Route = createFileRoute("/custom")({
  component: () => (
    <SoulAICategoryPage
      heroEyebrow="Custom Product"
      heroTitle={
        <>
          <span className="text-gradient">Custom product</span> — AI, bots &amp; apps built for you.
        </>
      }
      heroDescription="From AI automations and Discord bots to full-stack custom products — scoped clearly with Christmas Sale pricing."
      heroShowcaseTitle="Custom Engineering"
      heroShowcaseBadge="Xmas Sale"
      heroShowcaseItems={[
        { title: "AI Automation", subtitle: "Agents & APIs" },
        { title: "Discord Bots", subtitle: "Mod & Economy" },
        { title: "Custom Apps", subtitle: "Full-stack web" },
        { title: "Dashboards", subtitle: "Internal tools" },
      ]}
      pricingEyebrow="Custom Product"
      pricingTitle={<>Custom Product</>}
      pricingDescription="Custom-scoped builds tailored to your exact requirements. Reach out on Telegram for a quote."
      plans={PLANS}
      showHeroPricingArrow
    />
  ),
  head: () =>
    buildSeoHead({
      title: "Custom AI Automation, Discord Bots & Full-Stack Software | SoulAI",
      description:
        "Custom AI agents, moderation and economy Discord bots, internal dashboards, and full-stack software products built to order by SoulAI.",
      path: "/custom",
      keywords: "custom ai automation, discord bot development, custom software engineering, soulai custom builds",
    }),
});
