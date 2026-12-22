import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Mail, Menu, Send, User, X, Youtube } from "lucide-react";
import soulaiSantaLogo from "@/assets/soulai-santa-tree-logo.jpg";

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>;
}

type NavMode = "landing" | "page";

function NavLinks({ mode, onNavigate }: { mode: NavMode; onNavigate?: () => void }) {
  const items =
    mode === "landing"
      ? [
          { label: "Tools", kind: "hash" as const, href: "#tools" },
          { label: "Stake Tools", kind: "route" as const, to: "/stake-tools" },
          { label: "WebServices", kind: "route" as const, to: "/web-services" },
          { label: "Custom", kind: "route" as const, to: "/custom" },
          { label: "FAQ", kind: "hash" as const, href: "#contact" },
        ]
      : [
          { label: "Home", kind: "route" as const, to: "/" },
          { label: "Stake Tools", kind: "route" as const, to: "/stake-tools" },
          { label: "WebServices", kind: "route" as const, to: "/web-services" },
          { label: "Custom", kind: "route" as const, to: "/custom" },
          { label: "FAQ", kind: "hash" as const, href: "/#contact" },
        ];

  return (
    <>
      {items.map((item) =>
        item.kind === "hash" ? (
          <a
            key={`${item.kind}-${item.href}`}
            href={item.href}
            onClick={onNavigate}
            className="min-h-0 px-3 py-2 text-[13px] font-medium text-slate-400 transition-colors hover:text-white"
          >
            {item.label}
          </a>
        ) : (
          <Link
            key={`${item.kind}-${item.to}`}
            to={item.to}
            onClick={onNavigate}
            className="min-h-0 px-3 py-2 text-[13px] font-medium text-slate-400 transition-colors hover:text-white"
          >
            {item.label}
          </Link>
        ),
      )}
    </>
  );
}

function BrandMark() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="size-8 shrink-0 overflow-hidden rounded-lg bg-[#050608] ring-1 ring-rose-500/30 flex items-center justify-center">
        <img src={soulaiSantaLogo} alt="SoulAI Logo" className="h-full w-full object-cover" />
      </div>
      <span className="font-mono text-base font-bold tracking-tight text-white">SoulAI</span>
    </div>
  );
}

export function SoulAINavbar({ mode = "page" }: { mode?: NavMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top Christmas Sale announcement strip */}
      <div className="border-b border-rose-500/20 bg-gradient-to-r from-[#050608] via-rose-950/35 to-[#050608] backdrop-blur-md">
        <Container className="flex h-9 items-center justify-center text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] sm:text-xs text-slate-300 truncate">
            <span className="inline-flex shrink-0 items-center rounded-md bg-rose-500/20 border border-rose-500/40 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-rose-200">
              Xmas Sale
            </span>
            <span className="truncate">
              Up to <strong className="text-white">35% OFF</strong> Predictors &amp; Larp · Diamond{" "}
              <strong className="text-white">₹349 / 12.99€</strong> · Obsidian{" "}
              <strong className="text-white">₹549 / 15.99€</strong>
            </span>
            <Link to="/stake-tools" className="shrink-0 min-h-0 font-semibold text-rose-300 underline underline-offset-4 hover:text-white">
              Claim Offer
            </Link>
          </p>
        </Container>
      </div>

      {/* Full-width translucent frosted header bar matching top Xmas Sale backdrop */}
      <div
        className={`border-b border-rose-500/20 transition-colors duration-300 ${
          scrolled
            ? "bg-gradient-to-r from-[#050608]/90 via-rose-950/40 to-[#050608]/90 backdrop-blur-2xl"
            : "bg-gradient-to-r from-[#050608]/80 via-rose-950/35 to-[#050608]/80 backdrop-blur-md"
        }`}
      >
        <Container className="flex h-14 items-center justify-between gap-4">
          {mode === "landing" ? (
            <a href="#home" className="min-h-0 flex items-center">
              <BrandMark />
            </a>
          ) : (
            <Link to="/" className="min-h-0 flex items-center">
              <BrandMark />
            </Link>
          )}

          <div className="flex items-center gap-3">
            <nav className="hidden md:flex items-center gap-1 mr-2">
              <NavLinks mode={mode} />
            </nav>

            <Link
              to="/panel"
              className="hidden sm:inline-flex min-h-0 items-center justify-center rounded-lg bg-white px-4 py-1.5 text-xs font-bold text-[#050608] transition-all hover:bg-rose-50 hover:shadow-[0_0_20px_rgba(255,255,255,0.22)] active:scale-[0.98]"
            >
              Stake Panel
            </Link>

            <div className="hidden md:flex items-center gap-1.5">
              <a
                href="https://t.me/oglibe"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="min-h-0 grid size-8 place-items-center rounded-lg border border-white/12 bg-[#0b0d13] text-slate-300 transition-colors hover:border-white/30 hover:text-white"
              >
                <Send className="size-3.5" />
              </a>
              <a
                href="https://youtube.com/@stakepredictorai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="min-h-0 grid size-8 place-items-center rounded-lg border border-white/12 bg-[#0b0d13] text-slate-300 transition-colors hover:border-white/30 hover:text-white"
              >
                <Youtube className="size-3.5" />
              </a>
              <Link
                to="/login"
                aria-label="Account"
                className="min-h-0 grid size-8 place-items-center rounded-lg border border-white/12 bg-[#0b0d13] text-slate-300 transition-colors hover:border-rose-500/45 hover:text-rose-300"
              >
                <User className="size-3.5" />
              </Link>
            </div>

            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="md:hidden min-h-0 grid place-items-center size-9 rounded-lg border border-white/12 bg-[#0b0d13] text-white active:scale-[0.98]"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </Container>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="md:hidden border-b border-white/10 bg-[#050608]/95 backdrop-blur-2xl px-4 py-4"
          >
            <div className="flex flex-col gap-1">
              <NavLinks
                mode={mode}
                onNavigate={() => {
                  setOpen(false);
                }}
              />
              <div className="mt-3 flex items-center gap-2">
                <Link
                  to="/panel"
                  onClick={() => setOpen(false)}
                  className="inline-flex flex-1 justify-center items-center rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#050608]"
                >
                  Stake Panel
                </Link>
                <a
                  href="https://t.me/oglibe"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Telegram
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function SoulAIFooter() {
  return (
    <footer
      className="relative z-10 pt-16 pb-10 border-t border-white/[0.08] bg-[#040507]/90 backdrop-blur-md mt-8"
      style={{ paddingBottom: "max(2.5rem, env(safe-area-inset-bottom))" }}
    >
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="size-9 shrink-0 overflow-hidden rounded-lg bg-[#050608] ring-1 ring-rose-500/30 flex items-center justify-center">
                <img src={soulaiSantaLogo} alt="SoulAI Logo" className="h-full w-full object-cover" />
              </div>
              <span className="font-mono text-lg font-bold">SoulAI</span>
            </div>
            <p className="mt-3.5 text-sm text-muted-foreground max-w-sm leading-relaxed">
              Stake AI predictors, automated larp suites, and custom software engineered for speed.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[
                { icon: Send, label: "Telegram", href: "https://t.me/oglibe", external: true },
                { icon: Youtube, label: "YouTube", href: "https://youtube.com/@stakepredictorai", external: true },
                { icon: Mail, label: "Email", href: "mailto:soulgenzai@gmail.com", external: false },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className="grid size-9 place-items-center rounded-lg border border-white/10 bg-surface/80 text-muted-foreground hover:text-rose-300 hover:border-rose-500/40 hover:shadow-[0_0_20px_var(--glow)] transition-all"
                >
                  <item.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Predictors</h4>
            <ul className="mt-3 space-y-2">
              <li>
                <Link to="/mines" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Mines Predictor
                </Link>
              </li>
              <li>
                <Link to="/crash" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Crash Predictor
                </Link>
              </li>
              <li>
                <Link to="/blackjack" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Blackjack Predictor
                </Link>
              </li>
              <li>
                <Link to="/moles" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Moles Predictor
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Plans</h4>
            <ul className="mt-3 space-y-2">
              <li>
                <Link to="/stake-tools" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Stake Tools
                </Link>
              </li>
              <li>
                <Link to="/web-services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  WebServices
                </Link>
              </li>
              <li>
                <Link to="/custom" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Custom
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Account</h4>
            <ul className="mt-3 space-y-2">
              <li>
                <Link to="/panel" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Stake Panel
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Login / Register
                </Link>
              </li>
              <li>
                <a href="/#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Contact &amp; FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} SoulAI. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="https://t.me/oglibe" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              Telegram
            </a>
            <a href="mailto:soulgenzai@gmail.com" className="hover:text-foreground">
              soulgenzai@gmail.com
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
