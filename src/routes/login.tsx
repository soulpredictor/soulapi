import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { buildSeoHead } from "@/lib/seo";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, ShieldCheck, Lock, Send, Sparkles } from "lucide-react";
import { SoulAIFooter, SoulAINavbar } from "@/components/soulai/SoulAIChrome";
import { WinterBackdrop } from "@/components/soulai/WinterTheme";
import { STAKE_ORIGINALS_MEDIA } from "@/components/soulai/stakeGames";
import soulaiSantaLogo from "@/assets/soulai-logo-santa.png";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { cn } from "@/lib/utils";
import { getStoredSession, setStoredSession, loginWithPassword, registerWithPassword, requestPasswordReset, resetPassword } from "@/lib/soulpredictor";

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>;
}

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () =>
    buildSeoHead({
      title: "Login & Register — SoulAI Stake Panel",
      description: "Sign in or register for SoulAI to manage active subscriptions and launch Stake AI predictors.",
      path: "/login",
      noIndex: true,
    }),
});

type Step = "login" | "register" | "forgot" | "reset";

const PREVIEW_TOOLS = [
  { name: "Mines Predictor", tag: "Auto Tiles", image: STAKE_ORIGINALS_MEDIA.mines },
  { name: "Crash Predictor", tag: "Safe / Med", image: STAKE_ORIGINALS_MEDIA.crash },
  { name: "Blackjack AI", tag: "Live Advisor", image: STAKE_ORIGINALS_MEDIA.blackjack },
  { name: "Moles Predictor", tag: "Optimal Hole", image: STAKE_ORIGINALS_MEDIA.moles },
];

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState<Step>("login");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "error" | "success"; text: string } | null>(null);

  useEffect(() => {
    const sess = getStoredSession();
    if (sess.email || sess.userToken) {
      navigate({ to: "/panel" });
    }
  }, [navigate]);

  const canSubmitLogin = email.trim().length >= 3 && email.includes("@") && password.length >= 6;
  const canSubmitRegister = canSubmitLogin;
  const canSubmitForgot = email.trim().length >= 3 && email.includes("@");
  const canSubmitReset = code.length >= 4 && newPassword.length >= 6;

  const handleLogin = async () => {
    setBusy(true);
    setMessage(null);
    try {
      const res = await loginWithPassword(email.trim(), password);
      if (res.status !== "success" || !res.user) throw new Error(res.message ?? "Login failed");
      const token = typeof res.user.user_token === "string" ? res.user.user_token : null;
      setStoredSession({ email: email.trim(), userToken: token ?? undefined });
      navigate({ to: "/panel" });
    } catch (e) {
      setMessage({ kind: "error", text: e instanceof Error ? e.message : "Login failed" });
    } finally {
      setBusy(false);
    }
  };

  const handleRegister = async () => {
    setBusy(true);
    setMessage(null);
    try {
      const res = await registerWithPassword(email.trim(), password);
      if (res.status !== "success") throw new Error(res.message ?? "Registration failed");
      setMessage({ kind: "success", text: "Account created! You can now log in." });
      setStep("login");
      setPassword("");
    } catch (e) {
      setMessage({ kind: "error", text: e instanceof Error ? e.message : "Registration failed" });
    } finally {
      setBusy(false);
    }
  };

  const handleForgot = async () => {
    setBusy(true);
    setMessage(null);
    try {
      const res = await requestPasswordReset(email.trim());
      if (res.status !== "success") throw new Error(res.message ?? "Failed to send reset code");
      setStep("reset");
      setMessage({ kind: "success", text: "Reset code sent to your email." });
    } catch (e) {
      setMessage({ kind: "error", text: e instanceof Error ? e.message : "Failed to send reset code" });
    } finally {
      setBusy(false);
    }
  };

  const handleReset = async () => {
    setBusy(true);
    setMessage(null);
    try {
      const res = await resetPassword(email.trim(), code.trim(), newPassword);
      if (res.status !== "success") throw new Error(res.message ?? "Failed to reset password");
      setMessage({ kind: "success", text: "Password reset successful! Please log in." });
      setStep("login");
      setPassword("");
      setNewPassword("");
      setCode("");
    } catch (e) {
      setMessage({ kind: "error", text: e instanceof Error ? e.message : "Failed to reset password" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <WinterBackdrop />
      <SoulAINavbar mode="page" />
      <main className="relative z-10 overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <Container className="relative">
          <div className="grid lg:grid-cols-[1.15fr_0.95fr] gap-8 lg:gap-12 items-center">
            {/* Left Showcase Column — fills screen cleanly with Stake tools & Xmas Sale */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="hidden lg:flex flex-col gap-6"
            >
              <div className="flex items-center gap-3">
                <div className="size-12 overflow-hidden rounded-xl border border-white/15 bg-[#07080c] p-1 shadow-[0_0_24px_rgba(225,29,72,0.22)]">
                  <img src={soulaiSantaLogo} alt="SoulAI Logo" className="h-full w-full object-contain" />
                </div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-rose-200">
                  <Sparkles className="size-3.5 text-rose-300" />
                  Christmas Sale • Up to 35% OFF
                </div>
              </div>

              <div>
                <h1 className="text-4xl xl:text-5xl font-extrabold leading-[1.05] tracking-tight text-white">
                  Access your <span className="text-accent-gradient">Stake Panel.</span>
                </h1>
                <p className="mt-3 text-sm xl:text-base text-slate-300/90 max-w-lg leading-relaxed">
                  Launch Mines, Crash, Blackjack, and Moles predictors, manage your extension scripts, and track active subscriptions in one place.
                </p>
              </div>

              {/* 2x2 Stake Originals Preview Grid */}
              <div className="grid grid-cols-2 gap-3">
                {PREVIEW_TOOLS.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#08090d]/90 p-3 backdrop-blur-xl"
                  >
                    <img
                      src={tool.image}
                      alt={tool.name}
                      className="w-12 aspect-[3/4] shrink-0 rounded-xl object-cover ring-1 ring-white/15"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white truncate">{tool.name}</div>
                      <div className="text-xs text-rose-300/90 mt-0.5">{tool.tag}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick metrics + links */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#08090d]/85 px-5 py-4">
                <div>
                  <div className="text-lg font-bold text-white tabular-nums">500+</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400">Active Users</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-white tabular-nums">98.7%</div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400">Accuracy</div>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    to="/stake-tools"
                    className="rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:border-white/30 transition-colors"
                  >
                    View Xmas Plans
                  </Link>
                  <a
                    href="https://t.me/oglibe"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500/15 border border-rose-500/35 px-3.5 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/25 transition-colors"
                  >
                    <Send className="size-3" />
                    Support
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right Auth Card */}
            <div className="w-full max-w-md mx-auto lg:max-w-none">
              <div className="lg:hidden mb-5 flex items-center gap-3">
                <div className="size-10 overflow-hidden rounded-xl border border-white/12 bg-[#07080c] p-1">
                  <img src={soulaiSantaLogo} alt="SoulAI Logo" className="h-full w-full object-contain" />
                </div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-200">
                  User Panel • Xmas Sale Live
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-white/12 bg-[#090b10]/95 backdrop-blur-2xl p-5 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_64px_-20px_rgba(0,0,0,0.95)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_at_top,rgba(225,29,72,0.16),transparent_70%)]"
                />

                <div className="relative z-10">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {step === "login" ? "Welcome back" : step === "register" ? "Create an account" : "Reset password"}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
                    {step === "login"
                      ? "Sign in with your email and password to open your dashboard."
                      : step === "register"
                        ? "Register a new account to access predictors & free trials."
                        : "Enter the verification code sent to your email."}
                  </p>

                  {(step === "login" || step === "register") && (
                    <div className="mt-5 mb-5 flex p-1 bg-[#050608] border border-white/[0.08] rounded-xl relative">
                      <button
                        onClick={() => { setStep("login"); setMessage(null); }}
                        className={cn(
                          "relative z-10 min-h-0 flex-1 py-2 text-sm font-semibold transition-all",
                          step === "login" ? "text-white" : "text-slate-400 hover:text-white"
                        )}
                      >
                        {step === "login" && (
                          <motion.div
                            layoutId="activeTab"
                            className="absolute inset-0 bg-accent rounded-lg -z-10 shadow-[0_4px_14px_rgba(225,29,72,0.4)]"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                          />
                        )}
                        Login
                      </button>
                      <button
                        onClick={() => { setStep("register"); setMessage(null); }}
                        className={cn(
                          "relative z-10 min-h-0 flex-1 py-2 text-sm font-semibold transition-all",
                          step === "register" ? "text-white" : "text-slate-400 hover:text-white"
                        )}
                      >
                        {step === "register" && (
                          <motion.div
                            layoutId="activeTab"
                            className="absolute inset-0 bg-accent rounded-lg -z-10 shadow-[0_4px_14px_rgba(225,29,72,0.4)]"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                          />
                        )}
                        Register
                      </button>
                    </div>
                  )}

                  <AnimatePresence mode="wait">
                    {(step === "login" || step === "register" || step === "forgot") ? (
                      <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4 mt-4"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                            <Mail className="size-4 text-rose-400" />
                            Email
                          </div>
                          <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            autoComplete="email"
                            placeholder="you@email.com"
                            className="w-full rounded-xl border border-white/10 bg-[#050608]/90 px-4 py-3 text-sm sm:text-base outline-none focus:border-rose-500/60 focus:ring-2 focus:ring-rose-500/20"
                          />
                        </div>

                        {(step === "login" || step === "register") && (
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                                <Lock className="size-4 text-rose-400" />
                                Password
                              </div>
                              {step === "login" && (
                                <button
                                  onClick={() => { setStep("forgot"); setMessage(null); }}
                                  className="min-h-0 text-xs text-rose-300 hover:text-rose-200 hover:underline"
                                >
                                  Forgot password?
                                </button>
                              )}
                            </div>
                            <input
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              type="password"
                              placeholder="••••••••"
                              className="w-full rounded-xl border border-white/10 bg-[#050608]/90 px-4 py-3 text-sm sm:text-base outline-none focus:border-rose-500/60 focus:ring-2 focus:ring-rose-500/20"
                            />
                          </div>
                        )}

                        {message && (
                          <div
                            className={cn(
                              "rounded-xl border px-4 py-3 text-xs sm:text-sm",
                              message.kind === "error"
                                ? "border-red-500/30 bg-red-500/10 text-red-200"
                                : "border-rose-500/30 bg-rose-500/10 text-foreground",
                            )}
                          >
                            {message.text}
                          </div>
                        )}

                        <button
                          disabled={busy || (step === "login" ? !canSubmitLogin : step === "register" ? !canSubmitRegister : !canSubmitForgot)}
                          onClick={step === "login" ? handleLogin : step === "register" ? handleRegister : handleForgot}
                          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white shadow-[0_6px_24px_-6px_rgba(225,29,72,0.55)] transition-all hover:bg-rose-500 hover:shadow-[0_0_28px_var(--glow)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {step === "login" ? "Login to Dashboard" : step === "register" ? "Create Account" : "Send Reset Code"} <ArrowRight className="size-4" />
                        </button>

                        {step === "forgot" && (
                          <div className="mt-3 text-center">
                            <button
                              onClick={() => { setStep("login"); setMessage(null); }}
                              className="text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                            >
                              Back to Login
                            </button>
                          </div>
                        )}
                      </motion.div>
                    ) : step === "reset" ? (
                      <motion.div
                        key="reset"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4 mt-4"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-2 text-sm font-semibold">
                            <ShieldCheck className="size-4 text-rose-400" />
                            Enter reset code
                          </div>
                          <button
                            onClick={() => {
                              setStep("forgot");
                              setCode("");
                              setMessage(null);
                            }}
                            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                          >
                            Change email
                          </button>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-[#050608]/90 px-4 py-4">
                          <div className="text-xs text-muted-foreground">Sent to</div>
                          <div className="mt-1 text-sm font-semibold">{email}</div>
                          <div className="mt-4 flex justify-center">
                            <InputOTP
                              value={code}
                              onChange={setCode}
                              maxLength={6}
                              inputMode="numeric"
                              autoFocus
                            >
                              <InputOTPGroup className="gap-1 sm:gap-2">
                                {Array.from({ length: 6 }).map((_, idx) => (
                                  <InputOTPSlot
                                    key={idx}
                                    index={idx}
                                    className="h-10 w-9 sm:h-11 sm:w-11 rounded-xl border border-white/15 bg-[#0b0d13] text-base"
                                  />
                                ))}
                              </InputOTPGroup>
                            </InputOTP>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                            <Lock className="size-4 text-rose-400" />
                            New Password
                          </div>
                          <input
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            type="password"
                            placeholder="••••••••"
                            className="w-full rounded-xl border border-white/10 bg-[#050608]/90 px-4 py-3 text-sm sm:text-base outline-none focus:border-rose-500/60 focus:ring-2 focus:ring-rose-500/20"
                          />
                        </div>

                        {message && (
                          <div
                            className={cn(
                              "rounded-xl border px-4 py-3 text-xs sm:text-sm",
                              message.kind === "error"
                                ? "border-red-500/30 bg-red-500/10 text-red-200"
                                : "border-rose-500/30 bg-rose-500/10 text-foreground",
                            )}
                          >
                            {message.text}
                          </div>
                        )}

                        <button
                          disabled={!canSubmitReset || busy}
                          onClick={handleReset}
                          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white shadow-[0_6px_24px_-6px_rgba(225,29,72,0.55)] transition-all hover:bg-rose-500 hover:shadow-[0_0_28px_var(--glow)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Set New Password <ArrowRight className="size-4" />
                        </button>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </main>
      <SoulAIFooter />
    </div>
  );
}
