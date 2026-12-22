import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Coins, Eye, Maximize2, ShieldCheck, Sparkles, X, ChevronLeft, ChevronRight } from "lucide-react";
import minesPreview1 from "@/assets/mines-larp-preview-1.jpg";
import minesPreview2 from "@/assets/mines-larp-preview-2.png";
import minesPreview3 from "@/assets/mines-larp-preview-3.png";
import balancePreview from "@/assets/balance-larp-preview.png";
import { STAKE_ORIGINALS_MEDIA } from "@/components/soulai/stakeGames";

export type LarpPreviewTab = "mines-larp" | "balance-larp";

export type LarpPreviewItem = {
  id: string;
  tab: LarpPreviewTab;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
};

export const LARP_PREVIEW_ITEMS: LarpPreviewItem[] = [
  {
    id: "mines-1",
    tab: "mines-larp",
    title: "Popper Larps v4.0 Overlay",
    subtitle: "Injected live balance ($1,080,436.02), Total Bets / Profit stats, $ ADD MONEY button & quick amount presets ($10–$1K).",
    tag: "Preview 1 • Main Panel",
    image: minesPreview1,
  },
  {
    id: "mines-2",
    tab: "mines-larp",
    title: "Predictor Radar & Bomb Pre-Decide",
    subtitle: "Toggle Radar UI with live bomb detection and Pre-decide bomb locations before each round.",
    tag: "Preview 2 • Radar Controls",
    image: minesPreview2,
  },
  {
    id: "mines-3",
    tab: "mines-larp",
    title: "Features & Popper Tile Switch",
    subtitle: "One-click Reset Position, Reset Stats, Clear History, and Enable Popper Larps for fake gem/mine tiles.",
    tag: "Preview 3 • Feature Toggles",
    image: minesPreview3,
  },
  {
    id: "balance-1",
    tab: "balance-larp",
    title: "Stake Live Wallet Balance Inject",
    subtitle: "Instant custom BTC / fiat balance display directly inside the Stake header across Originals and Pragmatic Slots.",
    tag: "Preview • Balance Larp",
    image: balancePreview,
  },
];

export const MINES_LARP_THUMBS = [minesPreview1, minesPreview2, minesPreview3];
export const BALANCE_LARP_THUMBS = [balancePreview];

export default function LarpPreviewSection({
  id = "larp-previews",
  activeTab: controlledTab,
  onTabChange,
  compact = false,
}: {
  id?: string;
  activeTab?: LarpPreviewTab;
  onTabChange?: (tab: LarpPreviewTab) => void;
  compact?: boolean;
}) {
  const [internalTab, setInternalTab] = useState<LarpPreviewTab>("mines-larp");
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = (tab: LarpPreviewTab) => {
    setInternalTab(tab);
    onTabChange?.(tab);
  };

  const [lightboxId, setLightboxId] = useState<string | null>(null);

  useEffect(() => {
    if (!lightboxId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxId(null);
      if (e.key === "ArrowRight") {
        const idx = LARP_PREVIEW_ITEMS.findIndex((item) => item.id === lightboxId);
        const next = LARP_PREVIEW_ITEMS[(idx + 1) % LARP_PREVIEW_ITEMS.length];
        if (next) setLightboxId(next.id);
      }
      if (e.key === "ArrowLeft") {
        const idx = LARP_PREVIEW_ITEMS.findIndex((item) => item.id === lightboxId);
        const prev = LARP_PREVIEW_ITEMS[(idx - 1 + LARP_PREVIEW_ITEMS.length) % LARP_PREVIEW_ITEMS.length];
        if (prev) setLightboxId(prev.id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxId]);

  const activeLightbox = LARP_PREVIEW_ITEMS.find((item) => item.id === lightboxId) ?? null;

  return (
    <section id={id} className={`relative z-10 ${compact ? "py-10 md:py-14" : "py-8 md:py-12"}`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header Bar + Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-rose-200 backdrop-blur">
              <Eye className="size-3 text-rose-400" />
              Live UI Showcase
            </div>
            <h2 className="mt-2.5 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
              Mines Larp &amp; Balance Larp <span className="text-accent-gradient">Previews.</span>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-300/85 leading-relaxed">
              Inspect real screenshots of the Popper Larps v4.0 overlay and Stake Balance Larp injector before you order. Click any screenshot to zoom.
            </p>
          </div>

          <div className="relative inline-flex w-full sm:w-auto items-center rounded-xl border border-white/12 bg-white/[0.04] p-1 backdrop-blur-xl shrink-0">
            <AnimatePresence initial={false}>
              <motion.div
                key={activeTab}
                layoutId={`${id}-tab-pill`}
                className="absolute inset-y-1 rounded-lg bg-accent shadow-[0_4px_16px_rgba(225,29,72,0.4)]"
                style={{
                  width: "calc(50% - 4px)",
                  left: activeTab === "mines-larp" ? 4 : "calc(50% + 0px)",
                }}
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
              />
            </AnimatePresence>
            <button
              type="button"
              onClick={() => setActiveTab("mines-larp")}
              className={`relative z-10 min-h-0 flex-1 sm:flex-initial px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                activeTab === "mines-larp" ? "text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Mines Larp (3)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("balance-larp")}
              className={`relative z-10 min-h-0 flex-1 sm:flex-initial px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                activeTab === "balance-larp" ? "text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Balance Larp (1)
            </button>
          </div>
        </div>

        {/* Preview Content */}
        <div className="mt-6">
          {activeTab === "mines-larp" ? (
            <div className="grid gap-4 lg:grid-cols-12 items-stretch">
              {/* Left Tall Card: Preview 1 (406x803) */}
              <button
                type="button"
                onClick={() => setLightboxId("mines-1")}
                className="group lg:col-span-5 flex flex-col justify-between text-left rounded-xl border border-white/[0.12] bg-gradient-to-br from-rose-950/25 via-white/[0.04] to-rose-950/15 backdrop-blur-2xl p-4 sm:p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all hover:border-rose-500/45"
              >
                <div className="flex items-center justify-between gap-2 mb-3 w-full">
                  <span className="rounded-md border border-rose-500/35 bg-rose-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-200">
                    Preview 1 • Popper Larps v4.0
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[10px] font-semibold text-slate-300 group-hover:text-white">
                    <Maximize2 className="size-3" /> Zoom
                  </span>
                </div>

                <div className="relative flex items-center justify-center rounded-xl border border-white/[0.08] bg-[#06070c]/90 p-3 overflow-hidden h-[360px] sm:h-[410px]">
                  <img
                    src={minesPreview1}
                    alt="Mines Larp Popper Larps v4.0 overlay preview"
                    className="h-full w-auto max-w-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="mt-3.5">
                  <h3 className="text-base font-bold text-white">Full Extension Overlay &amp; Balance Add</h3>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                    Shows simulated balance ($1,080,436.02), Bets/Wins/Profit tracker, custom `$ ADD MONEY` input, and instant `$10`–`$1K` preset buttons.
                  </p>
                </div>
              </button>

              {/* Right Column: Previews 2 & 3 + Summary */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4 flex-1">
                  {/* Preview 2 */}
                  <button
                    type="button"
                    onClick={() => setLightboxId("mines-2")}
                    className="group flex flex-col text-left rounded-xl border border-white/[0.12] bg-gradient-to-br from-rose-950/25 via-white/[0.04] to-white/[0.02] backdrop-blur-2xl p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all hover:border-rose-500/45"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5 w-full">
                      <span className="rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-200">
                        Preview 2 • Radar UI
                      </span>
                      <Maximize2 className="size-3.5 text-slate-400 group-hover:text-white transition-colors" />
                    </div>
                    <div className="relative flex items-center justify-center rounded-lg border border-white/[0.08] bg-[#06070c]/90 p-2.5 h-[220px] sm:h-[235px]">
                      <img
                        src={minesPreview2}
                        alt="Mines Larp Radar and Pre-decide bomb locations preview"
                        className="h-full w-auto max-w-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-white">Predictor Radar &amp; Pre-Decide Bombs</h3>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                      Enable predictor radar UI with bomb detection and pre-decide bomb locations before placing bets.
                    </p>
                  </button>

                  {/* Preview 3 */}
                  <button
                    type="button"
                    onClick={() => setLightboxId("mines-3")}
                    className="group flex flex-col text-left rounded-xl border border-white/[0.12] bg-gradient-to-br from-rose-950/25 via-white/[0.04] to-white/[0.02] backdrop-blur-2xl p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all hover:border-rose-500/45"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5 w-full">
                      <span className="rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-200">
                        Preview 3 • Features
                      </span>
                      <Maximize2 className="size-3.5 text-slate-400 group-hover:text-white transition-colors" />
                    </div>
                    <div className="relative flex items-center justify-center rounded-lg border border-white/[0.08] bg-[#06070c]/90 p-2.5 h-[220px] sm:h-[235px]">
                      <img
                        src={minesPreview3}
                        alt="Mines Larp Features panel preview"
                        className="h-full w-auto max-w-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-white">Fake Gem/Mine Toggles &amp; Resets</h3>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                      Instant Reset Position, Reset Stats, Clear History, and Enable Popper Larps toggle for fake gem/mine tiles.
                    </p>
                  </button>
                </div>

                {/* Feature Strip + CTA */}
                <div className="rounded-xl border border-white/[0.12] bg-gradient-to-r from-rose-950/30 via-white/[0.04] to-rose-950/20 backdrop-blur-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-300">
                      <Sparkles className="size-3.5" /> Included in Mines Larp Suite
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[
                        "1–24 Mines • No Deposit",
                        "Fake Gem / Mine Tiles",
                        "Radar Bomb Detection",
                        "Weekly, Monthly & Custom",
                      ].map((feat) => (
                        <span
                          key={feat}
                          className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-slate-200"
                        >
                          <Check className="size-3 text-rose-400" /> {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href="https://t.me/oglibe"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center justify-center rounded-xl bg-accent px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(225,29,72,0.5)] hover:bg-rose-500 transition-all"
                  >
                    Order Mines Larp →
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] items-stretch">
              {/* Balance Larp Mock Browser Frame */}
              <button
                type="button"
                onClick={() => setLightboxId("balance-1")}
                className="group flex flex-col justify-between text-left rounded-xl border border-white/[0.12] bg-gradient-to-br from-rose-950/25 via-white/[0.04] to-rose-950/15 backdrop-blur-2xl p-4 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all hover:border-rose-500/45"
              >
                <div className="flex items-center justify-between gap-2 mb-4 w-full">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-rose-500/35 bg-rose-500/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-200">
                    <Coins className="size-3 text-amber-300" /> Balance Larp Live Header Preview
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[10px] font-semibold text-slate-300 group-hover:text-white">
                    <Maximize2 className="size-3" /> Zoom Screenshot
                  </span>
                </div>

                {/* Contextual Stake Top Bar Container */}
                <div className="rounded-xl border border-white/10 bg-[#1a2c38]/95 p-4 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 mb-4">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-rose-500/70" />
                      <span className="size-2.5 rounded-full bg-amber-400/70" />
                      <span className="size-2.5 rounded-full bg-sky-400/70" />
                      <span className="ml-2 font-mono text-[11px] text-slate-300">stake.com — Wallet Bar Synced</span>
                    </div>
                    <span className="rounded-md bg-sky-500/15 border border-sky-400/30 px-2.5 py-0.5 text-[10px] font-semibold text-sky-200">
                      BTC • Instant Inject
                    </span>
                  </div>

                  <div className="flex items-center justify-center rounded-xl bg-[#0f212e] border border-white/10 p-4 sm:p-6">
                    <img
                      src={balancePreview}
                      alt="Balance Larp Stake wallet $1,080,436.02 preview"
                      className="max-h-[140px] w-auto max-w-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-lg font-bold text-white">Real-Time Stake Wallet Balance Injection</h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Inject any custom display balance directly into Stake&apos;s header bar and play Pragmatic Slots or Stake Originals seamlessly with synced UI updates.
                  </p>
                </div>
              </button>

              {/* Supported Games & Balance Larp Details */}
              <div className="flex flex-col justify-between rounded-xl border border-white/[0.12] bg-gradient-to-br from-rose-950/25 via-white/[0.04] to-white/[0.02] backdrop-blur-2xl p-4 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-300">
                    <ShieldCheck className="size-3.5" /> Compatible Games &amp; Modes
                  </div>
                  <div className="mt-3 flex items-center gap-3.5 rounded-xl border border-white/[0.10] bg-white/[0.04] p-3">
                    <img
                      src={STAKE_ORIGINALS_MEDIA.originalsAndSlots}
                      alt="All Stake Originals and Slots"
                      className="w-16 aspect-[3/4] rounded-lg object-cover ring-1 ring-white/15 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white">All Stake Originals &amp; Slots</div>
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                        One injector covers every Stake Original and all Pragmatic / third-party slots with real-time synced balance.
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {[
                      "Unlimited balance inject (non-withdrawable)",
                      "Supports BTC, USD, EUR, INR & all Stake currencies",
                      "Works smoothly across Originals & Pragmatic Slots",
                      "Weekly, Monthly & Customised plans • Xmas Sale live",
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-300">
                          <Check className="size-2.5" />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="https://t.me/oglibe"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(225,29,72,0.5)] hover:bg-rose-500 transition-all"
                >
                  Order Balance Larp on Telegram →
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxId(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-xl border border-white/15 bg-[#0a0c12]/95 p-4 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div>
                  <span className="rounded-md border border-rose-500/35 bg-rose-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-200">
                    {activeLightbox.tag}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-white">{activeLightbox.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxId(null)}
                  className="grid size-9 place-items-center rounded-lg border border-white/15 bg-white/[0.05] text-slate-300 hover:bg-white/[0.12] hover:text-white transition-colors"
                  aria-label="Close preview"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="relative mt-4 flex items-center justify-center rounded-xl border border-white/10 bg-[#050608] p-4 min-h-[280px] max-h-[65vh]">
                <img
                  src={activeLightbox.image}
                  alt={activeLightbox.title}
                  className="max-h-[58vh] w-auto max-w-full object-contain rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => {
                    const idx = LARP_PREVIEW_ITEMS.findIndex((item) => item.id === activeLightbox.id);
                    const prev = LARP_PREVIEW_ITEMS[(idx - 1 + LARP_PREVIEW_ITEMS.length) % LARP_PREVIEW_ITEMS.length];
                    if (prev) setLightboxId(prev.id);
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 grid size-9 place-items-center rounded-full border border-white/15 bg-black/70 text-white hover:bg-accent transition-colors"
                  aria-label="Previous preview"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = LARP_PREVIEW_ITEMS.findIndex((item) => item.id === activeLightbox.id);
                    const next = LARP_PREVIEW_ITEMS[(idx + 1) % LARP_PREVIEW_ITEMS.length];
                    if (next) setLightboxId(next.id);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 grid size-9 place-items-center rounded-full border border-white/15 bg-black/70 text-white hover:bg-accent transition-colors"
                  aria-label="Next preview"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>

              <p className="mt-3 text-xs sm:text-sm text-slate-300">{activeLightbox.subtitle}</p>

              {/* Thumbnail strip to jump across all 4 previews */}
              <div className="mt-4 grid grid-cols-4 gap-2">
                {LARP_PREVIEW_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxId(item.id)}
                    className={`rounded-lg border p-1.5 text-left transition-all ${
                      item.id === activeLightbox.id
                        ? "border-rose-500 bg-rose-500/15"
                        : "border-white/10 bg-white/[0.03] hover:border-white/25"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-12 w-full object-contain rounded bg-[#050608]"
                    />
                    <div className="mt-1 truncate text-[10px] font-semibold text-slate-200">{item.tag}</div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
