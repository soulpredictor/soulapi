import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { buildSeoHead } from "@/lib/seo";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, RefreshCcw, Shield, Ticket, Crown, Activity, CalendarDays, Spade } from "lucide-react";
import { SoulAIFooter, SoulAINavbar } from "@/components/soulai/SoulAIChrome";
import { WinterBackdrop } from "@/components/soulai/WinterTheme";
import { STAKE_ORIGINALS_MEDIA } from "@/components/soulai/stakeGames";
import soulaiSantaLogo from "@/assets/soulai-santa-tree-logo.jpg";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Skeleton } from "boneyard-js/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  clearStoredSession,
  createUserTicket,
  getClientInfo,
  getStoredSession,
  requestPredictorAccess,
  replyUserTicket,
  userAssets,
  userLogin,
  userStats,
  userTickets,
  type SoulSession,
  type SoulTicket,
  type SoulUser,
} from "@/lib/soulpredictor";

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-6 lg:px-10 ${className}`}>{children}</div>;
}

export const Route = createFileRoute("/panel")({
  component: PanelPage,
  head: () =>
    buildSeoHead({
      title: "Stake Dashboard — SoulAI Panel",
      description: "Manage your SoulAI subscription, extension tokens, support tickets, and launch Stake AI predictors.",
      path: "/panel",
      noIndex: true,
    }),
});

function formatMaybeDate(v: unknown) {
  if (typeof v !== "string" || !v) return null;
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return v;
  return d.toLocaleString();
}

function toBooleanish(v: unknown) {
  if (v === true) return true;
  if (v === false) return false;
  if (typeof v === "string") {
    const s = v.trim().toLowerCase();
    if (s === "true" || s === "1" || s === "yes") return true;
    if (s === "false" || s === "0" || s === "no") return false;
  }
  if (typeof v === "number") return v !== 0;
  return false;
}

function formatTicketTime(v: unknown) {
  if (typeof v !== "string" || !v) return "";
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return v;
  return d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

function toUsername(user: SoulUser | undefined, session: SoulSession) {
  const u = user?.username;
  if (typeof u === "string" && u.trim()) return u;
  if (typeof user?.email === "string" && user.email.trim()) return user.email;
  if (typeof session.email === "string" && session.email.trim()) return session.email;
  return null;
}

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0b0d13]/85 backdrop-blur-xl p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">{label}</div>
      <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-gradient">{value}</div>
    </div>
  );
}

function PanelPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [hydrated, setHydrated] = useState(false);
  const [session, setSession] = useState<SoulSession>(() => getStoredSession());

  useEffect(() => {
    setHydrated(true);
    setSession(getStoredSession());
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (!session.email && !session.userToken) navigate({ to: "/login" });
  }, [hydrated, session.email, session.userToken, navigate]);

  const loginQuery = useQuery({
    queryKey: ["soulpredictor-user-login", session.email, session.userToken],
    queryFn: () => userLogin(session),
    enabled: hydrated && (!!session.email || !!session.userToken),
    retry: false,
    staleTime: 20_000,
  });

  useEffect(() => {
    if (!hydrated) return;
    if (loginQuery.isError) {
      clearStoredSession();
      navigate({ to: "/login" });
      return;
    }
    const res = loginQuery.data;
    if (!res) return;
    if (res.status !== "success" || !res.user) {
      clearStoredSession();
      navigate({ to: "/login" });
    }
  }, [hydrated, loginQuery.data, loginQuery.isError, navigate]);

  const user = (loginQuery.data?.user ?? undefined) as SoulUser | undefined;
  const username = useMemo(() => toUsername(user, session), [user, session]);

  const statsQuery = useQuery({
    queryKey: ["soulpredictor-user-stats", username],
    queryFn: () => userStats(username as string),
    enabled: hydrated && !!username,
    retry: false,
    staleTime: 15_000,
  });

  const assetsQuery = useQuery({
    queryKey: ["soulpredictor-user-assets", session.email],
    queryFn: () => userAssets(session.email as string),
    enabled: hydrated && !!session.email,
    retry: false,
    staleTime: 30_000,
  });

  const ticketsQuery = useQuery({
    queryKey: ["soulpredictor-user-tickets", username],
    queryFn: () => userTickets(username as string),
    enabled: hydrated && !!username,
    retry: false,
    staleTime: 10_000,
  });

  const createTicketMutation = useMutation({
    mutationFn: (args: { subject: string; message: string }) =>
      createUserTicket({
        username: username as string,
        subject: args.subject,
        message: args.message,
        client_info: getClientInfo(),
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["soulpredictor-user-tickets", username] });
    },
  });

  const replyTicketMutation = useMutation({
    mutationFn: (args: { ticketId: string | number; message: string }) =>
      replyUserTicket({
        ticket_id: args.ticketId,
        sender: "user",
        message: args.message,
        username: username as string,
        client_info: getClientInfo(),
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["soulpredictor-user-tickets", username] });
    },
  });

  const predictorAccessMutation = useMutation({
    mutationFn: (args: { predictor_type: string; request_message: string }) =>
      requestPredictorAccess({
        username: username as string,
        predictor_type: args.predictor_type,
        request_message: args.request_message,
      }),
  });

  const stats = statsQuery.data?.stats ?? {};
  const tickets = ticketsQuery.data?.tickets ?? [];

  const logout = () => {
    clearStoredSession();
    navigate({ to: "/login" });
  };

  const refresh = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["soulpredictor-user-login"] }),
      queryClient.invalidateQueries({ queryKey: ["soulpredictor-user-stats"] }),
      queryClient.invalidateQueries({ queryKey: ["soulpredictor-user-assets"] }),
      queryClient.invalidateQueries({ queryKey: ["soulpredictor-user-tickets"] }),
    ]);
    setSession(getStoredSession());
  };



  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <WinterBackdrop />
      <SoulAINavbar mode="page" />
      <main className="relative z-10 overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
        <Skeleton name="panel-dashboard" loading={!hydrated || loginQuery.isLoading || loginQuery.isFetching}>
          <Container className="relative">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-500/30 bg-gradient-to-r from-rose-950/35 via-[#0b0d13] to-rose-950/20 px-4 py-2.5">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                <span className="rounded-md bg-rose-500/20 border border-rose-500/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-200">
                  Xmas Sale
                </span>
                <span>
                  Up to <strong className="text-white">35% OFF</strong> Diamond &amp; Obsidian upgrades — Diamond ₹349 / 12.99€
                </span>
              </div>
              <Link
                to="/stake-tools"
                className="text-xs font-semibold text-rose-300 underline underline-offset-4 hover:text-white"
              >
                Upgrade Plan →
              </Link>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                  Stake <span className="text-gradient">Dashboard</span>
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  Launch predictors, manage your active plan, and open support tickets.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://t.me/oglibe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-[#0b0d13]/85 px-4 py-2 text-xs sm:text-sm font-semibold hover:border-white/25 transition-all"
                >
                  Support <ArrowUpRight className="size-3.5" />
                </a>
                <button
                  onClick={refresh}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-[#0b0d13]/85 px-4 py-2 text-xs sm:text-sm font-semibold hover:border-white/25 transition-all"
                >
                  <RefreshCcw className="size-3.5" />
                  Refresh
                </button>
                <button
                  onClick={logout}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-rose-500 hover:shadow-[0_0_24px_var(--glow)] transition-all"
                >
                  Logout <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Redesigned Top Workspace: Account Summary + 1-Click Quick-Launch Predictors */}
            <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="rounded-xl border border-white/10 bg-[#090b10]/90 backdrop-blur-2xl p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] relative overflow-hidden flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="relative shrink-0 size-16 sm:size-20 rounded-xl border border-rose-500/30 bg-[#050608] flex items-center justify-center overflow-hidden shadow-[0_0_20px_rgba(225,29,72,0.18)]">
                    <img src={soulaiSantaLogo} alt="SoulAI Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.05] border border-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                        <span className="size-1.5 rounded-full bg-rose-400" />
                        Account
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Sync: {statsQuery.isFetching || assetsQuery.isFetching ? "Updating…" : "Ready"}
                      </span>
                    </div>
                    <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-white truncate">
                      Welcome, {username?.split("@")[0] ?? "User"}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 truncate">{session.email ?? "No email provided"}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {(() => {
                    const planActive = toBooleanish((user as any)?.plan_active);
                    const planName = (user as any)?.subscription_plan_name ?? (user as any)?.subscription_plan ?? "None";
                    const expires = formatMaybeDate((user as any)?.plan_expires_at) ?? "Never";
                    return (
                      <>
                        <div className="rounded-xl border border-white/[0.08] bg-[#050608]/80 px-3.5 py-2.5">
                          <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                            <Crown className="size-3 text-rose-400" /> Plan
                          </div>
                          <div className="mt-1 text-sm sm:text-base font-bold text-white capitalize truncate">{planName}</div>
                        </div>
                        <div className="rounded-xl border border-white/[0.08] bg-[#050608]/80 px-3.5 py-2.5">
                          <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                            <Activity className="size-3 text-sky-300" /> Status
                          </div>
                          <div className="mt-1">
                            <span
                              className={cn(
                                "inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border",
                                planActive ? "bg-rose-500/15 border-rose-500/35 text-rose-300" : "bg-red-500/10 border-red-500/30 text-red-300"
                              )}
                            >
                              {planActive ? "Active" : "Inactive"}
                            </span>
                          </div>
                        </div>
                        <div className="rounded-xl border border-white/[0.08] bg-[#050608]/80 px-3.5 py-2.5">
                          <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                            <CalendarDays className="size-3 text-amber-300" /> Expires
                          </div>
                          <div className="mt-1 text-xs sm:text-sm font-semibold text-white truncate">{expires}</div>
                        </div>
                      </>
                    );
                  })()}
                </div>

                {loginQuery.data?.status !== "success" && !(loginQuery.isLoading || loginQuery.isFetching) && (
                  <div className="text-xs text-red-200">Session error: {loginQuery.data?.message ?? "Invalid session"}</div>
                )}
              </motion.div>

              {/* Direct 1-Click Quick-Launch Predictors */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="rounded-xl border border-white/10 bg-[#090b10]/90 backdrop-blur-2xl p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Shield className="size-4 text-rose-400" />
                    Quick Launch
                  </div>
                  <span className="text-[11px] text-slate-400">Your Predictors</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      { id: "mines", title: "Mines", image: STAKE_ORIGINALS_MEDIA.mines, requiresPlan: true },
                      { id: "crash", title: "Crash", image: STAKE_ORIGINALS_MEDIA.crash, requiresPlan: false },
                      { id: "blackjack", title: "Blackjack", image: STAKE_ORIGINALS_MEDIA.blackjack, requiresPlan: true },
                      { id: "moles", title: "Moles", image: STAKE_ORIGINALS_MEDIA.moles, requiresPlan: false },
                    ] as const
                  ).map((mod) => {
                    const userPlanActive = toBooleanish((user as any)?.plan_active);
                    const isApprovedActive = (user as any)?.status === "approved" && !!(user as any)?.active;
                    const enabled = (user as any)?.[`${mod.id}_access_enabled`] === true;
                    const canOpen = !!(user && enabled && (mod.requiresPlan ? userPlanActive : userPlanActive || isApprovedActive));
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => {
                          if (canOpen) {
                            window.location.href = `/${mod.id}`;
                          } else if (!enabled) {
                            predictorAccessMutation.mutate({
                              predictor_type: mod.id,
                              request_message: `Requested ${mod.id} module access via dashboard quick launch.`,
                            });
                          }
                        }}
                        className={cn(
                          "group flex items-center gap-3 rounded-xl border p-2.5 text-left transition-all",
                          canOpen
                            ? "border-white/12 bg-[#050608]/90 hover:border-rose-500/50 hover:bg-[#11141e]"
                            : "border-white/[0.06] bg-[#050608]/50 hover:border-white/15"
                        )}
                      >
                        <img
                          src={mod.image}
                          alt={mod.title}
                          className="w-10 aspect-[3/4] shrink-0 rounded-lg object-cover ring-1 ring-white/10"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-white truncate">{mod.title}</div>
                          <div className={cn("text-[10px] font-semibold uppercase tracking-wider mt-0.5", canOpen ? "text-rose-300" : "text-slate-400")}>
                            {canOpen ? "Open →" : enabled ? "Plan Needed" : "Request"}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#090b10]/85 backdrop-blur-xl p-4 sm:p-6">
              <Tabs defaultValue="overview">
                <TabsList className="bg-background/40">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="tickets">Tickets</TabsTrigger>
                  <TabsTrigger value="access">Access</TabsTrigger>
                  <TabsTrigger value="assets">Assets</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-6">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <StatCard label="Mines predictions" value={(stats as any)?.mines_predictions_count ?? 0} />
                    <StatCard label="Crash predictions" value={(stats as any)?.crash_predictions_count ?? 0} />
                    <StatCard label="Blackjack predictions" value={(stats as any)?.blackjack_predictions_count ?? 0} />
                    <StatCard label="Script usage" value={(stats as any)?.script_usage_count ?? 0} />
                    <StatCard label="Telegram premium" value={(stats as any)?.telegram_premium_count ?? 0} />
                    <StatCard label="Login Count" value={(stats as any)?.fake_mines_login_count ?? 0} />
                  </div>
                </TabsContent>

                <TabsContent value="tickets" className="mt-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Ticket className="size-4 text-accent" />
                      Support tickets
                    </div>
                    <TicketComposer
                      busy={createTicketMutation.isPending}
                      onSubmit={(subject, message) => createTicketMutation.mutate({ subject, message })}
                    />
                  </div>

                  <div className="mt-6 grid gap-4">
                    {tickets.length === 0 ? (
                      <div className="rounded-2xl border border-border bg-background/30 p-6 text-sm text-muted-foreground">
                        No tickets yet.
                      </div>
                    ) : (
                      tickets.map((t: SoulTicket, idx: number) => (
                        <TicketRow
                          key={(t.ticket_id ?? t.id ?? idx) as any}
                          ticket={t}
                          busy={replyTicketMutation.isPending}
                          onReply={(ticketId, msg) => replyTicketMutation.mutate({ ticketId, message: msg })}
                        />
                      ))
                    )}
                  </div>

                  {(createTicketMutation.isError || replyTicketMutation.isError) && (
                    <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                      {(createTicketMutation.error as any)?.message ?? (replyTicketMutation.error as any)?.message ?? "Request failed"}
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="access" className="mt-6">
                  <div className="rounded-2xl border border-border bg-background/30 p-6">
                    <div className="text-sm font-semibold">Request predictor access</div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Send a request to enable a predictor on your account.
                    </p>
                    <PredictorAccessForm
                      busy={predictorAccessMutation.isPending}
                      onSubmit={(predictor_type, request_message) =>
                        predictorAccessMutation.mutate({ predictor_type, request_message })
                      }
                    />
                    {predictorAccessMutation.data?.status === "success" && (
                      <div className="mt-5 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm">
                        Request sent.
                      </div>
                    )}
                    {predictorAccessMutation.isError && (
                      <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                        {(predictorAccessMutation.error as any)?.message ?? "Request failed"}
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="assets" className="mt-6">
                  <PredictorAssets
                    user={user}
                    assets={assetsQuery.data?.assets ?? undefined}
                    requestAccess={(type) =>
                      predictorAccessMutation.mutate({
                        predictor_type: type,
                        request_message: `Requested ${type} module access via user panel.`,
                      })
                    }
                  />
                </TabsContent>
              </Tabs>
            </div>
          </Container>
        </Skeleton>
      </main>
      <SoulAIFooter />
    </div>
  );
}

function TicketComposer({
  busy,
  onSubmit,
}: {
  busy: boolean;
  onSubmit: (subject: string, message: string) => void;
}) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const canSend = subject.trim().length >= 2 && message.trim().length >= 2;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground hover:shadow-[0_0_30px_var(--glow)] transition-all active:scale-[0.98]">
          New ticket <ArrowRight className="size-4" />
        </button>
      </DialogTrigger>
      <DialogContent className="border-border bg-background/95">
        <DialogHeader>
          <DialogTitle>New support ticket</DialogTitle>
          <DialogDescription>Send a message to support.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Message"
            rows={5}
            className="w-full resize-none rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
          />
        </div>
        <DialogFooter className="gap-2">
          <button
            disabled={!canSend || busy}
            onClick={() => {
              onSubmit(subject, message);
              setSubject("");
              setMessage("");
            }}
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground transition-all active:scale-[0.98]",
              (!canSend || busy) && "opacity-50 cursor-not-allowed",
            )}
          >
            Send <ArrowRight className="size-4" />
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function TicketRow({
  ticket,
  busy,
  onReply,
}: {
  ticket: SoulTicket;
  busy: boolean;
  onReply: (ticketId: string | number, message: string) => void;
}) {
  const ticketId = (ticket.ticket_id ?? ticket.id) as string | number | undefined;
  const messages = (Array.isArray((ticket as any)?.messages) ? ((ticket as any).messages as any[]) : []) ?? [];
  const lastMsg = messages.length ? (messages[messages.length - 1]?.text ?? "") : "";
  const updatedAt = (ticket as any)?.updated_at ?? ticket.created_at;
  const status = (ticket as any)?.status ?? "open";

  return (
    <div className="rounded-2xl border border-border bg-background/30 p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-sm font-semibold">{ticket.subject ?? "Ticket"}</div>
          <div className="mt-1 text-xs text-muted-foreground">
            Status: {status} {updatedAt ? `• ${formatTicketTime(updatedAt)}` : ""}
          </div>
          {lastMsg ? <div className="mt-2 text-xs text-muted-foreground line-clamp-1">{String(lastMsg)}</div> : null}
        </div>
        <TicketThreadDialog ticket={ticket} busy={busy} onReply={onReply} ticketId={ticketId} />
      </div>
    </div>
  );
}

function TicketThreadDialog({
  ticket,
  ticketId,
  busy,
  onReply,
}: {
  ticket: SoulTicket;
  ticketId: string | number | undefined;
  busy: boolean;
  onReply: (ticketId: string | number, message: string) => void;
}) {
  const [message, setMessage] = useState("");
  const status = String((ticket as any)?.status ?? "open").toLowerCase();
  const isClosed = status === "closed";
  const messages = (Array.isArray((ticket as any)?.messages) ? ((ticket as any).messages as any[]) : []) ?? [];
  const canReply = !!ticketId && message.trim().length >= 2 && !isClosed;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface/50 px-4 py-2.5 text-sm font-semibold hover:border-white/20 transition-all active:scale-[0.98]">
          View <ArrowRight className="size-4" />
        </button>
      </DialogTrigger>
      <DialogContent className="border-border bg-background/95 max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-base sm:text-lg">{ticket.subject ?? "Ticket"}</span>
            <span
              className={cn(
                "inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-medium tracking-widest uppercase border",
                status === "open"
                  ? "bg-accent/10 border-accent/20 text-accent"
                  : status === "paused"
                    ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                    : "bg-white/5 border-white/10 text-muted-foreground",
              )}
            >
              {status}
            </span>
          </DialogTitle>
          <DialogDescription>
            {messages.length ? "Conversation log (admin + user replies)" : "No messages yet."}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 max-h-[420px] overflow-auto rounded-2xl border border-border bg-black/30 p-4 space-y-3">
          {messages.length === 0 ? (
            <div className="text-xs text-muted-foreground text-center py-10">Empty log.</div>
          ) : (
            messages.map((m, idx) => {
              const isUser = m?.sender === "user";
              const text = String(m?.text ?? "");
              const createdAt = m?.created_at;
              return (
                <div key={idx} className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-5 py-3.5 text-sm shadow-sm",
                      isUser
                        ? "bg-accent text-accent-foreground rounded-br-sm"
                        : "bg-black/40 border border-white/10 text-foreground rounded-bl-sm backdrop-blur-md",
                    )}
                  >
                    <div className={cn("whitespace-pre-wrap break-words leading-relaxed", isUser && "font-medium")}>
                      {text}
                    </div>
                    <div className={cn("mt-2 text-[10px] font-mono text-right", isUser ? "text-white/75" : "text-muted-foreground")}>
                      {formatTicketTime(createdAt)}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="mt-4 grid gap-3">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={isClosed ? "Channel closed." : "Write a reply…"}
            rows={4}
            disabled={isClosed}
            className={cn(
              "w-full resize-none rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20",
              isClosed && "opacity-60 cursor-not-allowed",
            )}
          />
        </div>
        <DialogFooter className="gap-2">
          <button
            disabled={!canReply || busy}
            onClick={() => {
              if (!ticketId) return;
              onReply(ticketId, message);
              setMessage("");
            }}
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground transition-all active:scale-[0.98]",
              (!canReply || busy) && "opacity-50 cursor-not-allowed",
            )}
          >
            Send <ArrowRight className="size-4" />
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function PredictorAssets({
  user,
  assets,
  requestAccess,
}: {
  user: SoulUser | undefined;
  assets: Record<string, unknown> | undefined;
  requestAccess: (type: "mines" | "crash" | "blackjack" | "moles" | "chicken") => void;
}) {
  const plan = String((assets as any)?.plan ?? "free").toLowerCase();
  const planActive = toBooleanish((assets as any)?.plan_active);
  const planName = (assets as any)?.plan_name ?? (assets as any)?.plan_display_name ?? (assets as any)?.subscription_plan_name ?? null;
  const PLAN_DISPLAY_NAMES: Record<string, string> = {
    free: "Free",
    demo: "Free",
    trial: "Free",
    silver: "Diamond",
    gold: "Obsidian",
    turbo: "Gold",
  };
  const planDisplay = String(planName ?? PLAN_DISPLAY_NAMES[plan] ?? "Free");

  const userPlanActive = toBooleanish((user as any)?.plan_active);
  const isApprovedActive = (user as any)?.status === "approved" && !!(user as any)?.active;

  const items: Array<{
    id: "mines" | "crash" | "blackjack" | "moles" | "chicken";
    title: string;
    subtitle: string;
    accessEnabled: boolean;
    isActive: boolean;
    canOpen: boolean;
    lastUsedAt?: unknown;
  }> = [
      {
        id: "mines",
        title: "Mines",
        subtitle: "Predictor module",
        accessEnabled: (user as any)?.mines_access_enabled === true,
        isActive: (user as any)?.mines_access_enabled === true && (userPlanActive || isApprovedActive),
        canOpen: !!(user && userPlanActive && (user as any)?.mines_access_enabled === true),
        lastUsedAt: (user as any)?.mines_last_used_at,
      },
      {
        id: "crash",
        title: "Crash",
        subtitle: "Predictor module",
        accessEnabled: (user as any)?.crash_access_enabled === true,
        isActive: (user as any)?.crash_access_enabled === true && (userPlanActive || isApprovedActive),
        canOpen: !!(user && (user as any)?.crash_access_enabled === true && (userPlanActive || isApprovedActive)),
        lastUsedAt: (user as any)?.crash_last_used_at,
      },
      {
        id: "blackjack",
        title: "Blackjack",
        subtitle: "Predictor module",
        accessEnabled: (user as any)?.blackjack_access_enabled === true,
        isActive: (user as any)?.blackjack_access_enabled === true && (userPlanActive || isApprovedActive),
        canOpen: !!(user && userPlanActive && (user as any)?.blackjack_access_enabled === true),
        lastUsedAt: (user as any)?.blackjack_last_used_at,
      },
      {
        id: "moles",
        title: "Moles",
        subtitle: "Predictor module",
        accessEnabled: (user as any)?.moles_access_enabled === true,
        isActive: (user as any)?.moles_access_enabled === true && (userPlanActive || isApprovedActive),
        canOpen: !!(user && (user as any)?.moles_access_enabled === true && (userPlanActive || isApprovedActive)),
        lastUsedAt: (user as any)?.moles_last_used_at,
      },
    ];

  return (
    <div className="rounded-2xl border border-border bg-background/30 p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-sm font-semibold">Assets</div>
          <p className="mt-2 text-sm text-muted-foreground">
            Select a predictor module. Open is disabled until access is enabled (matches the original user panel behavior).
          </p>
        </div>
        <div
          className={cn(
            "text-xs font-mono font-medium tracking-widest uppercase px-4 py-2 rounded-full border backdrop-blur-md",
            planActive ? "text-rose-300 bg-rose-500/10 border-rose-500/25" : "text-red-200 bg-red-500/10 border-red-500/30",
          )}
        >
          {planDisplay} {planActive ? "Active" : "Inactive"}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {items.map((it) => {
          const thumb =
            it.id === "mines"
              ? STAKE_ORIGINALS_MEDIA.mines
              : it.id === "crash"
                ? STAKE_ORIGINALS_MEDIA.crash
                : it.id === "blackjack"
                  ? STAKE_ORIGINALS_MEDIA.blackjack
                  : STAKE_ORIGINALS_MEDIA.moles;
          return (
          <div key={it.id} className="rounded-2xl border border-white/[0.08] bg-[#0b0d13]/85 backdrop-blur-xl p-5 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img src={thumb} alt={it.title} className="w-12 aspect-[3/4] rounded-xl object-cover ring-1 ring-white/15 shrink-0" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{it.subtitle}</div>
                  <div className="mt-0.5 text-xl font-bold">{it.title}</div>
                </div>
              </div>
              <div
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold",
                  it.isActive ? "bg-rose-500/10 border-rose-500/25 text-rose-300" : "bg-red-500/10 border-red-500/30 text-red-200",
                )}
              >
                <span className={cn("size-1.5 rounded-full", it.isActive ? "bg-rose-400 shadow-[0_0_12px_var(--glow)]" : "bg-red-200/60")} />
                {it.isActive ? "Active" : "Inactive"}
              </div>
            </div>

            <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#06080d]/80 px-4 py-3">
                <div className="text-xs">Access enabled</div>
                <div
                  className={cn(
                    "font-mono text-[10px] font-medium tracking-widest uppercase rounded-md px-2 py-0.5 border",
                    it.accessEnabled ? "bg-rose-500/10 border-rose-500/25 text-rose-300" : "bg-white/5 border-white/10 text-muted-foreground",
                  )}
                >
                  {it.accessEnabled ? "Enabled" : "Disabled"}
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#06080d]/80 px-4 py-3">
                <div className="text-xs">Last used</div>
                <div className="text-xs font-mono text-foreground">{formatTicketTime(it.lastUsedAt) || "--"}</div>
              </div>
            </div>

            <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-2">
              <button
                disabled={!it.canOpen}
                title={it.canOpen ? "" : `${it.title} requires an active plan and enabled access.`}
                onClick={() => {
                  if (!it.canOpen) return;
                  window.location.href = `/${it.id}`;
                }}
                className={cn(
                  "inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all active:scale-[0.98]",
                  it.canOpen
                    ? "bg-accent text-accent-foreground hover:shadow-[0_0_30px_var(--glow)]"
                    : "bg-zinc-900/40 border border-border text-muted-foreground cursor-not-allowed",
                )}
              >
                Open <ArrowRight className="size-4" />
              </button>
              <button
                disabled={it.accessEnabled}
                onClick={() => {
                  if (it.accessEnabled) return;
                  requestAccess(it.id);
                }}
                className={cn(
                  "inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm font-semibold transition-all active:scale-[0.98]",
                  it.accessEnabled ? "opacity-50 cursor-not-allowed" : "hover:border-white/20",
                )}
              >
                {it.accessEnabled ? "Access granted" : "Request access"} <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        );
        })}
      </div>
    </div>
  );
}

function PredictorAccessForm({
  busy,
  onSubmit,
}: {
  busy: boolean;
  onSubmit: (predictor_type: string, request_message: string) => void;
}) {
  const [predictorType, setPredictorType] = useState("mines");
  const [message, setMessage] = useState("");

  return (
    <div className="mt-5 grid gap-3">
      <div className="grid gap-2">
        <div className="text-xs text-muted-foreground">Predictor</div>
        <select
          value={predictorType}
          onChange={(e) => setPredictorType(e.target.value)}
          className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
        >
          <option value="crash">Crash</option>
          <option value="mines">Mines</option>
          <option value="blackjack">Blackjack</option>
          <option value="moles">Moles</option>
        </select>
      </div>
      <div className="grid gap-2">
        <div className="text-xs text-muted-foreground">Message</div>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Explain what you need enabled…"
          rows={4}
          className="w-full resize-none rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
        />
      </div>
      <button
        disabled={busy || message.trim().length < 2}
        onClick={() => {
          onSubmit(predictorType, message);
          setMessage("");
        }}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground hover:shadow-[0_0_30px_var(--glow)] transition-all active:scale-[0.98]",
          (busy || message.trim().length < 2) && "opacity-50 cursor-not-allowed",
        )}
      >
        Send request <ArrowRight className="size-4" />
      </button>
    </div>
  );
}
