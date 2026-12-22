import { createFileRoute } from "@tanstack/react-router";
import SoulAICategoryPage, { type CategoryPlan } from "@/components/soulai/SoulAICategoryPage";
import { buildSeoHead } from "@/lib/seo";

const PLANS: CategoryPlan[] = [
  {
    name: "Web Launch",
    tag: "For fast shipping",
    priceWeekly: "Contact!",
    priceMonthly: "Contact!",
    ctaHref: "https://t.me/oglibe",
    features: [
      "High-converting landing page",
      "Mobile-first design",
      "Basic SEO + performance",
      "Analytics setup",
      "Weekly iteration cycle",
    ],
  },
  {
    name: "Growth Stack",
    tag: "Most popular",
    highlight: true,
    saleBadge: "Xmas Sale",
    priceSubtitle: "Christmas Sale — ask for holiday discount on Telegram",
    priceWeekly: "Contact!",
    priceMonthly: "Contact!",
    ctaHref: "https://t.me/oglibe",
    features: [
      "Multi-page website",
      "SEO + content structure",
      "Social media creatives pack",
      "Conversion tracking",
      "Weekly optimization",
      "Priority support",
    ],
  },
  {
    name: "Scale Suite",
    tag: "Teams & brands",
    priceWeekly: "Contact!",
    priceMonthly: "Contact!",
    ctaHref: "https://t.me/oglibe",
    features: [
      "Full web platform",
      "Design system + components",
      "Advanced SEO + technical audits",
      "Ongoing growth experiments",
      "Dedicated team",
    ],
  },
];

export const Route = createFileRoute("/web-services")({
  component: () => (
    <SoulAICategoryPage
      heroEyebrow="WebServices"
      heroTitle={
        <>
          <span className="text-gradient">Websites</span> that look premium and convert.
        </>
      }
      heroDescription="Design, development, SEO, and social-ready assets — delivered cleanly with clear scope and measurable results."
      heroShowcaseTitle="Included Capabilities"
      heroShowcaseBadge="Xmas Sale"
      heroShowcaseItems={[
        { title: "Landing Pages", subtitle: "High conversion" },
        { title: "Full Platforms", subtitle: "React & Next.js" },
        { title: "Technical SEO", subtitle: "Core Web Vitals" },
        { title: "UI / UX Design", subtitle: "Custom systems" },
      ]}
      pricingEyebrow="Plans"
      pricingTitle={<>Web services pricing.</>}
      pricingDescription="Custom-scoped web, SEO, and growth plans. Contact on Telegram to start."
      plans={PLANS}
    />
  ),
  head: () =>
    buildSeoHead({
      title: "Web Development, UI/UX & Technical SEO Services | SoulAI",
      description:
        "High-converting landing pages, React & Next.js web platforms, Core Web Vitals optimization, and technical SEO engineered by SoulAI.",
      path: "/web-services",
      keywords: "web development agency, technical seo services, react landing pages, ui ux design",
    }),
});
