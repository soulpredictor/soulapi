import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Youtube,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SoulAIFooter, SoulAINavbar } from "@/components/soulai/SoulAIChrome";
import LarpPreviewSection from "@/components/soulai/LarpPreviewSection";
import { SantaHat, WinterBackdrop } from "@/components/soulai/WinterTheme";
import { STAKE_ORIGINALS_MEDIA, STAKE_SHOWCASE_GAMES } from "@/components/soulai/stakeGames";

/* ------------------------------------------------------------------ */
/*  Primitives                                                         */
/* ------------------------------------------------------------------ */

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>;
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={`flex flex-col ${align === "center" ? "items-center text-center mx-auto" : "items-start text-left"
        } gap-2.5 max-w-2xl`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b0d13]/85 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-300">
          <span className="size-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_var(--glow)]" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gradient">{title}</h2>
      {description && <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{description}</p>}
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-gradient-to-r from-rose-600 via-rose-400 to-sky-200 shadow-[0_0_10px_var(--glow)]"
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Hero (Real Stake Modules Selector + Unified Metrics Bar)           */
/* ------------------------------------------------------------------ */

const HERO_MODULES: Array<{
  name: string;
  status: string;
  to: "/mines" | "/crash" | "/blackjack" | "/moles" | "/stake-tools";
  image: string;
}> = [
    { name: "Mines", status: "LIVE PREDICTOR", to: "/mines", image: STAKE_ORIGINALS_MEDIA.mines },
    { name: "Crash", status: "LIVE PREDICTOR", to: "/crash", image: STAKE_ORIGINALS_MEDIA.crash },
    { name: "Blackjack", status: "LIVE PREDICTOR", to: "/blackjack", image: STAKE_ORIGINALS_MEDIA.blackjack },
    { name: "Moles", status: "LIVE PREDICTOR", to: "/moles", image: STAKE_ORIGINALS_MEDIA.moles },
    { name: "Mines Larp", status: "LARP SUITE", to: "/stake-tools", image: STAKE_ORIGINALS_MEDIA.mines },
    { name: "Balance Larp", status: "ORIGINALS & SLOTS", to: "/stake-tools", image: STAKE_ORIGINALS_MEDIA.originalsAndSlots },
  ];

function Hero() {
  return (
    <section id="home" className="relative z-10 pt-32 pb-10 md:pt-38 md:pb-14">
      <Container>
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12 items-center">
          {/* Left */}
          <div className="flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-200"
            >
              <span className="size-1.5 rounded-full bg-rose-400 shadow-[0_0_8px_var(--glow)]" />
              CHRISTMAS SALE • UP TO 35% OFF PREDICTORS &amp; LARP
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="relative text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.03] tracking-tight"
            >
              <span className="relative inline-block text-white">
                <SantaHat className="pointer-events-none absolute -top-5 -left-4 sm:-top-6 sm:-left-5 z-10 size-9 sm:size-11 -scale-x-100 rotate-12 drop-shadow-[0_4px_12px_rgba(225,29,72,0.55)]" />
                One tool.
              </span>
              <br />
              <span className="text-accent-gradient">Carries whole Stake.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-sm sm:text-base text-slate-300/90 max-w-lg leading-relaxed"
            >
              Stake AI predictors for Mines, Crash, Blackjack &amp; Moles, automated Mines &amp; Balance Larp suites — Christmas Sale live across all plans.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex flex-wrap items-center gap-2.5 pt-1"
            >
              <Link
                to="/stake-tools"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#050608] transition-all hover:bg-rose-50 hover:shadow-[0_0_24px_rgba(255,255,255,0.22)] active:scale-[0.98]"
              >
                Purchase Plans
              </Link>
              <Link
                to="/panel"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#08090d]/85 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-white/30 hover:bg-white/[0.06] active:scale-[0.98]"
              >
                Stake Panel
              </Link>
              <a
                href="https://t.me/oglibe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-5 py-2.5 text-sm font-semibold text-rose-200 transition-all hover:bg-rose-500/20 hover:border-rose-400/50 active:scale-[0.98]"
              >
                <Send className="size-3.5" />
                Telegram
              </a>
            </motion.div>
          </div>

          {/* Right — Interactive Selector Hub (translucent frosted glass) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="rounded-xl border border-white/[0.12] bg-gradient-to-br from-rose-950/25 via-white/[0.04] to-rose-950/15 backdrop-blur-2xl p-4 sm:p-6 shadow-[0_24px_64px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-slate-400">Live across 6 tools</span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-rose-500/30 bg-rose-500/15 px-2.5 py-0.5 text-[10px] font-bold text-rose-200">
                <span className="size-1.5 rounded-full bg-rose-400" />
                XMAS SALE
              </span>
            </div>

            <h2 className="mt-2 font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-white">
              Pick a tool. Launch or unlock.
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Extension-synced predictors &amp; custom Stake suites.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {HERO_MODULES.map((m) => (
                <Link
                  key={m.name}
                  to={m.to}
                  className="group flex items-center gap-3 rounded-xl border border-white/[0.10] bg-white/[0.04] backdrop-blur-md px-3 py-2.5 transition-all hover:border-rose-500/45 hover:bg-white/[0.08]"
                >
                  <img
                    src={m.image}
                    alt={m.name}
                    className="size-10 shrink-0 rounded-lg object-cover ring-1 ring-white/10"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-white group-hover:text-rose-200 transition-colors">
                      {m.name}
                    </div>
                    <div className="truncate font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      {m.status}
                    </div>
                  </div>
                  <ArrowUpRight className="size-3.5 shrink-0 text-slate-500 group-hover:text-rose-300 transition-colors" />
                </Link>
              ))}
            </div>

            <Link
              to="/panel"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white shadow-[0_6px_24px_-6px_rgba(225,29,72,0.55)] transition-all hover:bg-rose-500 hover:shadow-[0_0_30px_var(--glow)] active:scale-[0.98]"
            >
              Open Stake Panel
              <ArrowRight className="size-4" />
            </Link>
          </motion.div>
        </div>

        {/* Unified 4-cell metrics strip — translucent frosted glass matching top sale bar */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.10] rounded-xl border border-white/[0.12] bg-gradient-to-r from-rose-950/25 via-white/[0.04] to-rose-950/20 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] overflow-hidden">
          {[
            { value: "500+", label: "ACTIVE CLIENTS" },
            { value: "98.7%", label: "PREDICTOR ACCURACY" },
            { value: "9.8 / 10", label: "TRUST SCORE" },
            { value: "Crypto / INR", label: "INSTANT CHECKOUT" },
          ].map((stat) => (
            <div key={stat.label} className="px-5 py-4 sm:px-6 sm:py-5">
              <div className="font-mono text-xl sm:text-2xl font-bold tabular-nums text-white">{stat.value}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Full-Bleed Stake Games Poster Marquee (zero black overlay)         */
/* ------------------------------------------------------------------ */

function StakeGamesMarquee() {
  const track = [...STAKE_SHOWCASE_GAMES, ...STAKE_SHOWCASE_GAMES];
  return (
    <section className="relative z-10 py-8 md:py-12 overflow-hidden">
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#050608] via-[#050608]/70 to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#050608] via-[#050608]/70 to-transparent z-20" />

        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
          <div className="rounded-xl bg-[#050608]/80 px-5 py-2.5 backdrop-blur-md border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.85)]">
            <h2 className="font-display text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Predict &amp; play any Stake games
            </h2>
          </div>
        </div>

        <div className="flex gap-3.5 w-max animate-marquee" style={{ animationDuration: "46s" }}>
          {track.map((g, i) => (
            <Link
              key={`${g.id}-${i}`}
              to={g.route ?? "/stake-tools"}
              className="group relative w-[132px] sm:w-[156px] aspect-[3/4] shrink-0 overflow-hidden rounded-xl border border-white/12 bg-[#08090d] transition-transform duration-300 hover:scale-[1.03] hover:border-rose-500/60"
            >
              <img
                src={g.image}
                alt={g.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Recognised & Trusted Marquee                                       */
/* ------------------------------------------------------------------ */

const LOGOS = [
  "MINES • CRASH • BLACKJACK • MOLES",
  "STAKE ORIGINALS & PRAGMATIC SLOTS",
  "98.7% PREDICTOR ACCURACY",
  "500+ ACTIVE USERS",
  "CHROME EXTENSION SYNC",
  "CRYPTO & INR CHECKOUT",
  "24/7 TELEGRAM SUPPORT",
];

function TrustedBy() {
  return (
    <section className="relative z-10 py-6 border-y border-white/[0.07] bg-[#06080c]/75 overflow-hidden">
      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#050608] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#050608] to-transparent z-10" />
        <div className="flex animate-marquee gap-14 w-max" style={{ animationDuration: "36s" }}>
          {[...LOGOS, ...LOGOS, ...LOGOS].map((l, i) => (
            <span
              key={i}
              className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-slate-400 whitespace-nowrap"
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Live Tools & Existing Website Pages Only                           */
/* ------------------------------------------------------------------ */

const LIVE_PREDICTORS: Array<{
  title: string;
  tag: string;
  meta: string;
  image: string;
  to: "/mines" | "/crash" | "/blackjack" | "/moles";
}> = [
    {
      title: "Mines Predictor",
      tag: "Stake Originals",
      meta: "Auto-reveals safe frost tiles via extension",
      image: STAKE_ORIGINALS_MEDIA.mines,
      to: "/mines",
    },
    {
      title: "Crash Predictor",
      tag: "Stake Originals",
      meta: "Safe & Medium cashout targets every 3s",
      image: STAKE_ORIGINALS_MEDIA.crash,
      to: "/crash",
    },
    {
      title: "Blackjack Predictor",
      tag: "Stake Originals",
      meta: "Live Hit, Stand, Double & Split advisor",
      image: STAKE_ORIGINALS_MEDIA.blackjack,
      to: "/blackjack",
    },
    {
      title: "Moles Predictor",
      tag: "Stake Originals",
      meta: "Highest-probability hole & transition model",
      image: STAKE_ORIGINALS_MEDIA.moles,
      to: "/moles",
    },
  ];

const SITE_SUITES: Array<{
  title: string;
  tag: string;
  desc: string;
  image?: string;
  icon?: typeof Globe;
  to: "/stake-tools" | "/web-services" | "/custom";
}> = [
    {
      title: "Stake Tools & Larp",
      tag: "Predictors • Mines Larp • Balance Larp",
      desc: "Weekly & monthly plans across Free, Diamond, Obsidian, Mines Larp, and Balance Larp.",
      image: STAKE_ORIGINALS_MEDIA.originalsAndSlots,
      to: "/stake-tools",
    },
    {
      title: "WebServices",
      tag: "Websites • SEO • Social",
      desc: "High-converting landing pages, multi-page sites, and design systems built to convert.",
      icon: Globe,
      to: "/web-services",
    },
    {
      title: "Custom Builds",
      tag: "AI Agents • Discord Bots • Apps",
      desc: "Custom AI workflows, Discord moderation/economy bots, and full-stack software.",
      icon: Code2,
      to: "/custom",
    },
  ];

function LiveToolsSection() {
  return (
    <section id="tools" className="relative z-10 py-14 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="On This Website"
          title={<>Live Stake Predictors &amp; Larps.</>}
          description="Every card below opens a live predictor or larp suite available on SoulAI."
        />

        {/* 4 Live Predictor Cards — translucent frosted glass */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {LIVE_PREDICTORS.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="group flex items-center gap-4 rounded-xl border border-white/[0.12] bg-gradient-to-r from-rose-950/25 via-white/[0.04] to-rose-950/20 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-3.5 sm:p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-500/50 hover:shadow-[0_14px_38px_-14px_rgba(225,29,72,0.35)]"
            >
              <div className="w-20 sm:w-24 aspect-[3/4] shrink-0 overflow-hidden rounded-xl bg-[#050608] ring-1 ring-white/12">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 items-center justify-between gap-3 min-w-0">
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 rounded-md border border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rose-300">
                    {item.tag}
                  </div>
                  <h3 className="mt-2 text-lg sm:text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-400 leading-snug">{item.meta}</p>
                  <div className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-rose-300 group-hover:text-rose-200">
                    Open Predictor <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* 3 Real Service / Pricing Suites — translucent frosted glass */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {SITE_SUITES.map((suite) => (
            <Link
              key={suite.title}
              to={suite.to}
              className="group flex items-center gap-4 rounded-xl border border-white/[0.12] bg-gradient-to-r from-rose-950/25 via-white/[0.04] to-rose-950/20 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-4 sm:p-5 transition-all hover:-translate-y-0.5 hover:border-rose-500/45"
            >
              {suite.image ? (
                <img
                  src={suite.image}
                  alt={suite.title}
                  loading="lazy"
                  className="h-20 w-16 shrink-0 rounded-xl object-cover ring-1 ring-white/10"
                />
              ) : (
                <div className="grid h-20 w-16 shrink-0 place-items-center rounded-xl border border-rose-500/25 bg-rose-500/10 text-rose-400 group-hover:bg-accent group-hover:text-white transition-colors">
                  {suite.icon && <suite.icon className="size-6" />}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[10px] uppercase tracking-wider text-rose-400 truncate">{suite.tag}</div>
                <h3 className="mt-0.5 text-base font-bold text-white">{suite.title}</h3>
                <p className="mt-1 text-xs text-slate-400 line-clamp-2 leading-relaxed">{suite.desc}</p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-slate-500 group-hover:text-rose-300 transition-colors" />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FAQ & Contact                                                      */
/* ------------------------------------------------------------------ */

const FAQ = [
  { q: "How long does a project take?", a: "Most websites launch in 2–4 weeks. Custom software and AI systems typically run 4–10 weeks depending on scope." },
  { q: "Do you provide hosting?", a: "Yes — we deploy to Vercel, Cloudflare, or your preferred infrastructure, and can manage hosting for you." },
  { q: "Will my website be SEO optimized?", a: "Every project ships with technical SEO, structured data, sitemaps, and Core Web Vitals tuning by default." },
  { q: "Can I request custom software?", a: "Absolutely. Web apps, desktop tools, ERPs, POS systems and internal dashboards are our specialty." },
];

const STAKE_FAQ = [
  { q: "What are the prices?", a: "Check out our Stake tools page for detailed weekly and monthly pricing across Free, Diamond, and Obsidian plans." },
  { q: "How much accuracy?", a: "Our AI predictor achieves up to 98.7% accuracy on tested game modes." },
  { q: "Where to do payment?", a: "Payments are processed securely via Crypto (OxaPay) and INR through Telegram." },
  { q: "Free trials?", a: "Yes! Get your free trial by messaging our bot on Telegram at @soulpredictor_bot." },
];

function Contact() {
  const [faqTab, setFaqTab] = useState<"stake" | "services">("stake");
  return (
    <section id="contact" className="relative z-10 py-14 md:py-20">
      <Container>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b0d13]/85 px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-300">
              <span className="size-1.5 rounded-full bg-rose-500" />
              Contact
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-gradient">
              Start your next <span className="text-accent-gradient">project.</span>
            </h2>
            <p className="mt-3 text-muted-foreground text-sm sm:text-base max-w-md leading-relaxed">
              Questions on Stake tools, INR payments, or custom software? Reach out directly.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              {[
                { icon: Mail, label: "soulgenzai@gmail.com", href: "mailto:soulgenzai@gmail.com" },
                { icon: Send, label: "t.me/iorpx", href: "https://t.me/iorpx" },
                { icon: Youtube, label: "@stakepredictorai", href: "https://youtube.com/@stakepredictorai" },
                { icon: MapPin, label: "California", href: null },
              ].map((c) => {
                const Wrapper = c.href ? "a" : "div";
                return (
                  <Wrapper
                    key={c.label}
                    href={c.href || undefined}
                    target={c.href ? "_blank" : undefined}
                    rel={c.href ? "noopener noreferrer" : undefined}
                    className={`flex items-center gap-3 rounded-xl border border-white/[0.12] bg-gradient-to-r from-rose-950/25 via-white/[0.04] to-rose-950/15 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] p-3 ${c.href ? "hover:border-rose-500/40 transition-colors cursor-pointer" : ""
                      }`}
                  >
                    <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400">
                      <c.icon className="size-4" />
                    </div>
                    <span className="truncate text-xs sm:text-sm text-foreground">{c.label}</span>
                  </Wrapper>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.12] bg-gradient-to-br from-rose-950/25 via-white/[0.04] to-rose-950/20 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex gap-1.5 p-1 bg-white/[0.04] backdrop-blur-md rounded-xl w-fit border border-white/[0.10]">
              <button
                onClick={() => setFaqTab("stake")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${faqTab === "stake" ? "bg-accent text-white" : "text-slate-300 hover:text-white"
                  }`}
              >
                Stake Query
              </button>
              <button
                onClick={() => setFaqTab("services")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${faqTab === "services" ? "bg-accent text-white" : "text-slate-300 hover:text-white"
                  }`}
              >
                Services
              </button>
            </div>

            <Accordion type="single" collapsible className="space-y-2.5">
              {(faqTab === "services" ? FAQ : STAKE_FAQ).map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="rounded-xl border border-white/[0.10] bg-white/[0.03] backdrop-blur-md px-5 data-[state=open]:border-rose-500/40 transition-colors"
                >
                  <AccordionTrigger className="text-left text-sm font-medium hover:no-underline py-3.5">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-3.5">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Container>
    </section>
  );
}

function FloatingCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-40 hidden md:inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_0_32px_var(--glow)]"
        >
          <MessageCircle className="size-4" />
          Let's talk
        </motion.a>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function SoulAILanding() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <WinterBackdrop />
      <ScrollProgress />
      <SoulAINavbar mode="landing" />
      <Hero />
      <StakeGamesMarquee />
      <TrustedBy />
      <LiveToolsSection />
      <LarpPreviewSection id="larp-previews" compact />
      <Contact />
      <SoulAIFooter />
      <FloatingCTA />
    </main>
  );
}
