import { type ReactNode } from "react";
import { ArrowLeft, Shield } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SoulAIFooter, SoulAINavbar } from "@/components/soulai/SoulAIChrome";
import { WinterBackdrop } from "@/components/soulai/WinterTheme";
import { Skeleton } from "boneyard-js/react";
import { cn } from "@/lib/utils";

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>;
}

type PredictorLayoutProps = {
  title: string;
  subtitle: string;
  gameImage?: string;
  accentColor?: string;
  children: ReactNode;
  statusBadge?: {
    label: string;
    active: boolean;
  };
  infoCards?: Array<{
    label: string;
    value: string | number;
    icon?: ReactNode;
  }>;
  loading?: boolean;
};

export default function PredictorLayout({
  title,
  subtitle,
  gameImage,
  children,
  statusBadge,
  infoCards,
  loading = false,
}: PredictorLayoutProps) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <WinterBackdrop />
      <SoulAINavbar mode="page" />
      <main className="relative z-10 overflow-hidden pt-28 pb-12 md:pt-32 md:pb-16">
        <Skeleton name={`${title.toLowerCase()}-predictor`} loading={loading}>
          <Container className="relative">
            {/* Compact Header Bar */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                {gameImage && (
                  <img
                    src={gameImage}
                    alt={`${title} Stake`}
                    className="w-14 sm:w-16 aspect-[3/4] shrink-0 rounded-xl object-cover ring-1 ring-white/15 shadow-[0_10px_28px_rgba(0,0,0,0.75)]"
                  />
                )}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b0d13]/85 px-3 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-300">
                      <span className="size-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_var(--glow)]" />
                      {subtitle}
                    </span>
                    {statusBadge && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-lg border px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                          statusBadge.active
                            ? "bg-rose-500/10 border-rose-500/30 text-rose-300"
                            : "bg-red-500/10 border-red-500/30 text-red-200",
                        )}
                      >
                        <span
                          className={cn(
                            "size-1.5 rounded-full",
                            statusBadge.active ? "bg-rose-400 shadow-[0_0_10px_var(--glow)]" : "bg-red-200/60",
                          )}
                        />
                        {statusBadge.label}
                      </span>
                    )}
                  </div>
                  <h1 className="mt-1.5 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                    {title} <span className="text-gradient">predictor</span>
                  </h1>
                </div>
              </div>

              <Link
                to="/panel"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-[#0b0d13]/85 px-4 py-2.5 text-xs sm:text-sm font-semibold hover:border-white/25 transition-all active:scale-[0.98] shrink-0"
              >
                <ArrowLeft className="size-4" />
                Back to panel
              </Link>
            </div>

            {/* Slim Info Cards */}
            {infoCards && infoCards.length > 0 && (
              <div className="mt-4 grid gap-3 grid-cols-2 lg:grid-cols-4">
                {infoCards.map((card, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/[0.08] bg-[#0b0d13]/85 backdrop-blur-xl px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                  >
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-slate-400">
                      {card.icon || <Shield className="size-3 text-rose-400" />}
                      {card.label}
                    </div>
                    <div className="mt-1 text-base font-bold tabular-nums text-white truncate">{card.value}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Main content */}
            <div className="mt-5">{children}</div>
          </Container>
        </Skeleton>
      </main>
      <SoulAIFooter />
    </div>
  );
}
