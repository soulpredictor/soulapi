import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Brain, RefreshCcw, Shield, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  crashPredict,
  getExtensionToken,
  getPrediction,
  getStoredSession,
  stakeGameData,
  trackPredictionUsage,
  userLogin,
  type CrashPredictResult,
  type SoulSession,
  type SoulUser,
} from "@/lib/soulpredictor";
import PredictorLayout from "./PredictorLayout";
import { STAKE_ORIGINALS_MEDIA } from "@/components/soulai/stakeGames";

const STAKE_TOKEN_STORAGE_KEY = "soulai_stake_api_token";

type ConnectionState = "disconnected" | "connecting" | "connected";

type CrashPredictionFromExtension = {
  game_type?: "crash";
  predictions?: CrashPredictResult["predictions"];
  historical_data?: CrashPredictResult["historical_data"];
};

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export default function CrashPredictor() {
  const [session] = useState<SoulSession>(() => getStoredSession());
  const [stakeToken, setStakeToken] = useState(() => {
    if (typeof window === "undefined") return "";
    return window.localStorage.getItem(STAKE_TOKEN_STORAGE_KEY) ?? "";
  });

  const [connection, setConnection] = useState<ConnectionState>("disconnected");
  const [statusText, setStatusText] = useState("Not connected");
  const [connectedUsername, setConnectedUsername] = useState<string>("");

  const [safePrediction, setSafePrediction] = useState<number | null>(null);
  const [mediumPrediction, setMediumPrediction] = useState<number | null>(null);
  const [crashPoints, setCrashPoints] = useState<number[]>([]);
  const [displayPrediction, setDisplayPrediction] = useState(0);

  const [isAutoFetchActive, setIsAutoFetchActive] = useState(false);
  const [isFetching, setIsFetching] = useState(false);

  const autoFetchRef = useRef<number | null>(null);
  const tokenPollRef = useRef<number | null>(null);
  const animRef = useRef<number | null>(null);

  const lastLatestCrashPointRef = useRef<number | null>(null);
  const lastCrashPointsCountRef = useRef<number | null>(null);
  const lastPredictionValueRef = useRef<number | null>(null);

  const loginQuery = useQuery({
    queryKey: ["soulpredictor-user-login", session.email, session.userToken],
    queryFn: () => userLogin(session),
    enabled: !!session.email || !!session.userToken,
    retry: false,
    staleTime: 30_000,
  });

  const user = (loginQuery.data?.user ?? undefined) as SoulUser | undefined;
  const planActive = user?.plan_active === true || user?.plan_active === "true";
  const accessEnabled = (user as any)?.crash_access_enabled === true;
  const canUse = planActive && accessEnabled;

  const username = useMemo(() => user?.username || user?.email || session.email || "", [session.email, user?.email, user?.username]);

  const clearTimers = useCallback(() => {
    if (autoFetchRef.current) window.clearInterval(autoFetchRef.current);
    if (tokenPollRef.current) window.clearInterval(tokenPollRef.current);
    if (animRef.current) window.clearTimeout(animRef.current);
    autoFetchRef.current = null;
    tokenPollRef.current = null;
    animRef.current = null;
  }, []);

  const stopAutoFetch = useCallback(() => {
    if (autoFetchRef.current) window.clearInterval(autoFetchRef.current);
    autoFetchRef.current = null;
    setIsAutoFetchActive(false);
  }, []);

  const animateTo = useCallback((target: number) => {
    if (animRef.current) window.clearTimeout(animRef.current);
    const start = performance.now();
    const durationMs = 900;
    const from = 0;
    const to = clamp(target, 0, 1000);

    const tick = () => {
      const t = clamp((performance.now() - start) / durationMs, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = from + (to - from) * eased;
      setDisplayPrediction(Number(v.toFixed(2)));
      if (t < 1) {
        animRef.current = window.setTimeout(tick, 16);
      }
    };

    tick();
  }, []);

  const handleCrashPredictionResponse = useCallback(
    async (data: CrashPredictResult, forceUpdate: boolean) => {
      if (data?.status !== "success" || !data?.predictions) return;
      const points = data.historical_data?.crash_points ?? [];
      const latest = typeof points[0] === "number" ? points[0] : null;
      const count = points.length;
      const changed = latest !== lastLatestCrashPointRef.current || count !== lastCrashPointsCountRef.current;

      lastLatestCrashPointRef.current = latest;
      lastCrashPointsCountRef.current = count;

      const newSafe = data.predictions.safe_prediction;
      const newMedium = data.predictions.medium_prediction;
      if (typeof newSafe !== "number" || typeof newMedium !== "number") return;

      if (!forceUpdate && !changed && lastPredictionValueRef.current !== null) return;

      lastPredictionValueRef.current = newSafe;
      setSafePrediction(newSafe);
      setMediumPrediction(newMedium);
      setCrashPoints(points.slice(0, 20));
      animateTo(newSafe);
      setStatusText("Prediction updated");

      if (username) {
        trackPredictionUsage({ username, email: user?.email, type: "crash" }).catch(() => {});
      }
    },
    [animateTo, user?.email, username]
  );

  const generateCrashPrediction = useCallback(
    async (forceUpdate: boolean) => {
      const token = stakeToken.trim();
      if (!token || connection !== "connected") return;

      try {
        const cached = await getPrediction(token);
        if (cached?.status === "success") {
          const p = (cached.prediction ?? undefined) as CrashPredictionFromExtension | undefined;
          if (p?.game_type === "crash" && p?.predictions) {
            await handleCrashPredictionResponse(
              {
                status: "success",
                predictions: p.predictions,
                historical_data: p.historical_data,
              },
              forceUpdate
            );
            return;
          }
        }
      } catch {
        return;
      }

      try {
        const direct = await crashPredict(token);
        await handleCrashPredictionResponse(direct, forceUpdate);
      } catch {
        setStatusText("Prediction failed");
      }
    },
    [connection, crashPredict, getPrediction, handleCrashPredictionResponse, stakeToken]
  );

  const connect = useCallback(async () => {
    const token = stakeToken.trim();
    if (!token || !canUse) return;

    setConnection("connecting");
    setStatusText("Connecting…");

    try {
      const data = await stakeGameData(token);
      const userData = data?.game_data?.user ?? undefined;
      const extractedUsername = (userData?.name || userData?.username || "") as string;
      setConnectedUsername(extractedUsername);
      setConnection("connected");
      setStatusText("Connected");

      if (username) {
        trackPredictionUsage({ username, email: user?.email, type: "crash" }).catch(() => {});
      }

      setIsAutoFetchActive(true);
    } catch {
      setConnection("disconnected");
      setStatusText("Connection failed");
    }
  }, [canUse, stakeToken, user?.email, username]);

  const disconnect = useCallback(() => {
    stopAutoFetch();
    clearTimers();
    setConnection("disconnected");
    setStatusText("Not connected");
    setConnectedUsername("");
    setSafePrediction(null);
    setMediumPrediction(null);
    setCrashPoints([]);
    setDisplayPrediction(0);
    setIsFetching(false);

    lastLatestCrashPointRef.current = null;
    lastCrashPointsCountRef.current = null;
    lastPredictionValueRef.current = null;
  }, [clearTimers, stopAutoFetch]);

  const toggleAutoFetch = useCallback(() => {
    if (connection !== "connected") return;
    if (isAutoFetchActive) {
      stopAutoFetch();
      return;
    }
    setIsAutoFetchActive(true);
  }, [connection, isAutoFetchActive, stopAutoFetch]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STAKE_TOKEN_STORAGE_KEY, stakeToken);
  }, [stakeToken]);

  useEffect(() => {
    if (connection !== "connected") return;
    if (!isAutoFetchActive) return;

    if (autoFetchRef.current) window.clearInterval(autoFetchRef.current);
    generateCrashPrediction(false).catch(() => {});
    autoFetchRef.current = window.setInterval(() => {
      generateCrashPrediction(false).catch(() => {});
    }, 3000);

    return () => {
      if (autoFetchRef.current) window.clearInterval(autoFetchRef.current);
      autoFetchRef.current = null;
    };
  }, [connection, generateCrashPrediction, isAutoFetchActive]);

  useEffect(() => {
    if (!canUse) return;
    if (stakeToken.trim()) return;
    if (tokenPollRef.current) return;

    tokenPollRef.current = window.setInterval(async () => {
      try {
        const data = await getExtensionToken();
        if (data?.connected && data?.token) setStakeToken(data.token);
      } catch {
        return;
      }
    }, 2000);

    return () => {
      if (tokenPollRef.current) window.clearInterval(tokenPollRef.current);
      tokenPollRef.current = null;
    };
  }, [canUse, stakeToken]);

  useEffect(() => {
    if (!isAutoFetchActive) stopAutoFetch();
  }, [isAutoFetchActive, stopAutoFetch]);

  useEffect(() => {
    return () => disconnect();
  }, [disconnect]);

  const statusBadge = useMemo(() => {
    if (!canUse) return { label: "Access Required", active: false };
    if (connection === "connected") return { label: "Connected", active: true };
    if (connection === "connecting") return { label: "Connecting", active: true };
    return { label: "Disconnected", active: false };
  }, [canUse, connection]);

  const statusLightClass = useMemo(() => {
    if (connection === "connected") return "bg-rose-400 shadow-[0_0_12px_var(--glow)]";
    if (connection === "connecting") return "bg-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.6)]";
    return "bg-red-200/60";
  }, [connection]);

  return (
    <PredictorLayout
      title="Crash"
      subtitle="Automated Prediction"
      gameImage={STAKE_ORIGINALS_MEDIA.crash}
      statusBadge={statusBadge}
      loading={loginQuery.isLoading || loginQuery.isFetching}
      infoCards={[
        { label: "Status", value: statusText, icon: <Zap className="size-3" /> },
        { label: "Safe", value: safePrediction !== null ? `${safePrediction.toFixed(2)}x` : "—", icon: <Shield className="size-3" /> },
        { label: "Medium", value: mediumPrediction !== null ? `${mediumPrediction.toFixed(2)}x` : "—", icon: <Shield className="size-3" /> },
        { label: "Auto", value: isAutoFetchActive ? "On" : "Off", icon: <RefreshCcw className="size-3" /> },
      ]}
    >
      <div className="grid gap-4 lg:grid-cols-[0.85fr_1.35fr] items-start">
        <div className="rounded-xl border border-white/[0.08] bg-[#0b0d13]/85 backdrop-blur-xl p-4 sm:p-5 shadow-elegant order-2 lg:order-1">
          <h2 className="text-base font-semibold mb-3">Connection</h2>

          {!canUse && (
            <div className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs sm:text-sm text-amber-200">
              You need an active subscription and crash access enabled to use this predictor.
              <a href="/panel" className="ml-2 underline hover:text-amber-100">
                Go to panel
              </a>
            </div>
          )}

          <div className="space-y-2.5">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Stake API Token</label>
              <input
                value={stakeToken}
                onChange={(e) => setStakeToken(e.target.value)}
                placeholder="Paste your Stake API token"
                autoComplete="off"
                spellCheck={false}
                disabled={!canUse || connection === "connecting"}
                className={cn(
                  "w-full h-10 rounded-xl px-3.5 text-sm",
                  "bg-background/40 border border-border outline-none",
                  "focus:border-white/20 focus:ring-2 focus:ring-accent/20",
                  (!canUse || connection === "connecting") && "opacity-60"
                )}
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border bg-background/20 px-3.5 py-2.5">
              <div className="flex items-center gap-2.5">
                <span className={cn("size-2.5 rounded-full", statusLightClass)} />
                <div className="text-sm font-semibold">{connection === "connected" ? "Connected" : connection === "connecting" ? "Connecting" : "Not connected"}</div>
              </div>
              <div className="text-xs text-muted-foreground">{connectedUsername ? `@${connectedUsername}` : ""}</div>
            </div>

            <button
              onClick={connection === "connected" ? disconnect : connect}
              disabled={!canUse || !stakeToken.trim() || connection === "connecting"}
              className={cn(
                "w-full py-2.5 rounded-xl text-sm font-bold uppercase tracking-wider transition-all",
                connection === "connected"
                  ? "bg-red-500/10 border border-red-500/30 text-red-200 hover:border-red-500/50 active:scale-[0.98]"
                  : "bg-accent text-accent-foreground hover:bg-rose-500 hover:shadow-[0_0_30px_var(--glow)] active:scale-[0.98]",
                (!canUse || !stakeToken.trim() || connection === "connecting") && "opacity-60 cursor-not-allowed"
              )}
            >
              {connection === "connected" ? "Disconnect" : connection === "connecting" ? "Connecting…" : "Connect"}
            </button>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                onClick={toggleAutoFetch}
                disabled={connection !== "connected"}
                className={cn(
                  "w-full py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-border bg-surface/50 hover:border-white/20 transition-all active:scale-[0.98]",
                  connection !== "connected" && "opacity-60 cursor-not-allowed",
                  isAutoFetchActive && "border-rose-500/40 bg-rose-500/10 text-rose-300"
                )}
              >
                {isAutoFetchActive ? "Stop Auto" : "Auto Fetch"}
              </button>

              <button
                onClick={async () => {
                  if (connection !== "connected") return;
                  setIsFetching(true);
                  lastPredictionValueRef.current = null;
                  await generateCrashPrediction(true);
                  setIsFetching(false);
                }}
                disabled={connection !== "connected" || isFetching}
                className={cn(
                  "w-full py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-border bg-surface/50 hover:border-white/20 transition-all active:scale-[0.98]",
                  (connection !== "connected" || isFetching) && "opacity-60 cursor-not-allowed"
                )}
              >
                {isFetching ? (
                  <span className="inline-flex items-center gap-2">
                    <RefreshCcw className="size-3.5 animate-spin" />
                    Predicting…
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <Brain className="size-3.5" />
                    Predict Now
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Compact How it works */}
          <div className="mt-3.5 rounded-xl border border-border bg-background/20 p-3 space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">How it works</p>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {[
                { step: "1", text: "Paste your Stake API token and click Connect." },
                { step: "2", text: "Auto Fetch refreshes predictions every 3s." },
                { step: "3", text: "Cash out before the predicted multiplier." },
              ].map(({ step, text }) => (
                <li key={step} className="flex items-start gap-2">
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-[10px] font-bold text-rose-300">
                    {step}
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#0b0d13]/85 backdrop-blur-xl p-4 sm:p-5 shadow-elegant order-1 lg:order-2">
          <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#06080d]/80 p-4">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, rgba(225,29,72,0.12), transparent 60%), radial-gradient(circle at 80% 80%, rgba(186,230,253,0.08), transparent 50%)",
              }}
            />

            <div className="relative flex flex-col gap-3">
              {/* Header */}
              <div className="flex items-center justify-between gap-4">
                <div className="text-sm font-semibold">Live Prediction</div>
                <div className="text-xs text-muted-foreground">Latest 20 rounds</div>
              </div>

              {/* ── Horizontal row: Hero Prediction + Safe Play + Medium Play ── */}
              <div className="grid gap-3 md:grid-cols-[1.35fr_1fr_1fr]">
                <div className="relative flex flex-col items-center justify-center rounded-xl border border-rose-500/25 bg-[#090b10]/90 px-4 py-4 overflow-hidden">
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="size-32 rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.20),transparent_70%)] blur-2xl" />
                  </div>
                  <div className="relative text-center">
                    <div className="text-[2.75rem] md:text-[3.4rem] font-bold font-mono tabular-nums leading-none text-rose-400 drop-shadow-[0_0_20px_rgba(225,29,72,0.45)]">
                      {displayPrediction.toFixed(2)}x
                    </div>
                    <div className="mt-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/25 text-[10px] font-semibold text-rose-300 uppercase tracking-wider">
                        ❄ Safe suggestion
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-sky-400/25 bg-sky-500/10 p-3.5">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-sky-300/80">Safe Play</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">1.00x – 1.60x</div>
                  </div>
                  <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-sky-200">
                    {safePrediction !== null ? `${safePrediction.toFixed(2)}x` : "—"}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-amber-300/80">Medium Play</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">1.60x – 2.10x</div>
                  </div>
                  <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-amber-200">
                    {mediumPrediction !== null ? `${mediumPrediction.toFixed(2)}x` : "—"}
                  </div>
                </div>
              </div>

              {/* ── Round History ── */}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Round History</p>
                <div className="rounded-xl border border-white/[0.08] bg-[#06080d]/70 p-2.5 flex flex-wrap gap-1.5 max-h-[68px] overflow-y-auto">
                  {crashPoints.length === 0 ? (
                    <div className="w-full flex items-center justify-center py-1 text-xs text-muted-foreground">
                      {connection !== "connected" ? "Connect to see history" : "Waiting for round data…"}
                    </div>
                  ) : (
                    crashPoints.map((p, idx) => {
                      const v = Number(p);
                      const tier = v >= 2.0 ? "high" : v >= 1.5 ? "medium" : "low";
                      return (
                        <span
                          key={`${idx}-${v}`}
                          className={cn(
                            "px-2 py-0.5 rounded-md font-mono text-[11px] font-semibold border tabular-nums",
                            tier === "high" && "bg-sky-500/15 border-sky-400/30 text-sky-200",
                            tier === "medium" && "bg-amber-500/10 border-amber-500/30 text-amber-200",
                            tier === "low" && "bg-rose-500/10 border-rose-500/30 text-rose-200"
                          )}
                        >
                          {v.toFixed(2)}x
                        </span>
                      );
                    })
                  )}
                </div>
              </div>

              {/* ── Compact Strategy Notes ── */}
              <div className="rounded-xl border border-white/[0.08] bg-[#06080d]/70 p-3 grid sm:grid-cols-2 gap-2.5 text-xs text-muted-foreground">
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-[10px] font-bold text-rose-300">1</span>
                  <span>Cash out <strong className="text-rose-300">before</strong> the Safe Play multiplier to lock profit.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-[10px] font-bold text-sky-300">2</span>
                  <span>Use <strong className="text-sky-200">Safe Play</strong> after low crashes; Medium after 2+ high rounds.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PredictorLayout>
  );
}
