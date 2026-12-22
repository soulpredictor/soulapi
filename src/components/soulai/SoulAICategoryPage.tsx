import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Crown, Eye, Snowflake, Sparkles } from "lucide-react";
import { SoulAIFooter, SoulAINavbar } from "@/components/soulai/SoulAIChrome";
import { WinterBackdrop } from "@/components/soulai/WinterTheme";

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>;
}

type Billing = "weekly" | "monthly";

export type CategoryHeroShowcaseItem = {
  title: string;
  subtitle: string;
  image?: string;
};

export type CategoryPlan = {
  name: string;
  tag: string;
  badge?: string;
  highlight?: boolean;
  priceWeekly: string;
  originalPriceWeekly?: string;
  priceWeeklyInr?: string;
  originalPriceWeeklyInr?: string;
  priceMonthly: string;
  originalPriceMonthly?: string;
  priceMonthlyInr?: string;
  originalPriceMonthlyInr?: string;
  priceSingle?: string;
  priceSubtitle?: string;
  saleBadge?: string;
  features: string[];
  featuresWeekly?: string[];
  featuresMonthly?: string[];
  gameImages?: Array<{ name: string; image: string }>;
  previewThumbs?: string[];
  previewLabel?: string;
  onPreviewClick?: () => void;
  ctaHref?: string;
  ctaHrefWeekly?: string;
  ctaHrefMonthly?: string;
  ctaLabel?: string;
};

export type CategoryPlanGroup = {
  id: string;
  label: string;
  plans: CategoryPlan[];
  pricingMode?: "toggle" | "both" | "single";
};

function CategoryHero({
  eyebrow,
  title,
  description,
  showcaseTitle,
  showcaseBadge,
  showcaseItems,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  showcaseTitle?: string;
  showcaseBadge?: string;
  showcaseItems?: CategoryHeroShowcaseItem[];
}) {
  return (
    <section id="home" className="relative z-10 overflow-hidden pt-28 pb-6 md:pt-34 md:pb-8">
      <Container>
        <div className={showcaseItems?.length ? "grid lg:grid-cols-[1.05fr_0.95fr] gap-8 items-center" : "max-w-3xl"}>
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-200 backdrop-blur"
            >
              <span className="size-1.5 rounded-full bg-rose-400 shadow-[0_0_8px_var(--glow)]" />
              {eyebrow}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-4 text-3xl sm:text-5xl font-extrabold leading-[1.04] tracking-tight"
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-3 text-sm sm:text-base text-slate-300/90 max-w-xl leading-relaxed"
            >
              {description}
            </motion.p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["Instant Panel Sync", "Crypto & INR", "24/7 Telegram Support"].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.10] bg-white/[0.04] backdrop-blur-md px-3 py-1 text-xs font-medium text-slate-300"
                >
                  <span className="size-1.5 rounded-full bg-rose-400" />
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {showcaseItems && showcaseItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-xl border border-white/[0.12] bg-gradient-to-br from-rose-950/25 via-white/[0.04] to-rose-950/15 backdrop-blur-2xl p-4 sm:p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  {showcaseTitle ?? "Included Modules"}
                </span>
                <span className="rounded-md border border-rose-500/35 bg-rose-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-200">
                  {showcaseBadge ?? "Xmas Sale"}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {showcaseItems.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center gap-2.5 rounded-xl border border-white/[0.10] bg-white/[0.04] p-2.5 backdrop-blur-md"
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-9 aspect-[3/4] shrink-0 rounded-lg object-cover ring-1 ring-white/15"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate">{item.title}</div>
                      <div className="text-[10px] text-slate-400 truncate">{item.subtitle}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  );
}

function BillingToggle({
  value,
  onChange,
  className = "",
}: {
  value: Billing;
  onChange: (b: Billing) => void;
  className?: string;
}) {
  return (
    <div className={`${className} inline-flex justify-center`}>
      <div className="relative inline-flex items-center rounded-xl border border-white/12 bg-white/[0.04] p-1 backdrop-blur-xl">
        <AnimatePresence initial={false}>
          <motion.div
            key={value}
            layoutId="billing-pill"
            className="absolute inset-y-1 rounded-lg bg-accent shadow-[0_4px_16px_rgba(225,29,72,0.4)]"
            style={{ width: "calc(50% - 4px)", left: value === "weekly" ? 4 : "calc(50% + 0px)" }}
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
          />
        </AnimatePresence>
        <button
          type="button"
          onClick={() => onChange("weekly")}
          className={`relative z-10 min-h-0 px-5 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
            value === "weekly" ? "text-white" : "text-slate-400 hover:text-white"
          }`}
        >
          Weekly
        </button>
        <button
          type="button"
          onClick={() => onChange("monthly")}
          className={`relative z-10 min-h-0 px-5 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
            value === "monthly" ? "text-white" : "text-slate-400 hover:text-white"
          }`}
        >
          Monthly
        </button>
      </div>
    </div>
  );
}

function PlanGroupToggle({
  value,
  options,
  onChange,
}: {
  value: string;
  options: Array<{ id: string; label: string }>;
  onChange: (v: string) => void;
}) {
  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.id === value),
  );
  const width = `calc(${100 / options.length}% - 8px)`;
  const left = `calc(${(100 / options.length) * selectedIndex}% + 4px)`;

  return (
    <div className="relative w-full sm:w-auto sm:min-w-[340px]">
      <div className="relative flex w-full items-center rounded-xl border border-white/12 bg-white/[0.04] p-1 backdrop-blur-xl">
        <AnimatePresence initial={false}>
          <motion.div
            key={value}
            layoutId="group-pill"
            className="absolute inset-y-1 rounded-lg bg-accent shadow-[0_4px_16px_rgba(225,29,72,0.4)]"
            style={{ width, left }}
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
          />
        </AnimatePresence>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onChange(o.id)}
            className={`relative z-10 min-h-0 flex-1 px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
              o.id === value ? "text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function HeroPricingArrow() {
  return null;
}

function PlansSection({
  eyebrow,
  title,
  description,
  plans = [],
  planGroups,
  onGroupChange,
  tone = "default",
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  plans?: CategoryPlan[];
  planGroups?: CategoryPlanGroup[];
  onGroupChange?: (groupId: string) => void;
  tone?: "default" | "darker";
}) {
  type UIPlan = CategoryPlan & {
    uiKey: string;
    displayPrice: string;
    displayOriginalPrice?: string;
    displaySuffix: string;
    periodLabel?: string;
    ctaHref: string;
    ctaLabel: string;
  };

  const isPriceCustom = (price: string) => price === "Custom" || price === "Contact!" || price === "Free" || price === "$0";

  const groups = useMemo<CategoryPlanGroup[]>(
    () =>
      planGroups?.length
        ? planGroups
        : [
            {
              id: "default",
              label: "Plans",
              plans,
            },
          ],
    [planGroups, plans],
  );
  const [group, setGroup] = useState<string>(groups[0]?.id ?? "default");
  const [billing, setBilling] = useState<Billing>("monthly");
  const [currency, setCurrency] = useState<"global" | "inr">("global");

  const activeGroup = useMemo(() => groups.find((g) => g.id === group) ?? groups[0], [groups, group]);
  const activePlans = useMemo(() => activeGroup?.plans ?? [], [activeGroup]);
  const pricingMode = activeGroup?.pricingMode ?? "toggle";
  const hasBillingDiff = useMemo(
    () =>
      activePlans.some(
        (p) =>
          p.priceWeekly !== p.priceMonthly ||
          p.priceWeeklyInr !== p.priceMonthlyInr ||
          (p.featuresWeekly && p.featuresMonthly && p.featuresWeekly.join("|") !== p.featuresMonthly.join("|")),
      ),
    [activePlans],
  );

  const uiPlans = useMemo<UIPlan[]>(
    () => {
      if (pricingMode === "single") {
        return activePlans.map((p) => ({
          ...p,
          uiKey: `${p.name}-single`,
          displayPrice: p.priceSingle ?? p.priceMonthly ?? "Flexible Plans",
          displaySuffix: "",
          ctaHref: p.ctaHref ?? "https://t.me/oglibe",
          ctaLabel: p.ctaLabel ?? "Contact on Telegram",
        }));
      }
      if (pricingMode === "both") {
        return activePlans.flatMap((p) => [
          {
            ...p,
            uiKey: `${p.name}-weekly`,
            periodLabel: "Weekly",
            badge: "Weekly",
            displayPrice: currency === "inr" ? (p.priceWeeklyInr ?? p.priceWeekly) : p.priceWeekly,
            displaySuffix: isPriceCustom(p.priceWeekly) ? "" : "/ week",
            features: p.featuresWeekly ?? p.features,
            ctaHref: currency === "inr" && p.priceWeeklyInr ? "https://t.me/oglibe" : (p.ctaHrefWeekly ?? p.ctaHref ?? "#contact"),
            ctaLabel: p.ctaLabel ?? "Get Started",
          },
          {
            ...p,
            uiKey: `${p.name}-monthly`,
            periodLabel: "Monthly",
            badge: "Monthly",
            displayPrice: currency === "inr" ? (p.priceMonthlyInr ?? p.priceMonthly) : p.priceMonthly,
            displaySuffix: isPriceCustom(p.priceMonthly) ? "" : "/ month",
            features: p.featuresMonthly ?? p.features,
            ctaHref: currency === "inr" && p.priceMonthlyInr ? "https://t.me/oglibe" : (p.ctaHrefMonthly ?? p.ctaHref ?? "#contact"),
            ctaLabel: p.ctaLabel ?? "Get Started",
          },
        ]);
      }
      return activePlans.map((p) => {
        const activePriceGlobal = billing === "weekly" ? p.priceWeekly : p.priceMonthly;
        const activePriceInr = billing === "weekly" ? (p.priceWeeklyInr ?? p.priceWeekly) : (p.priceMonthlyInr ?? p.priceMonthly);
        const activeOriginalGlobal = billing === "weekly" ? p.originalPriceWeekly : p.originalPriceMonthly;
        const activeOriginalInr = billing === "weekly" ? (p.originalPriceWeeklyInr ?? p.originalPriceWeekly) : (p.originalPriceMonthlyInr ?? p.originalPriceMonthly);
        const activePrice = currency === "inr" ? activePriceInr : activePriceGlobal;
        const activeOriginal = currency === "inr" ? activeOriginalInr : activeOriginalGlobal;
        return {
          ...p,
          uiKey: p.name,
          periodLabel: undefined,
          displayPrice: activePrice,
          displayOriginalPrice: activeOriginal,
          displaySuffix: isPriceCustom(activePrice) ? "" : billing === "weekly" ? "/ week" : "/ month",
          features: billing === "weekly" ? (p.featuresWeekly ?? p.features) : (p.featuresMonthly ?? p.features),
          ctaHref:
            currency === "inr" && (p.priceWeeklyInr || p.priceMonthlyInr)
              ? "https://t.me/oglibe"
              : billing === "weekly"
                ? p.ctaHrefWeekly ?? p.ctaHref ?? "#contact"
                : p.ctaHrefMonthly ?? p.ctaHref ?? "#contact",
          ctaLabel: p.ctaLabel ?? "Get Started",
        };
      });
    },
    [activePlans, billing, pricingMode, currency],
  );

  const gridClassName =
    uiPlans.length === 1
      ? "mt-7 grid gap-5 md:grid-cols-1 max-w-md mx-auto"
      : uiPlans.length === 2
        ? "mt-7 grid gap-5 md:grid-cols-2 max-w-3xl mx-auto"
        : "mt-7 grid gap-5 md:grid-cols-3";

  return (
    <section id="pricing" className="relative z-10 py-6 md:py-10 overflow-hidden">
      {tone === "darker" && <div className="pointer-events-none absolute inset-0 bg-[#040507]/30" />}
      <Container className="relative">
        {/* Balanced horizontal header bar — eliminates empty left/right voids */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/[0.08] pb-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-300 backdrop-blur">
              <span className="size-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_var(--glow)]" />
              {eyebrow}
            </div>
            <h2 className="mt-2.5 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gradient">{title}</h2>
            <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">{description}</p>
          </div>

          <div className="flex w-full lg:w-auto flex-col items-center lg:items-end gap-2.5 shrink-0">
            {groups.length > 1 && (
              <PlanGroupToggle
                value={group}
                options={groups.map((g) => ({ id: g.id, label: g.label }))}
                onChange={(nextGroup) => {
                  setGroup(nextGroup);
                  onGroupChange?.(nextGroup);
                }}
              />
            )}
            {pricingMode === "toggle" && hasBillingDiff && (
              <BillingToggle value={billing} onChange={setBilling} className="mx-auto lg:mx-0" />
            )}
          </div>
        </div>

        <div className={gridClassName}>
          {uiPlans.map((p, i) => {
            const isHighlighted = !!p.highlight;
            const badgeText = p.badge ?? (isHighlighted ? "Best Value" : undefined);

            return (
              <motion.div
                key={p.uiKey}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className={`group relative flex h-full flex-col overflow-hidden rounded-xl border p-5 sm:p-6 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 ${
                  isHighlighted
                    ? "border-rose-500/50 bg-gradient-to-br from-rose-950/35 via-white/[0.05] to-rose-950/20 ring-1 ring-rose-500/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_56px_-15px_rgba(225,29,72,0.3)]"
                    : "border-white/[0.12] bg-gradient-to-br from-rose-950/20 via-white/[0.03] to-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_20px_48px_-24px_rgba(0,0,0,0.85)] hover:border-white/25"
                }`}
              >
                {/* Row 1: Tag & Tier Badge */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="inline-flex min-w-0 items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-slate-400">
                    {isHighlighted ? (
                      <Crown className="size-3.5 shrink-0 text-rose-400" />
                    ) : (
                      <Snowflake className="size-3.5 shrink-0 text-sky-200/70" />
                    )}
                    <span className="truncate">{p.tag}</span>
                  </div>

                  {badgeText && (
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                        isHighlighted
                          ? "bg-rose-500/20 border border-rose-400/40 text-rose-200"
                          : "bg-white/[0.07] border border-white/12 text-slate-200"
                      }`}
                    >
                      {isHighlighted && <Sparkles className="size-3 text-rose-300" />}
                      {badgeText}
                    </span>
                  )}
                </div>

                {/* Row 2: Plan Name + GLOBAL / INR Toggle */}
                <div className="relative z-10 mt-3.5 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-2xl font-bold tracking-tight text-white">{p.name}</h3>

                  {(p.priceWeeklyInr || p.priceMonthlyInr) ? (
                    <div className="relative inline-flex items-center rounded-lg border border-white/15 bg-white/[0.04] p-1 shrink-0 w-[142px]">
                      <AnimatePresence initial={false}>
                        <motion.div
                          key={currency}
                          layoutId={`curr-pill-${p.uiKey}`}
                          className="absolute inset-y-1 rounded-md bg-accent"
                          style={{ width: "calc(50% - 4px)", left: currency === "global" ? 4 : "calc(50% + 0px)" }}
                          transition={{ type: "spring", stiffness: 500, damping: 32 }}
                        />
                      </AnimatePresence>
                      <button
                        type="button"
                        onClick={() => setCurrency("global")}
                        className={`relative z-10 min-h-0 w-1/2 text-center py-1.5 text-[11px] font-bold tracking-wider transition-colors ${
                          currency === "global" ? "text-white" : "text-slate-400 hover:text-white"
                        }`}
                      >
                        GLOBAL
                      </button>
                      <button
                        type="button"
                        onClick={() => setCurrency("inr")}
                        className={`relative z-10 min-h-0 w-1/2 text-center py-1.5 text-[11px] font-bold tracking-wider transition-colors ${
                          currency === "inr" ? "text-white" : "text-slate-400 hover:text-white"
                        }`}
                      >
                        INR
                      </button>
                    </div>
                  ) : p.periodLabel ? (
                    <span className="text-xs uppercase tracking-widest text-slate-300">
                      {p.periodLabel}
                    </span>
                  ) : null}
                </div>

                {/* Row 3: Price Block with Christmas Sale strikethrough */}
                <div className="relative z-10 mt-2.5 pb-3.5 border-b border-white/[0.08]">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className={`font-bold tabular-nums tracking-tight text-white ${pricingMode === "single" ? "text-2xl sm:text-[1.75rem]" : "text-3xl sm:text-4xl"}`}>
                      {p.displayPrice}
                    </span>
                    {p.displayOriginalPrice && (
                      <span className="text-base sm:text-lg font-semibold line-through text-slate-500 tabular-nums">
                        {p.displayOriginalPrice}
                      </span>
                    )}
                    {p.displaySuffix && (
                      <span className="text-xs uppercase tracking-wider text-slate-400">
                        {p.displaySuffix}
                      </span>
                    )}
                    {p.saleBadge && (
                      <span className="ml-auto rounded-md bg-rose-500/20 border border-rose-500/35 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-200">
                        {p.saleBadge}
                      </span>
                    )}
                  </div>
                  {p.priceSubtitle && (
                    <p className="mt-1 text-xs font-medium text-rose-300/90">{p.priceSubtitle}</p>
                  )}
                </div>

                {/* Stake.com Game Thumbnails */}
                {p.gameImages && p.gameImages.length > 0 && (
                  <div
                    className={`relative z-10 mt-3.5 flex gap-2 ${
                      p.gameImages.length === 1 ? "flex-row items-center" : "flex-col"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 shrink-0">
                      {p.gameImages.slice(0, 4).map((g) => (
                        <img
                          key={g.name}
                          src={g.image}
                          alt={g.name}
                          title={g.name}
                          className="w-9 shrink-0 aspect-[3/4] rounded-md object-cover ring-1 ring-white/15 bg-[#050608]"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-slate-400 leading-snug">
                      {p.gameImages.map((g) => g.name).join(" · ")}
                    </span>
                  </div>
                )}

                {/* Concise Features List */}
                <ul className="relative z-10 mt-3.5 space-y-2 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-300 leading-snug">
                      <span
                        className={`mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border ${
                          isHighlighted
                            ? "bg-rose-500/15 border-rose-500/35 text-rose-300"
                            : "bg-white/[0.05] border-white/10 text-sky-200"
                        }`}
                      >
                        <Check className="size-2.5" />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Optional UI Preview Strip + CTA */}
                <div className="relative z-10 mt-auto pt-5 flex flex-col gap-2.5">
                  {p.onPreviewClick && (
                    <button
                      type="button"
                      onClick={p.onPreviewClick}
                      className="inline-flex w-full items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-left transition-all hover:border-rose-400/45 hover:bg-white/[0.08]"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {p.previewThumbs && p.previewThumbs.length > 0 && (
                          <div className="flex items-center -space-x-1.5 shrink-0">
                            {p.previewThumbs.slice(0, 3).map((src, idx) => (
                              <img
                                key={idx}
                                src={src}
                                alt={`${p.name} preview ${idx + 1}`}
                                className="h-7 w-7 rounded-md object-cover ring-1 ring-white/25 bg-[#050608]"
                              />
                            ))}
                          </div>
                        )}
                        <span className="truncate text-xs font-semibold text-rose-200">
                          {p.previewLabel ?? "See Live Preview"}
                        </span>
                      </div>
                      <Eye className="size-4 shrink-0 text-rose-300" />
                    </button>
                  )}

                  <a
                    href={p.ctaHref}
                    target={/^https?:\/\//.test(p.ctaHref) ? "_blank" : undefined}
                    rel={/^https?:\/\//.test(p.ctaHref) ? "noreferrer" : undefined}
                    className={`group/btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all active:scale-[0.98] ${
                      isHighlighted
                        ? "bg-accent text-white shadow-[0_8px_24px_-6px_rgba(225,29,72,0.55)] hover:bg-rose-500 hover:shadow-[0_0_28px_var(--glow)]"
                        : "border border-white/12 bg-white/[0.05] text-white hover:bg-white/[0.1] hover:border-white/25"
                    }`}
                  >
                    <span>{p.ctaLabel}</span>
                    <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function ContactCTA() {
  return (
    <section id="contact" className="relative z-10 py-12 md:py-16">
      <Container>
        <div className="mx-auto max-w-4xl rounded-xl border border-white/[0.12] bg-gradient-to-r from-rose-950/25 via-white/[0.04] to-rose-950/20 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-5 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-rose-400">Contact</div>
              <h3 className="mt-1.5 text-2xl md:text-3xl font-bold tracking-tight">Tell us what you want to build.</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-xl">
                Share your goal and timeline — we’ll reply with a clear plan, pricing, and next steps.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch gap-2.5 shrink-0">
              <a
                href="https://t.me/oglibe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(225,29,72,0.5)] hover:bg-rose-500 transition-all active:scale-[0.98]"
              >
                Telegram
              </a>
              <a
                href="/#contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-foreground hover:border-white/25 transition-all active:scale-[0.98]"
              >
                FAQ &amp; Email
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function SoulAICategoryPage({
  heroEyebrow,
  heroTitle,
  heroDescription,
  heroShowcaseTitle,
  heroShowcaseBadge,
  heroShowcaseItems,
  pricingEyebrow,
  pricingTitle,
  pricingDescription,
  plans,
  planGroups,
  onGroupChange,
  showHeroPricingArrow,
  pricingTone = "default",
  abovePricing,
  belowPricing,
}: {
  heroEyebrow: string;
  heroTitle: ReactNode;
  heroDescription: string;
  heroShowcaseTitle?: string;
  heroShowcaseBadge?: string;
  heroShowcaseItems?: CategoryHeroShowcaseItem[];
  pricingEyebrow: string;
  pricingTitle: ReactNode;
  pricingDescription: string;
  plans?: CategoryPlan[];
  planGroups?: CategoryPlanGroup[];
  onGroupChange?: (groupId: string) => void;
  showHeroPricingArrow?: boolean;
  pricingTone?: "default" | "darker";
  abovePricing?: ReactNode;
  belowPricing?: ReactNode;
}) {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <WinterBackdrop />
      <SoulAINavbar mode="page" />
      <CategoryHero
        eyebrow={heroEyebrow}
        title={heroTitle}
        description={heroDescription}
        showcaseTitle={heroShowcaseTitle}
        showcaseBadge={heroShowcaseBadge}
        showcaseItems={heroShowcaseItems}
      />
      {showHeroPricingArrow && <HeroPricingArrow />}
      {abovePricing}
      <PlansSection
        eyebrow={pricingEyebrow}
        title={pricingTitle}
        description={pricingDescription}
        plans={plans}
        planGroups={planGroups}
        onGroupChange={onGroupChange}
        tone={pricingTone}
      />
      {belowPricing}
      <ContactCTA />
      <SoulAIFooter />
    </main>
  );
}
