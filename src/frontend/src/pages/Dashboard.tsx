import { useNavigate } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpen,
  Coffee,
  ExternalLink,
  Eye,
  Moon,
  Plus,
  Sparkles,
  Sun,
  Sunset,
  Wind,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ARIAInsightCard } from "../components/aria/ARIAInsightCard";
import { ARIAPresence } from "../components/aria/ARIAPresence";
import { Button } from "../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { LifeScore } from "../components/ui/life-score";
import { Skeleton } from "../components/ui/skeleton";
import { Textarea } from "../components/ui/textarea";
import { LifeWheelMini } from "../components/wheel/LifeWheelMini";
import { useAddQuickLog, useAriaInsights } from "../hooks/useBackend";
import { useLifeAreas } from "../hooks/useLifeAreas";
import { cn } from "../lib/utils";
import { useAppStore } from "../store/useAppStore";
import { LIFE_AREAS } from "../types";
import type { LifeAreaId } from "../types";

// ─── Today's Brief data ──────────────────────────────────────────────────────

const BRIEF_ITEMS = [
  {
    icon: <BookOpen className="w-4 h-4 text-emerald-400" />,
    label: "What matters",
    text: "Your inner world is quiet right now — a moment worth noticing.",
  },
  {
    icon: <Eye className="w-4 h-4 text-amber-400" />,
    label: "What to watch",
    text: "Career momentum is building. Don't let the other areas go dark.",
  },
  {
    icon: <Wind className="w-4 h-4 text-primary/80" />,
    label: "What to release",
    text: "The pressure to have everything figured out at once.",
  },
];

// ─── Timeline sample data ─────────────────────────────────────────────────────

interface TimelineBlock {
  label: string;
  color: string;
  widthPct: number;
  icon: React.ReactNode;
}

const TIMELINE_BLOCKS: TimelineBlock[] = [
  {
    label: "Rest",
    color: "#6366f1",
    widthPct: 25,
    icon: <Moon className="w-2.5 h-2.5" />,
  },
  {
    label: "Morning",
    color: "#f59e0b",
    widthPct: 12,
    icon: <Coffee className="w-2.5 h-2.5" />,
  },
  {
    label: "Mind",
    color: "#4ade80",
    widthPct: 15,
    icon: <span className="text-[9px]">🧠</span>,
  },
  {
    label: "Career",
    color: "#93c5fd",
    widthPct: 20,
    icon: <span className="text-[9px]">💼</span>,
  },
  {
    label: "Afternoon",
    color: "#fdba74",
    widthPct: 10,
    icon: <Sun className="w-2.5 h-2.5" />,
  },
  {
    label: "Family",
    color: "#fca5a5",
    widthPct: 10,
    icon: <span className="text-[9px]">👨‍👩‍👧</span>,
  },
  {
    label: "Evening",
    color: "#c4b5fd",
    widthPct: 8,
    icon: <Sunset className="w-2.5 h-2.5" />,
  },
];

// ─── Quick Log Modal ──────────────────────────────────────────────────────────

function QuickLogModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [selectedArea, setSelectedArea] = useState<LifeAreaId | null>(null);
  const [note, setNote] = useState("");
  const addQuickLog = useAddQuickLog();

  const handleSubmit = () => {
    if (!selectedArea || !note.trim()) return;
    addQuickLog.mutate(
      { areaId: selectedArea, text: note.trim() },
      {
        onSuccess: () => {
          setSelectedArea(null);
          setNote("");
          onClose();
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-md card-premium"
        data-ocid="quick-log.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg tracking-tight">
            Quick Log
          </DialogTitle>
        </DialogHeader>

        {/* Area selector */}
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground uppercase tracking-[0.15em] font-semibold">
            Life Area
          </p>
          <div className="grid grid-cols-3 gap-2" data-ocid="quick-log.select">
            {LIFE_AREAS.map((area) => (
              <button
                type="button"
                key={area.id}
                onClick={() => setSelectedArea(area.id as LifeAreaId)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-xl py-2.5 px-1 border transition-smooth text-center",
                  selectedArea === area.id
                    ? "border-primary/60 bg-primary/10"
                    : "border-border/40 bg-card hover:border-border/70",
                )}
                data-ocid={`quick-log.area.${area.id}`}
              >
                <span className="text-base leading-none">{area.emoji}</span>
                <span className="text-[9px] text-muted-foreground leading-tight">
                  {area.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Note */}
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground uppercase tracking-[0.15em] font-semibold">
            Note
          </p>
          <Textarea
            placeholder="What happened? How did it feel?"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            className="resize-none bg-muted/30 border-border/40 focus:border-primary/50"
            data-ocid="quick-log.textarea"
          />
        </div>

        <div className="flex gap-2 pt-1">
          <Button
            variant="ghost"
            className="flex-1"
            onClick={onClose}
            data-ocid="quick-log.cancel_button"
          >
            Cancel
          </Button>
          <Button
            className="flex-1"
            disabled={!selectedArea || !note.trim() || addQuickLog.isPending}
            onClick={handleSubmit}
            data-ocid="quick-log.submit_button"
          >
            {addQuickLog.isPending ? "Saving…" : "Log it"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export default function Dashboard() {
  const navigate = useNavigate();
  const ariaMood = useAppStore((s) => s.ariaMood);
  const { areas, lifeScore, isLoading } = useLifeAreas();
  const { data: insights = [], isLoading: insightsLoading } =
    useAriaInsights(null);
  const logOpen = useAppStore((s) => s.quickLogOpen);
  const setLogOpen = useAppStore((s) => s.setQuickLogOpen);

  const hasScores = areas.some((a) => a.score > 0);
  const topInsights = insights.slice(0, 3);

  // Derive trend from lifeScore mock (could be enriched from history)
  const scoreTrend: "up" | "down" | "stable" =
    lifeScore > 55 ? "up" : lifeScore > 40 ? "stable" : "down";

  // ARIA commentary based on mood
  const ariaCommentary: Record<string, string> = {
    calm: "Things feel balanced. Keep the momentum.",
    alert: "Something needs attention — let's look closer.",
    heavy: "It's a heavy week. Be gentle with yourself.",
    celebratory: "You're on a real streak. Celebrate this.",
    growth: "You're actively growing across multiple areas.",
    restMode: "Rest is productive too. The wheel still turns.",
    checkIn: "It feels like something's shifted. How are you?",
  };

  return (
    <div className="relative min-h-full pb-24" data-ocid="dashboard.page">
      {/* ── ARIA Hero Section ──────────────────────────────── */}
      <motion.section
        className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 px-5 md:px-8 pt-8 pb-6"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        data-ocid="dashboard.aria_hero"
      >
        {/* Left: Life Score */}
        <motion.div
          className="flex-1 hidden lg:flex flex-col justify-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {isLoading ? (
            <Skeleton className="h-16 w-40 rounded-2xl" />
          ) : (
            <LifeScore
              score={lifeScore}
              trend={scoreTrend}
              commentary={ariaCommentary[ariaMood] ?? ariaCommentary.calm}
              size="lg"
            />
          )}
        </motion.div>

        {/* Center: ARIA orb + name */}
        <div className="flex flex-col items-center gap-2">
          <ARIAPresence
            mood={ariaMood}
            size="xl"
            showLabel={false}
            className="mb-1"
          />
          <span className="font-display font-semibold tracking-[0.3em] uppercase text-sm text-muted-foreground/70">
            ARIA
          </span>
          <p className="text-sm text-muted-foreground/80 italic text-center max-w-[280px] leading-relaxed">
            {ariaCommentary[ariaMood] ?? ariaCommentary.calm}
          </p>
          {/* Mobile Life Score */}
          <div className="flex lg:hidden mt-3">
            {isLoading ? (
              <Skeleton className="h-10 w-32 rounded-xl" />
            ) : (
              <LifeScore score={lifeScore} trend={scoreTrend} size="md" />
            )}
          </div>
        </div>

        {/* Right: Life Wheel preview */}
        <motion.div
          className="flex-1 hidden lg:flex flex-col items-end gap-2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-display font-semibold tracking-[0.15em] uppercase text-muted-foreground/60">
              Your Life Wheel
            </span>
            <button
              type="button"
              onClick={() => navigate({ to: "/wheel" })}
              className="text-[10px] text-primary/70 hover:text-primary transition-colors flex items-center gap-0.5"
              data-ocid="dashboard.wheel_see_all_link"
            >
              See all <ExternalLink className="w-2.5 h-2.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => navigate({ to: "/wheel" })}
            className="rounded-full transition-smooth hover:opacity-80 focus-visible:ring-2 focus-visible:ring-primary"
            data-ocid="dashboard.wheel_preview_button"
            aria-label="Open full Life Wheel"
          >
            {isLoading ? (
              <Skeleton className="w-[170px] h-[170px] rounded-full" />
            ) : (
              <LifeWheelMini areas={areas} size={170} />
            )}
          </button>
        </motion.div>
      </motion.section>

      {/* ── Main Content Grid ─────────────────────────────── */}
      <div className="px-5 md:px-8 space-y-5">
        {/* Today's Brief */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.55 }}
          data-ocid="dashboard.today_brief"
        >
          <div
            className="card-elevated p-5 md:p-6 relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, oklch(var(--card)) 0%, oklch(var(--primary) / 0.06) 100%)",
            }}
          >
            {/* Accent top line */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

            <h2 className="text-[10px] font-display font-semibold tracking-[0.2em] uppercase text-muted-foreground/50 mb-4">
              Today's Brief
            </h2>
            <div className="space-y-4">
              {BRIEF_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3"
                  data-ocid={`dashboard.brief.${item.label.toLowerCase().replace(/\s+/g, "_")}`}
                >
                  <div className="mt-0.5 flex-shrink-0">{item.icon}</div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground/50 block mb-0.5">
                      {item.label}
                    </span>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Life Wheel (mobile) + Area grid */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.55 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          data-ocid="dashboard.areas_section"
        >
          {/* Mobile Wheel */}
          <div className="card-elevated p-5 flex flex-col items-center gap-3 lg:hidden">
            <div className="w-full flex items-center justify-between">
              <span className="text-[10px] font-display font-semibold tracking-[0.2em] uppercase text-muted-foreground/50">
                Your Life Wheel
              </span>
              <button
                type="button"
                onClick={() => navigate({ to: "/wheel" })}
                className="text-[10px] text-primary/70 hover:text-primary transition-colors flex items-center gap-0.5"
                data-ocid="dashboard.wheel_mobile_link"
              >
                See all <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
            {isLoading ? (
              <Skeleton className="w-[160px] h-[160px] rounded-full" />
            ) : (
              <button
                type="button"
                onClick={() => navigate({ to: "/wheel" })}
                className="rounded-full transition-smooth hover:opacity-80"
                data-ocid="dashboard.wheel_mobile_button"
              >
                <LifeWheelMini areas={areas} size={160} />
              </button>
            )}
            <div className="flex gap-4 justify-center">
              {[
                { color: "#4ade80", label: "Inner" },
                { color: "#f9a8d4", label: "Relationship" },
                { color: "#93c5fd", label: "External" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: l.color }}
                  />
                  <span className="text-[10px] text-muted-foreground/60">
                    {l.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Area Quick Glance */}
          <div className="card-elevated p-5 sm:col-span-2 lg:col-span-1">
            <h2 className="text-[10px] font-display font-semibold tracking-[0.2em] uppercase text-muted-foreground/50 mb-4">
              Life Areas
            </h2>
            {isLoading ? (
              <div className="grid grid-cols-2 gap-2">
                {[
                  "mind",
                  "health",
                  "spirit",
                  "creativity",
                  "love",
                  "family",
                ].map((id) => (
                  <Skeleton key={id} className="h-8 w-full rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {areas.map((area, i) => (
                  <button
                    type="button"
                    key={area.id}
                    onClick={() =>
                      navigate({
                        to: "/area/$areaId",
                        params: { areaId: area.id },
                      })
                    }
                    className="flex items-center gap-2 rounded-xl px-3 py-2 border border-border/30 hover:border-border/60 bg-muted/20 hover:bg-muted/40 transition-smooth text-left"
                    data-ocid={`dashboard.area_item.${i + 1}`}
                  >
                    <span className="text-sm leading-none flex-shrink-0">
                      {area.emoji}
                    </span>
                    <span className="text-xs text-foreground/80 flex-1 truncate min-w-0">
                      {area.label}
                    </span>
                    <span
                      className="text-[10px] font-bold tabular-nums flex-shrink-0"
                      style={{ color: area.color }}
                    >
                      {area.score}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.section>

        {/* Today's Timeline */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.55 }}
          data-ocid="dashboard.timeline_section"
        >
          <div className="card-elevated p-5 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[10px] font-display font-semibold tracking-[0.2em] uppercase text-muted-foreground/50">
                Today's Timeline
              </h2>
              <span className="text-[10px] text-muted-foreground/40">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>

            {/* Timeline bar */}
            <div className="flex h-8 rounded-xl overflow-hidden gap-px mb-3">
              {TIMELINE_BLOCKS.map((block) => (
                <div
                  key={block.label}
                  className="flex items-center justify-center relative group overflow-hidden transition-smooth hover:brightness-110"
                  style={{
                    width: `${block.widthPct}%`,
                    background: block.color,
                    opacity: 0.75,
                  }}
                  title={block.label}
                  data-ocid={`dashboard.timeline.${block.label.toLowerCase()}`}
                >
                  <div className="opacity-80 text-foreground mix-blend-overlay">
                    {block.icon}
                  </div>
                </div>
              ))}
            </div>

            {/* Timeline legend */}
            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
              {TIMELINE_BLOCKS.map((block) => (
                <div key={block.label} className="flex items-center gap-1.5">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: block.color, opacity: 0.8 }}
                  />
                  <span className="text-[9px] text-muted-foreground/60">
                    {block.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* ARIA Insights */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.46, duration: 0.55 }}
          data-ocid="dashboard.insights_section"
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-accent/60" />
            <h2 className="text-[10px] font-display font-semibold tracking-[0.2em] uppercase text-muted-foreground/50">
              ARIA's Insights
            </h2>
          </div>

          {insightsLoading ? (
            <div className="space-y-3">
              {["insight-skel-a", "insight-skel-b"].map((id) => (
                <Skeleton key={id} className="h-24 w-full rounded-2xl" />
              ))}
            </div>
          ) : topInsights.length > 0 ? (
            <div className="space-y-3">
              {topInsights.map((insight, i) => (
                <motion.div
                  key={String(insight.id)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  data-ocid={`dashboard.insight_card.${i + 1}`}
                >
                  <ARIAInsightCard
                    text={insight.text}
                    mood={ariaMood}
                    timestamp={new Date(Number(insight.timestamp / 1_000_000n))}
                    animate={false}
                  />
                </motion.div>
              ))}
            </div>
          ) : !hasScores ? (
            /* Empty State for new users */
            <div
              className="card-elevated p-8 flex flex-col items-center gap-4 text-center"
              data-ocid="dashboard.empty_state"
            >
              <ARIAPresence mood="calm" size="md" showLabel />
              <div className="space-y-2 max-w-sm">
                <p className="text-foreground/80 font-medium">
                  Hi. I'm glad you're here.
                </p>
                <p className="text-sm text-muted-foreground/70 leading-relaxed italic">
                  "I'll start understanding your life as you share things with
                  me. Log your first entry — anything at all — and I'll begin
                  watching over all 12 areas."
                </p>
              </div>
              <Button
                onClick={() => setLogOpen(true)}
                className="mt-2"
                data-ocid="dashboard.empty_state_log_button"
              >
                Log my first entry
              </Button>
            </div>
          ) : (
            <div
              className="aria-insight p-5"
              data-ocid="dashboard.empty_insight"
            >
              <ARIAInsightCard
                text="I'm building your insights as you log more. Keep going — patterns take a little time to emerge."
                mood={ariaMood}
                animate={false}
              />
            </div>
          )}
        </motion.section>
      </div>

      {/* ── Quick Log FAB ─────────────────────────────────── */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 300, damping: 20 }}
      >
        <Button
          onClick={() => setLogOpen(true)}
          size="lg"
          className={cn(
            "w-14 h-14 rounded-full shadow-elevated p-0",
            "bg-primary hover:bg-primary/90 transition-smooth",
            "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
          )}
          aria-label="Quick log — add a life entry"
          data-ocid="dashboard.quick_log_fab"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </motion.div>

      {/* ── Quick Log Modal ───────────────────────────────── */}
      <AnimatePresence>
        {logOpen && (
          <QuickLogModal open={logOpen} onClose={() => setLogOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
