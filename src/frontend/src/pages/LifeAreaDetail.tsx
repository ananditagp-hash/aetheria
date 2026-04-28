import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Minus,
  Plus,
  Save,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, YAxis } from "recharts";
import { ARIAInsightCard } from "../components/aria/ARIAInsightCard";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Skeleton } from "../components/ui/skeleton";
import {
  useAriaInsights,
  useLifeAreaGoals,
  useLifeAreaHistory,
  useQuickLogs,
  useSetLifeAreaGoal,
} from "../hooks/useBackend";
import { useLifeAreas } from "../hooks/useLifeAreas";
import { cn } from "../lib/utils";
import { useAppStore } from "../store/useAppStore";
import { LIFE_AREAS } from "../types";
import type { LifeAreaId } from "../types";

// ─── Area descriptions ────────────────────────────────────────────────────────
const AREA_DESCRIPTIONS: Record<string, string> = {
  mind: "Are you learning, growing, and feeding your curiosity? Track books, courses, and intellectual exploration.",
  health:
    "Is your body being taken care of as the foundation everything else rests on?",
  spirit:
    "Do you feel connected to something larger than your daily to-do list?",
  creativity:
    "Are you making things, expressing yourself, and exploring your imagination?",
  love: "Is your most important relationship being genuinely nurtured?",
  family: "Are your family relationships getting the presence they deserve?",
  friendship:
    "Are your friendships being actively maintained or quietly starving?",
  community: "Are you contributing to something beyond your immediate circle?",
  career:
    "Are you moving toward work that feels meaningful, not just productive?",
  finance:
    "Are you building financial freedom, not just surviving month to month?",
  adventure: "Are you actually living — collecting experiences and memories?",
  environment:
    "Does your physical environment support the life you want to live?",
};

// ─── Per-area color map ───────────────────────────────────────────────────────
const AREA_COLORS: Record<string, string> = {
  mind: "#22d3ee",
  health: "#34d399",
  spirit: "#10b981",
  creativity: "#6ee7b7",
  love: "#f9a8d4",
  family: "#fb923c",
  friendship: "#fbbf24",
  community: "#f472b6",
  career: "#818cf8",
  finance: "#a78bfa",
  adventure: "#60a5fa",
  environment: "#38bdf8",
};

// ─── Quick actions per area and score tier ────────────────────────────────────
type ScoreTier = "low" | "medium" | "high";

function getTier(score: number): ScoreTier {
  if (score < 4) return "low";
  if (score <= 7) return "medium";
  return "high";
}

const QUICK_ACTIONS: Record<string, Record<ScoreTier, string[]>> = {
  mind: {
    low: [
      "Read for 15 minutes tonight — even a single chapter counts.",
      "Watch one documentary or educational video this week.",
      "Start a curiosity journal: write one new thing you learned today.",
    ],
    medium: [
      "Explore a topic outside your comfort zone this week.",
      "Sign up for a short online course or workshop.",
      "Have one deep intellectual conversation this week.",
    ],
    high: [
      "Share what you're learning with someone — teach to solidify.",
      "Start a new side project that challenges your thinking.",
      "Mentor someone who could benefit from your knowledge.",
    ],
  },
  health: {
    low: [
      "Take a 20-minute walk tomorrow morning before you check your phone.",
      "Drink a full glass of water before every meal this week.",
      "Get to bed 30 minutes earlier tonight — just once.",
    ],
    medium: [
      "Add one more workout session to your week.",
      "Improve the quality of two meals this week.",
      "Check in on your sleep schedule — is it consistent?",
    ],
    high: [
      "Your body baseline is strong. Now optimize recovery.",
      "Consider tracking HRV or adding a rest day if you've been pushing hard.",
      "Share your routine with someone who's struggling — it helps both of you.",
    ],
  },
  spirit: {
    low: [
      "Sit in silence for 5 minutes tomorrow morning — no phone.",
      "Write down one thing that felt genuinely meaningful this week.",
      "Take a short walk in nature and just notice what's around you.",
    ],
    medium: [
      "Start or resume a meditation practice — even 10 minutes.",
      "Reflect on whether your daily actions match your stated values.",
      "Do one thing this week purely because it fills you up, not because it's useful.",
    ],
    high: [
      "Deepen your practice — explore a new form of reflection or ritual.",
      "Share a moment of meaning with someone close to you.",
      "Revisit your core values and see if anything needs updating.",
    ],
  },
  creativity: {
    low: [
      "Spend 30 minutes on a creative project you've been avoiding.",
      "Try something new: sketch, write, cook a new recipe, or play music.",
      "Give yourself permission to make something imperfect today.",
    ],
    medium: [
      "Block 2 hours this week specifically for creative work.",
      "Finish something you started — even a rough draft counts.",
      "Show your work to one person whose opinion you trust.",
    ],
    high: [
      "Start a bigger, bolder creative project.",
      "Collaborate with someone whose style is different from yours.",
      "Submit, publish, or exhibit something you've made.",
    ],
  },
  love: {
    low: [
      "Send one thoughtful message to your partner today — specific and genuine.",
      "Plan one small, intentional gesture for this week.",
      "Have a real conversation — no screens, no distractions, 30 minutes.",
    ],
    medium: [
      "Plan a date or quality time together in the next 7 days.",
      "Ask your partner one meaningful question this week.",
      "Express appreciation for something specific they've done recently.",
    ],
    high: [
      "Plan something meaningful you've both been talking about.",
      "Celebrate how far you've come together.",
      "Deepen your connection by sharing a new experience together.",
    ],
  },
  family: {
    low: [
      "Call or message one family member today — just to check in.",
      "Schedule one family activity in the next two weeks.",
      "Send a voice note to someone in your family who you've been meaning to reach.",
    ],
    medium: [
      "Plan one quality time moment with family this week.",
      "Be fully present for one family meal — no phone at the table.",
      "Write a short note of appreciation to a family member.",
    ],
    high: [
      "Create a new family ritual or tradition.",
      "Plan a meaningful trip or experience together.",
      "Document a family memory — photo book, video, or written story.",
    ],
  },
  friendship: {
    low: [
      "Send a voice note to a close friend you haven't spoken to in a while.",
      "Reply to that message you've been putting off.",
      "Suggest a time to catch up — a call, walk, or coffee.",
    ],
    medium: [
      "Schedule a dedicated hangout in the next 2 weeks.",
      "Reach out to one friend who's been on your mind.",
      "Be the one who makes the plan — don't wait for others.",
    ],
    high: [
      "Deepen a friendship that's been mostly surface-level lately.",
      "Host something — a dinner, a gathering, a walk.",
      "Introduce two friends who should know each other.",
    ],
  },
  community: {
    low: [
      "Volunteer for one hour somewhere local this week.",
      "Make one small contribution — donation, kind act, or mentoring moment.",
      "Look into one local group or cause that aligns with your values.",
    ],
    medium: [
      "Commit to a recurring volunteer role or community involvement.",
      "Mentor someone who could use your experience.",
      "Show up for something bigger than yourself this week.",
    ],
    high: [
      "Lead or organize something for your community.",
      "Find a cause that could use your specific skills.",
      "Inspire someone else to get involved — your actions are contagious.",
    ],
  },
  career: {
    low: [
      "Identify one task that actually moves your mission forward this week — not just busy work.",
      "Have an honest conversation about your direction with someone you trust.",
      "Block 30 minutes to think about where you want to be in 12 months.",
    ],
    medium: [
      "Work on one meaningful skill this week.",
      "Have a career conversation with a mentor or peer.",
      "Evaluate whether your current work is aligned with your long-term mission.",
    ],
    high: [
      "Take on a project that stretches your capabilities.",
      "Share your expertise publicly — write, speak, or teach.",
      "Set a bold career goal for the next 90 days.",
    ],
  },
  finance: {
    low: [
      "Review your spending from the last 30 days — just look, no judgment.",
      "Identify one subscription you no longer need.",
      "Set up even a small automatic savings transfer if you haven't yet.",
    ],
    medium: [
      "Set a specific savings goal with a deadline.",
      "Audit your biggest spending categories and identify one to reduce.",
      "Calculate your current savings rate — knowing is the first step.",
    ],
    high: [
      "Review your investment strategy or savings trajectory.",
      "Set a new financial goal that feels ambitious but reachable.",
      "Automate something you've been doing manually.",
    ],
  },
  adventure: {
    low: [
      "Try a restaurant or cuisine you've never had before this week.",
      "Take a completely different route somewhere you go regularly.",
      "Say yes to the next social invitation you'd normally decline.",
    ],
    medium: [
      "Book a day trip within 2 hours of home for next weekend.",
      "Plan one new experience for this month — something you've never done.",
      "Explore one neighborhood or part of your city you've overlooked.",
    ],
    high: [
      "Plan a trip that genuinely excites you — somewhere new.",
      "Try something that scares you a little (in a good way).",
      "Document your adventures — they're worth remembering.",
    ],
  },
  environment: {
    low: [
      "Identify one thing in your physical space that's been quietly bothering you — fix it.",
      "Declutter one drawer, shelf, or corner today.",
      "Add one small thing that brings you joy to your workspace.",
    ],
    medium: [
      "Do a full desk or workspace reset this weekend.",
      "Invest in one upgrade that would make your environment more supportive.",
      "Remove three things from your space that no longer serve you.",
    ],
    high: [
      "Design a space that matches the version of yourself you're becoming.",
      "Create a dedicated area for rest, creativity, or focus.",
      "Share your environment tips — your standards raise others' too.",
    ],
  },
};

function getQuickActions(areaId: string, score: number): string[] {
  const tier = getTier(score);
  const actions = QUICK_ACTIONS[areaId]?.[tier];
  return actions ?? [];
}

// ─── Circular progress ring ───────────────────────────────────────────────────
interface ProgressRingProps {
  score: number;
  color: string;
  size?: number;
}

function ProgressRing({ score, color, size = 96 }: ProgressRingProps) {
  const r = (size - 12) / 2;
  const circumference = 2 * Math.PI * r;
  const pct = score / 10;
  const offset = circumference * (1 - pct);

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        style={{ transform: "rotate(-90deg)" }}
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`${color}22`}
          strokeWidth={6}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="font-display text-2xl font-bold tabular-nums"
          style={{ color }}
        >
          {score}
        </span>
        <span className="text-[9px] text-muted-foreground/50 uppercase tracking-widest">
          / 10
        </span>
      </div>
    </div>
  );
}

// ─── Trend chart ──────────────────────────────────────────────────────────────
interface TrendChartProps {
  data: { day: string; score: number }[];
  color: string;
}

function TrendChart({ data, color }: TrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height={90}>
      <LineChart data={data} margin={{ top: 8, right: 4, bottom: 4, left: 0 }}>
        <YAxis domain={[0, 10]} hide />
        <Tooltip
          contentStyle={{
            background: "oklch(var(--popover))",
            border: "1px solid oklch(var(--border))",
            borderRadius: 8,
            fontSize: 11,
            color: "oklch(var(--foreground))",
          }}
          formatter={(v: number) => [`${v}`, "Score"]}
          labelFormatter={(label: string) => label}
        />
        <Line
          type="monotone"
          dataKey="score"
          stroke={color}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: color }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function LifeAreaDetail() {
  const { areaId } = useParams({ from: "/protected/area/$areaId" });
  const navigate = useNavigate();
  const ariaMood = useAppStore((s) => s.ariaMood);

  const { areas, updateAreaScore, isLoading, isUpdating } = useLifeAreas();
  const { data: insights = [], isLoading: insightsLoading } = useAriaInsights(
    areaId as LifeAreaId,
  );
  const { data: goals = [] } = useLifeAreaGoals();
  const { data: logs = [], isLoading: logsLoading } = useQuickLogs(
    areaId as LifeAreaId,
  );
  const { data: history = [] } = useLifeAreaHistory(
    areaId as LifeAreaId,
    BigInt(Date.now() - 30 * 24 * 60 * 60 * 1000) * 1_000_000n,
  );
  const setGoal = useSetLifeAreaGoal();

  const meta = LIFE_AREAS.find((a) => a.id === areaId);
  const area = areas.find((a) => a.id === areaId);
  const color = AREA_COLORS[areaId] ?? "#818cf8";
  const score = area?.score ?? 0;

  const currentGoal = goals.find((g) => g.areaId === areaId);
  const [targetScore, setTargetScore] = useState(
    currentGoal ? Number(currentGoal.targetScore) : 8,
  );
  const [intention, setIntention] = useState(currentGoal?.intention ?? "");
  const [goalSaved, setGoalSaved] = useState(false);

  // Build 30-day trend from history
  const trendData = useMemo(() => {
    const now = Date.now();
    const days30: { day: string; score: number }[] = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now - i * 24 * 60 * 60 * 1000);
      const label = d.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });
      days30.push({ day: label, score: 0 });
    }
    for (const entry of history) {
      const ts = Number(entry.timestamp / 1_000_000n);
      const daysAgo = Math.floor((now - ts) / (24 * 60 * 60 * 1000));
      const idx = 29 - daysAgo;
      if (idx >= 0 && idx < 30) {
        days30[idx].score = Number(entry.score);
      }
    }
    // Forward-fill with current score for visual continuity
    let last = score;
    for (let i = days30.length - 1; i >= 0; i--) {
      if (days30[i].score > 0) {
        last = days30[i].score;
        break;
      }
    }
    return days30.map((d) => ({ ...d, score: d.score > 0 ? d.score : last }));
  }, [history, score]);

  const handleSaveGoal = () => {
    setGoal.mutate(
      {
        areaId: areaId as LifeAreaId,
        targetScore: BigInt(targetScore),
        intention,
      },
      {
        onSuccess: () => {
          setGoalSaved(true);
          setTimeout(() => setGoalSaved(false), 2000);
        },
      },
    );
  };

  const quickActions = getQuickActions(areaId, score);
  const description = AREA_DESCRIPTIONS[areaId] ?? "";

  if (!meta) {
    return (
      <div
        className="p-6 text-center text-muted-foreground"
        data-ocid="area.not_found"
      >
        Area not found.
      </div>
    );
  }

  return (
    <div
      className="px-4 md:px-6 py-6 max-w-3xl mx-auto space-y-5"
      data-ocid="area.page"
    >
      {/* Back nav */}
      <button
        type="button"
        onClick={() => navigate({ to: "/wheel" })}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth"
        data-ocid="area.back_button"
      >
        <ArrowLeft className="w-4 h-4" />
        Life Wheel
      </button>

      {/* Hero card */}
      <motion.div
        className="card-elevated p-6"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        data-ocid="area.header_card"
      >
        <div className="flex items-start gap-5">
          {/* Circle progress */}
          <div className="flex-shrink-0">
            {isLoading ? (
              <Skeleton className="w-24 h-24 rounded-full" />
            ) : (
              <ProgressRing score={score} color={color} size={96} />
            )}
          </div>

          {/* Title & meta */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-2xl">{meta.emoji}</span>
              <h1 className="font-display text-xl font-bold text-foreground">
                {meta.label}
              </h1>
              <Badge
                variant="outline"
                className="text-[10px] uppercase tracking-[0.12em] border-0 px-2 py-0.5"
                style={{ color, background: `${color}18` }}
              >
                {meta.layer} world
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>

            {/* Score bar */}
            <div className="mt-3 w-full h-1.5 bg-muted/30 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: color }}
                initial={{ width: 0 }}
                animate={{ width: `${(score / 10) * 100}%` }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Adjust score */}
      <motion.div
        className="card-elevated p-5 space-y-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        data-ocid="area.rate_section"
      >
        <h2 className="text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50 flex items-center gap-2">
          <TrendingUp className="w-3.5 h-3.5" />
          Adjust Score
        </h2>

        {/* +/- controls */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            className="w-10 h-10 rounded-xl"
            onClick={() =>
              updateAreaScore(areaId as LifeAreaId, Math.max(0, score - 1))
            }
            disabled={isUpdating || score <= 0}
            data-ocid="area.score_decrease_button"
            aria-label="Decrease score"
          >
            <Minus className="w-4 h-4" />
          </Button>
          <div
            className="font-display text-3xl font-bold tabular-nums w-12 text-center"
            style={{ color }}
          >
            {isLoading ? "—" : score}
          </div>
          <Button
            variant="outline"
            size="icon"
            className="w-10 h-10 rounded-xl"
            onClick={() =>
              updateAreaScore(areaId as LifeAreaId, Math.min(10, score + 1))
            }
            disabled={isUpdating || score >= 10}
            data-ocid="area.score_increase_button"
            aria-label="Increase score"
          >
            <Plus className="w-4 h-4" />
          </Button>
          <span className="text-xs text-muted-foreground/50">out of 10</span>
          {isUpdating && (
            <span
              className="text-xs text-muted-foreground/60 ml-2"
              data-ocid="area.loading_state"
            >
              Saving…
            </span>
          )}
        </div>

        {/* Tap-to-rate grid */}
        <div className="flex gap-1.5 flex-wrap">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <button
              type="button"
              key={n}
              onClick={() => updateAreaScore(areaId as LifeAreaId, n)}
              disabled={isUpdating}
              className={cn(
                "w-9 h-9 rounded-xl text-sm font-semibold transition-smooth border",
                score === n
                  ? "border-transparent text-white"
                  : "bg-muted/20 text-muted-foreground hover:bg-muted/50 border-border/30",
              )}
              style={score === n ? { background: color } : {}}
              data-ocid={`area.score_button.${n}`}
              aria-label={`Set score to ${n}`}
            >
              {n}
            </button>
          ))}
        </div>
      </motion.div>

      {/* 30-day trend */}
      <motion.div
        className="card-elevated p-5 space-y-3"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        data-ocid="area.trend_section"
      >
        <h2 className="text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50">
          30-Day Trend
        </h2>
        {history.length === 0 && !isLoading ? (
          <p
            className="text-sm text-muted-foreground/50 py-3 text-center"
            data-ocid="area.trend_empty_state"
          >
            Log your score a few times to see your trend here.
          </p>
        ) : (
          <TrendChart data={trendData} color={color} />
        )}
      </motion.div>

      {/* ARIA Insight */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.16 }}
        className="space-y-3"
        data-ocid="area.insights_section"
      >
        <h2 className="text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50">
          ARIA's Insight
        </h2>
        {insightsLoading ? (
          <Skeleton className="h-20 w-full rounded-2xl" />
        ) : (
          <ARIAInsightCard
            text={
              insights[0]?.text ??
              `I'm watching this area for you. As you log and rate ${meta.label.toLowerCase()}, I'll start noticing patterns and sharing what I see.`
            }
            mood={ariaMood}
            timestamp={
              insights[0]
                ? new Date(Number(insights[0].timestamp / 1_000_000n))
                : undefined
            }
          />
        )}
      </motion.section>

      {/* Quick Actions */}
      <motion.div
        className="card-elevated p-5 space-y-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        data-ocid="area.quick_actions"
      >
        <h2 className="text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50 flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-accent/60" />
          Suggested Actions
          <Badge
            variant="outline"
            className="text-[9px] ml-1 px-1.5 py-0 border-accent/30 text-accent/70"
          >
            {getTier(score) === "low"
              ? "Level Up"
              : getTier(score) === "medium"
                ? "Keep Going"
                : "Sustain"}
          </Badge>
        </h2>
        <ul className="space-y-2.5">
          {quickActions.map((action, i) => (
            <li
              key={action.slice(0, 30)}
              className="flex items-start gap-3 text-sm text-foreground/80 leading-relaxed"
              data-ocid={`area.action.${i + 1}`}
            >
              <span
                className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: color }}
              />
              {action}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Goal setting */}
      <motion.div
        className="card-elevated p-5 space-y-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.24 }}
        data-ocid="area.goal_section"
      >
        <h2 className="text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50 flex items-center gap-2">
          <Target className="w-3.5 h-3.5" />
          30-Day Goal
        </h2>

        {/* Target score slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Target Score</span>
            <span
              className="font-display text-lg font-bold tabular-nums"
              style={{ color }}
            >
              {targetScore}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={10}
            step={1}
            value={targetScore}
            onChange={(e) => setTargetScore(Number(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none bg-muted/30 cursor-pointer"
            style={{
              accentColor: color,
            }}
            data-ocid="area.target_score_slider"
            aria-label="Target score"
          />
          <div className="flex justify-between text-[10px] text-muted-foreground/40">
            {[0, 2, 4, 6, 8, 10].map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
        </div>

        {/* Intention input */}
        <div className="space-y-1.5">
          <label
            htmlFor={`intention-${areaId}`}
            className="text-xs text-muted-foreground/60"
          >
            30-day intention
          </label>
          <Input
            id={`intention-${areaId}`}
            placeholder={`What will you do for your ${meta.label.toLowerCase()} this month?`}
            value={intention}
            onChange={(e) => setIntention(e.target.value)}
            className="bg-muted/20 border-border/30 text-sm"
            data-ocid="area.intention_input"
          />
        </div>

        <Button
          onClick={handleSaveGoal}
          disabled={setGoal.isPending}
          className="w-full gap-2"
          style={{ background: color, color: "#fff" }}
          data-ocid="area.save_goal_button"
        >
          <Save className="w-4 h-4" />
          {goalSaved
            ? "Goal Saved ✓"
            : setGoal.isPending
              ? "Saving…"
              : "Save Goal"}
        </Button>
      </motion.div>

      {/* History Log */}
      <motion.div
        className="card-elevated p-5 space-y-3"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28 }}
        data-ocid="area.history_section"
      >
        <h2 className="text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50">
          Recent Logs
        </h2>

        {logsLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-10 w-full rounded-xl" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
        ) : logs.length === 0 ? (
          <div
            className="text-sm text-muted-foreground/50 py-6 text-center"
            data-ocid="area.logs_empty_state"
          >
            <p>No logs yet. Add quick logs from the dashboard.</p>
          </div>
        ) : (
          <ul className="space-y-2">
            {logs.slice(0, 8).map((log, i) => (
              <li
                key={Number(log.id)}
                className="flex items-start gap-3 py-2.5 px-3 rounded-xl bg-muted/15"
                data-ocid={`area.log_item.${i + 1}`}
              >
                <div
                  className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: color }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground/80 leading-snug">
                    {log.text}
                  </p>
                  <p className="text-[10px] text-muted-foreground/40 mt-0.5">
                    {new Date(
                      Number(log.timestamp / 1_000_000n),
                    ).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    </div>
  );
}
