import { useNavigate, useParams } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ARIAInsightCard } from "../components/aria/ARIAInsightCard";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Progress } from "../components/ui/progress";
import { Skeleton } from "../components/ui/skeleton";
import { Switch } from "../components/ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import {
  useAddSubscription,
  useBodyEntries,
  useLogBodyEntry,
  useLogSpending,
  useSavingsGoal,
  useSpendingEntries,
  useSubscriptions,
  useUpdateSubscription,
  useUpsertSavingsGoal,
} from "../hooks/useBackend";
import { LIFE_AREAS } from "../types";

import { ArrowLeft, Heart, Star, Wallet } from "lucide-react";
import { toast } from "sonner";
import type {
  BodyEntry,
  SpendingEntry,
  SubscriptionRecordPublic,
} from "../backend";
import { cn } from "../lib/utils";

// ─── Constants ────────────────────────────────────────────────────────────────

const SEVEN_DAYS_NS = BigInt(7 * 24 * 60 * 60) * BigInt(1_000_000_000);
const now = BigInt(Date.now()) * BigInt(1_000_000);

const SPENDING_CATEGORIES = [
  "Food",
  "Transport",
  "Entertainment",
  "Health",
  "Shopping",
  "Other",
];

const CATEGORY_COLORS: Record<string, string> = {
  Food: "oklch(0.72 0.18 140)",
  Transport: "oklch(0.65 0.18 255)",
  Entertainment: "oklch(0.7 0.2 310)",
  Health: "oklch(0.68 0.19 170)",
  Shopping: "oklch(0.7 0.2 40)",
  Other: "oklch(0.6 0.05 0)",
};

const BODY_CONTRIBUTIONS = ["health", "spirit", "mind"];
const MONEY_CONTRIBUTIONS = ["finance", "environment", "adventure", "career"];

// ─── Shared Slider ────────────────────────────────────────────────────────────

interface SliderFieldProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  "data-ocid"?: string;
}

function SliderField({
  label,
  value,
  onChange,
  min = 1,
  max = 10,
  "data-ocid": ocid,
}: SliderFieldProps) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium text-foreground/80">
          {label}
        </Label>
        <span
          className="text-sm font-semibold font-mono text-primary w-6 text-right"
          aria-live="polite"
        >
          {value}
        </span>
      </div>
      <div className="relative h-5 flex items-center">
        <div className="absolute left-0 right-0 h-1.5 rounded-full bg-border/60" />
        <div
          className="absolute left-0 h-1.5 rounded-full bg-primary/70 transition-all duration-150"
          style={{ width: `${pct}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="relative w-full h-5 appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:border-0"
          data-ocid={ocid}
          aria-label={label}
        />
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground/50 font-mono">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

// ─── Pillar Contributions Chips ───────────────────────────────────────────────

function ContributionChips({ areaIds }: { areaIds: string[] }) {
  const navigate = useNavigate();
  const areas = LIFE_AREAS.filter((a) => areaIds.includes(a.id.toString()));
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
        Feeds Into
      </p>
      <div className="flex flex-wrap gap-2">
        {areas.map((area) => (
          <button
            key={area.id.toString()}
            type="button"
            onClick={() =>
              navigate({
                to: "/area/$areaId",
                params: { areaId: area.id.toString() },
              })
            }
            className="life-area-chip transition-smooth hover:bg-primary/20 hover:border-primary/50 cursor-pointer"
            style={{
              borderColor: `${area.color}40`,
              color: area.color,
              background: `${area.color}14`,
            }}
            data-ocid={`pillar.contribution_chip.${area.id}`}
          >
            <span className="mr-1.5">{area.emoji}</span>
            {area.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Body Chart ───────────────────────────────────────────────────────────────

function BodyHistoryChart({ entries }: { entries: BodyEntry[] }) {
  const sorted = [...entries]
    .sort((a, b) => (a.timestamp < b.timestamp ? -1 : 1))
    .slice(-7);
  const data = sorted.map((e) => ({
    day: new Date(Number(e.timestamp / BigInt(1_000_000))).toLocaleDateString(
      "en",
      { weekday: "short" },
    ),
    sleep: Number(e.sleepQuality),
    energy: Number(e.energyLevel),
    exercise: Math.min(10, Math.round(Number(e.exerciseMinutes) / 6)),
  }));

  if (data.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center h-32 text-center"
        data-ocid="body.chart.empty_state"
      >
        <p className="text-sm text-muted-foreground">
          Log your first check-in to see trends.
        </p>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} barCategoryGap="30%" barGap={3}>
        <XAxis
          dataKey="day"
          tick={{ fontSize: 11, fill: "oklch(0.55 0 0)" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          domain={[0, 10]}
          tick={{ fontSize: 10, fill: "oklch(0.55 0 0)" }}
          axisLine={false}
          tickLine={false}
          width={18}
        />
        <Tooltip
          contentStyle={{
            background: "oklch(0.18 0 0)",
            border: "1px solid oklch(0.28 0 0)",
            borderRadius: "0.75rem",
            fontSize: 12,
          }}
          labelStyle={{ color: "oklch(0.95 0 0)" }}
          itemStyle={{ color: "oklch(0.8 0 0)" }}
        />
        <Bar
          dataKey="sleep"
          name="Sleep"
          fill="oklch(0.6 0.18 265)"
          radius={[3, 3, 0, 0]}
        />
        <Bar
          dataKey="energy"
          name="Energy"
          fill="oklch(0.65 0.22 40)"
          radius={[3, 3, 0, 0]}
        />
        <Bar
          dataKey="exercise"
          name="Effort"
          fill="oklch(0.6 0.14 170)"
          radius={[3, 3, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ─── Body Pillar ──────────────────────────────────────────────────────────────

function BodyPillar() {
  const { data: entries = [], isLoading } = useBodyEntries(now - SEVEN_DAYS_NS);
  const logEntry = useLogBodyEntry();

  const [sleep, setSleep] = useState(7);
  const [energy, setEnergy] = useState(7);
  const [exercise, setExercise] = useState(30);
  const [nutrition, setNutrition] = useState(6);
  const [hrv, setHrv] = useState("");

  const handleSubmit = async () => {
    await logEntry.mutateAsync({
      sleepQuality: BigInt(sleep),
      energyLevel: BigInt(energy),
      exerciseMinutes: BigInt(exercise),
      nutritionAwareness: BigInt(nutrition),
      hrv: hrv ? Number.parseFloat(hrv) : null,
    });
    toast.success("Check-in logged", {
      description: "ARIA has noted today's body data.",
    });
    setSleep(7);
    setEnergy(7);
    setExercise(30);
    setNutrition(6);
    setHrv("");
  };

  const avgSleep = entries.length
    ? (
        entries.reduce((s, e) => s + Number(e.sleepQuality), 0) / entries.length
      ).toFixed(1)
    : "—";
  const avgEnergy = entries.length
    ? (
        entries.reduce((s, e) => s + Number(e.energyLevel), 0) / entries.length
      ).toFixed(1)
    : "—";

  const ariaText =
    entries.length >= 3
      ? `Your energy average this week is ${avgEnergy}/10 — ${Number(avgEnergy) >= 7 ? "you're in a strong zone" : "there's room to support yourself better"}. Sleep is tracking at ${avgSleep}/10. ${Number(avgSleep) < 6 ? "Sleep quality is the key variable to watch — it underlies everything." : "Keep that sleep consistency going."}`
      : "Log a few check-ins and I'll start reading your body patterns. Even 3 days of data tells an interesting story.";

  return (
    <div className="space-y-6">
      {/* Check-in form */}
      <motion.div
        className="card-elevated p-6 space-y-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        data-ocid="body.checkin_card"
      >
        <h2 className="font-display text-base font-semibold text-foreground/90">
          Daily Check-in
        </h2>
        <SliderField
          label="Sleep Quality"
          value={sleep}
          onChange={setSleep}
          data-ocid="body.sleep_slider"
        />
        <SliderField
          label="Energy Level"
          value={energy}
          onChange={setEnergy}
          data-ocid="body.energy_slider"
        />
        <div className="space-y-3">
          <Label className="text-sm font-medium text-foreground/80">
            Exercise (minutes)
          </Label>
          <Input
            type="number"
            min={0}
            max={300}
            value={exercise}
            onChange={(e) => setExercise(Number(e.target.value))}
            className="bg-background/50 border-border/60 focus:border-primary/50"
            data-ocid="body.exercise_input"
          />
        </div>
        <SliderField
          label="Nutrition Awareness"
          value={nutrition}
          onChange={setNutrition}
          data-ocid="body.nutrition_slider"
        />
        <div className="space-y-3">
          <Label className="text-sm font-medium text-foreground/80">
            HRV{" "}
            <span className="text-muted-foreground/60 font-normal">
              (optional)
            </span>
          </Label>
          <Input
            type="number"
            placeholder="e.g. 42"
            value={hrv}
            onChange={(e) => setHrv(e.target.value)}
            className="bg-background/50 border-border/60 focus:border-primary/50"
            data-ocid="body.hrv_input"
          />
        </div>
        <Button
          onClick={handleSubmit}
          disabled={logEntry.isPending}
          className="w-full font-semibold"
          data-ocid="body.submit_button"
        >
          {logEntry.isPending ? "Logging…" : "Log Check-in"}
        </Button>
      </motion.div>

      {/* ARIA insight */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <ARIAInsightCard text={ariaText} mood="calm" />
      </motion.div>

      {/* History chart */}
      <motion.div
        className="card-elevated p-6 space-y-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        data-ocid="body.history_card"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-semibold text-foreground/90">
            Last 7 Days
          </h2>
          <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary inline-block" />
              Sleep
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent inline-block" />
              Energy
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full inline-block"
                style={{ background: "oklch(0.6 0.14 170)" }}
              />
              Effort
            </span>
          </div>
        </div>
        {isLoading ? (
          <Skeleton className="h-44 w-full rounded-xl" />
        ) : (
          <BodyHistoryChart entries={entries} />
        )}
      </motion.div>

      {/* Contributions */}
      <motion.div
        className="card-elevated p-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <ContributionChips areaIds={BODY_CONTRIBUTIONS} />
      </motion.div>
    </div>
  );
}

// ─── Money: Spending Tab ──────────────────────────────────────────────────────

function SpendingTab() {
  const { data: entries = [], isLoading } = useSpendingEntries(
    now - SEVEN_DAYS_NS,
  );
  const logSpending = useLogSpending();
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [note, setNote] = useState("");

  const handleSubmit = async () => {
    if (!amount || Number.isNaN(Number.parseFloat(amount))) return;
    await logSpending.mutateAsync({
      amount: Number.parseFloat(amount),
      category,
      note,
    });
    toast.success("Spending logged");
    setAmount("");
    setNote("");
  };

  return (
    <div className="space-y-5">
      <div
        className="card-elevated p-5 space-y-4"
        data-ocid="spending.form_card"
      >
        <h3 className="font-display text-sm font-semibold text-foreground/80 uppercase tracking-wider">
          Log Expense
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Amount</Label>
            <Input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-background/50 border-border/60"
              data-ocid="spending.amount_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Category</Label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-9 rounded-md border border-border/60 bg-background/50 px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              data-ocid="spending.category_select"
            >
              {SPENDING_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
        <Input
          placeholder="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="bg-background/50 border-border/60"
          data-ocid="spending.note_input"
        />
        <Button
          onClick={handleSubmit}
          disabled={logSpending.isPending || !amount}
          className="w-full"
          data-ocid="spending.submit_button"
        >
          {logSpending.isPending ? "Logging…" : "Log Expense"}
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-14 rounded-xl" />
          ))}
        </div>
      ) : entries.length === 0 ? (
        <div
          className="text-center py-8 text-sm text-muted-foreground"
          data-ocid="spending.empty_state"
        >
          No expenses logged this week. Start tracking to see your patterns.
        </div>
      ) : (
        <div className="space-y-2" data-ocid="spending.list">
          {[...entries]
            .sort((a, b) => (a.timestamp > b.timestamp ? -1 : 1))
            .map((entry, i) => (
              <SpendingRow
                key={entry.id.toString()}
                entry={entry}
                index={i + 1}
              />
            ))}
        </div>
      )}
    </div>
  );
}

function SpendingRow({
  entry,
  index,
}: { entry: SpendingEntry; index: number }) {
  const color = CATEGORY_COLORS[entry.category] ?? "oklch(0.6 0.05 0)";
  const date = new Date(Number(entry.timestamp / BigInt(1_000_000)));
  return (
    <div
      className="card-elevated px-4 py-3 flex items-center gap-3"
      data-ocid={`spending.item.${index}`}
    >
      <div
        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
        style={{ background: color }}
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground/90 truncate">
          {entry.category}
          {entry.note ? ` — ${entry.note}` : ""}
        </p>
        <p className="text-[11px] text-muted-foreground">
          {date.toLocaleDateString("en", {
            weekday: "short",
            month: "short",
            day: "numeric",
          })}
        </p>
      </div>
      <p className="text-sm font-semibold font-mono text-foreground/80 flex-shrink-0">
        ${entry.amount.toFixed(2)}
      </p>
    </div>
  );
}

// ─── Money: Subscriptions Tab ─────────────────────────────────────────────────

function SubscriptionsTab() {
  const { data: subs = [], isLoading } = useSubscriptions();
  const addSub = useAddSubscription();
  const updateSub = useUpdateSubscription();
  const [name, setName] = useState("");
  const [monthly, setMonthly] = useState("");

  const totalMonthly = subs
    .filter((s) => s.active)
    .reduce((sum, s) => sum + s.monthlyAmount, 0);

  const handleAdd = async () => {
    if (!name || !monthly) return;
    await addSub.mutateAsync({
      name,
      monthlyAmount: Number.parseFloat(monthly),
    });
    toast.success(`${name} added`);
    setName("");
    setMonthly("");
  };

  return (
    <div className="space-y-5">
      {/* Total spend */}
      <div
        className="card-premium p-5 flex items-center justify-between"
        data-ocid="subscriptions.total_card"
      >
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
            Monthly Subscriptions
          </p>
          <p className="text-2xl font-bold font-display text-foreground mt-0.5">
            ${totalMonthly.toFixed(2)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">
            {subs.filter((s) => s.active).length} active
          </p>
          <p className="text-xs text-muted-foreground/50">
            {subs.length} total
          </p>
        </div>
      </div>

      {/* Add form */}
      <div
        className="card-elevated p-5 space-y-3"
        data-ocid="subscriptions.add_form"
      >
        <h3 className="font-display text-sm font-semibold text-foreground/80 uppercase tracking-wider">
          Add Subscription
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <Input
            placeholder="Name (e.g. Netflix)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-background/50 border-border/60"
            data-ocid="subscriptions.name_input"
          />
          <Input
            type="number"
            placeholder="$/month"
            value={monthly}
            onChange={(e) => setMonthly(e.target.value)}
            className="bg-background/50 border-border/60"
            data-ocid="subscriptions.amount_input"
          />
        </div>
        <Button
          onClick={handleAdd}
          disabled={addSub.isPending || !name || !monthly}
          className="w-full"
          data-ocid="subscriptions.add_button"
        >
          {addSub.isPending ? "Adding…" : "Add Subscription"}
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 rounded-xl" />
          ))}
        </div>
      ) : subs.length === 0 ? (
        <div
          className="text-center py-8 text-sm text-muted-foreground"
          data-ocid="subscriptions.empty_state"
        >
          No subscriptions yet. Add your recurring charges to track them.
        </div>
      ) : (
        <div className="space-y-2" data-ocid="subscriptions.list">
          {subs.map((sub, i) => (
            <SubscriptionRow
              key={sub.id.toString()}
              sub={sub}
              index={i + 1}
              onUpdate={(payload) => updateSub.mutate(payload)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function SubscriptionRow({
  sub,
  index,
  onUpdate,
}: {
  sub: SubscriptionRecordPublic;
  index: number;
  onUpdate: (p: {
    id: bigint;
    usageScore: bigint | null;
    active: boolean | null;
    monthlyAmount: number | null;
  }) => void;
}) {
  return (
    <div
      className={cn(
        "card-elevated px-4 py-3.5 space-y-2.5 transition-smooth",
        !sub.active && "opacity-50",
      )}
      data-ocid={`subscriptions.item.${index}`}
    >
      <div className="flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground/90 truncate">
            {sub.name}
          </p>
          <p className="text-xs text-muted-foreground font-mono">
            ${sub.monthlyAmount.toFixed(2)}/mo
          </p>
        </div>
        <Switch
          checked={sub.active}
          onCheckedChange={(v) =>
            onUpdate({
              id: sub.id,
              active: v,
              usageScore: null,
              monthlyAmount: null,
            })
          }
          data-ocid={`subscriptions.toggle.${index}`}
          aria-label={`Toggle ${sub.name}`}
        />
      </div>
      {/* Usage score stars */}
      <div
        className="flex items-center gap-1"
        aria-label={`Usage score: ${sub.usageScore}/10`}
      >
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => (
          <button
            key={`star-${score}`}
            type="button"
            onClick={() =>
              onUpdate({
                id: sub.id,
                usageScore: BigInt(score),
                active: null,
                monthlyAmount: null,
              })
            }
            aria-label={`Rate ${score}`}
            data-ocid={`subscriptions.star.${index}.${score}`}
          >
            <Star
              className={cn(
                "w-3 h-3 transition-colors",
                Number(sub.usageScore) >= score
                  ? "text-accent fill-accent"
                  : "text-border",
              )}
            />
          </button>
        ))}
        <span className="text-[10px] text-muted-foreground ml-1.5">usage</span>
      </div>
    </div>
  );
}

// ─── Money: Savings Tab ───────────────────────────────────────────────────────

function SavingsTab() {
  const { data: goal, isLoading } = useSavingsGoal();
  const upsert = useUpsertSavingsGoal();
  const [target, setTarget] = useState("");
  const [progress, setProgress] = useState("");

  const goalData = goal ?? null;
  const pct = goalData
    ? Math.min(100, (goalData.currentProgress / goalData.targetAmount) * 100)
    : 0;

  const handleSave = async () => {
    await upsert.mutateAsync({
      targetAmount: target ? Number.parseFloat(target) : null,
      progress: progress ? Number.parseFloat(progress) : null,
    });
    toast.success("Savings goal updated");
    setTarget("");
    setProgress("");
  };

  return (
    <div className="space-y-5">
      {isLoading ? (
        <Skeleton className="h-36 rounded-2xl" />
      ) : goalData ? (
        <motion.div
          className="card-premium p-6 space-y-4"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          data-ocid="savings.goal_card"
        >
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">
                Savings Goal
              </p>
              <p className="text-3xl font-bold font-display text-foreground">
                ${goalData.currentProgress.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground mt-0.5">
                of ${goalData.targetAmount.toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold font-display text-primary">
                {pct.toFixed(1)}%
              </p>
              <p className="text-xs text-muted-foreground">reached</p>
            </div>
          </div>
          <Progress
            value={pct}
            className="h-2.5"
            data-ocid="savings.progress_bar"
          />
          <p className="text-xs text-muted-foreground">
            {pct >= 100
              ? "Goal reached! Consider setting a new target."
              : `$${(goalData.targetAmount - goalData.currentProgress).toLocaleString()} to go`}
          </p>
        </motion.div>
      ) : (
        <div
          className="text-center py-6 text-sm text-muted-foreground"
          data-ocid="savings.empty_state"
        >
          No savings goal set yet. Define your target below.
        </div>
      )}

      <div
        className="card-elevated p-5 space-y-4"
        data-ocid="savings.form_card"
      >
        <h3 className="font-display text-sm font-semibold text-foreground/80 uppercase tracking-wider">
          {goalData ? "Update Goal" : "Set Goal"}
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Target Amount ($)
            </Label>
            <Input
              type="number"
              placeholder={
                goalData ? goalData.targetAmount.toString() : "10000"
              }
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="bg-background/50 border-border/60"
              data-ocid="savings.target_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Current Progress ($)
            </Label>
            <Input
              type="number"
              placeholder={goalData ? goalData.currentProgress.toString() : "0"}
              value={progress}
              onChange={(e) => setProgress(e.target.value)}
              className="bg-background/50 border-border/60"
              data-ocid="savings.progress_input"
            />
          </div>
        </div>
        <Button
          onClick={handleSave}
          disabled={upsert.isPending || (!target && !progress)}
          className="w-full"
          data-ocid="savings.submit_button"
        >
          {upsert.isPending ? "Saving…" : goalData ? "Update Goal" : "Set Goal"}
        </Button>
      </div>
    </div>
  );
}

// ─── Money Pillar ─────────────────────────────────────────────────────────────

function MoneyPillar() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Tabs defaultValue="spending" data-ocid="money.tabs">
          <TabsList className="w-full grid grid-cols-3 mb-5">
            <TabsTrigger value="spending" data-ocid="money.tab.spending">
              Spending
            </TabsTrigger>
            <TabsTrigger
              value="subscriptions"
              data-ocid="money.tab.subscriptions"
            >
              Subscriptions
            </TabsTrigger>
            <TabsTrigger value="savings" data-ocid="money.tab.savings">
              Savings
            </TabsTrigger>
          </TabsList>
          <AnimatePresence mode="wait">
            <TabsContent value="spending">
              <motion.div
                key="spending"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                <SpendingTab />
              </motion.div>
            </TabsContent>
            <TabsContent value="subscriptions">
              <motion.div
                key="subscriptions"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                <SubscriptionsTab />
              </motion.div>
            </TabsContent>
            <TabsContent value="savings">
              <motion.div
                key="savings"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                <SavingsTab />
              </motion.div>
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </motion.div>

      <motion.div
        className="card-elevated p-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <ContributionChips areaIds={MONEY_CONTRIBUTIONS} />
      </motion.div>
    </div>
  );
}

// ─── Pillar Header ────────────────────────────────────────────────────────────

const PILLAR_META: Record<
  string,
  {
    label: string;
    tagline: string;
    icon: React.ReactNode;
    gradient: string;
  }
> = {
  body: {
    label: "Body Pillar",
    tagline: "Sleep · Energy · Movement · Nutrition",
    icon: <Heart className="w-5 h-5" />,
    gradient: "from-primary/20 via-primary/5 to-transparent",
  },
  money: {
    label: "Money Pillar",
    tagline: "Spending · Subscriptions · Savings",
    icon: <Wallet className="w-5 h-5" />,
    gradient: "from-accent/20 via-accent/5 to-transparent",
  },
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function PillarPage() {
  const { pillarId } = useParams({ from: "/protected/pillar/$pillarId" });
  const navigate = useNavigate();
  const meta = PILLAR_META[pillarId];

  return (
    <div
      className="px-4 md:px-6 py-6 space-y-6 max-w-2xl mx-auto"
      data-ocid="pillar.page"
    >
      {/* Back nav */}
      <button
        type="button"
        onClick={() => navigate({ to: "/dashboard" })}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth"
        data-ocid="pillar.back_button"
      >
        <ArrowLeft className="w-4 h-4" />
        Dashboard
      </button>

      {/* Pillar header */}
      {meta ? (
        <motion.div
          className={cn("card-elevated overflow-hidden")}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div
            className={cn(
              "h-1.5 w-full bg-gradient-to-r",
              meta.gradient.replace("from-", "from-").replace("via-", "via-"),
            )}
          />
          <div className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
                {meta.icon}
              </div>
              <div>
                <h1 className="font-display text-xl font-bold text-foreground">
                  {meta.label}
                </h1>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {meta.tagline}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          className="card-elevated p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h1 className="font-display text-xl font-bold text-foreground capitalize">
            {pillarId} Pillar
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Coming soon.</p>
        </motion.div>
      )}

      {/* Pillar tab strip */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {Object.entries(PILLAR_META).map(([id, p]) => (
          <button
            key={id}
            type="button"
            onClick={() =>
              navigate({ to: "/pillar/$pillarId", params: { pillarId: id } })
            }
            className={cn(
              "flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-smooth whitespace-nowrap border",
              id === pillarId
                ? "bg-primary/15 text-primary border-primary/30"
                : "bg-card text-muted-foreground border-border/40 hover:text-foreground hover:border-border/60",
            )}
            data-ocid={`pillar.nav.${id}`}
          >
            {p.icon}
            {p.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {pillarId === "body" && (
          <motion.div
            key="body"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <BodyPillar />
          </motion.div>
        )}
        {pillarId === "money" && (
          <motion.div
            key="money"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MoneyPillar />
          </motion.div>
        )}
        {pillarId !== "body" && pillarId !== "money" && (
          <motion.div
            key="fallback"
            className="card-elevated p-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-ocid="pillar.empty_state"
          >
            <p className="text-muted-foreground text-sm">
              This pillar is coming in the next update.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
