import { useNavigate } from "@tanstack/react-router";
import { ChevronRight, TrendingDown, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { ARIAInsightCard } from "../components/aria/ARIAInsightCard";
import { Skeleton } from "../components/ui/skeleton";
import { LifeWheelFull } from "../components/wheel/LifeWheelFull";
import { useAriaInsights } from "../hooks/useBackend";
import { useLifeAreas } from "../hooks/useLifeAreas";
import { useAppStore } from "../store/useAppStore";

// ─── Layer legend ─────────────────────────────────────────────────────────────
const LAYER_LEGEND = [
  {
    color: "#22d3ee",
    label: "Inner World",
    sublabel: "Mind · Health · Spirit · Creativity",
  },
  {
    color: "#f9a8d4",
    label: "Relationship World",
    sublabel: "Love · Family · Friendship · Community",
  },
  {
    color: "#818cf8",
    label: "External World",
    sublabel: "Career · Finance · Adventure · Environment",
  },
];

// ─── Static ARIA wheel readings ───────────────────────────────────────────────
function getAriaWheelReading(
  lifeScore: number,
  areas: { label: string; score: number; layer: string }[],
): string {
  const sorted = [...areas].sort((a, b) => b.score - a.score);
  const strongest = sorted
    .slice(0, 2)
    .map((a) => a.label)
    .join(" and ");
  const weakest = sorted
    .slice(-2)
    .map((a) => a.label)
    .join(" and ");
  const innerAvg =
    areas.filter((a) => a.layer === "inner").reduce((s, a) => s + a.score, 0) /
    4;
  const externalAvg =
    areas
      .filter((a) => a.layer === "external")
      .reduce((s, a) => s + a.score, 0) / 4;

  if (lifeScore >= 70) {
    return `Your Life Wheel is genuinely balanced this week — ${strongest} are both above 7, and the shape is full across all three layers. This is what thriving looks like. Hold onto whatever you're doing that got you here.`;
  }
  if (externalAvg > innerAvg + 2) {
    return `Your wheel is strong on the outside — ${strongest} are doing well. But the inner areas are quieter than I'd like. ${weakest} have both been low for a while now. You're building a strong external life. I just want to make sure the inner one doesn't get left behind.`;
  }
  if (innerAvg > externalAvg + 2) {
    return `There's real inner richness in your wheel right now — ${strongest} are both high. But the external areas feel underdeveloped. ${weakest} could use some attention. You have the foundation. Now it's about building outward from it.`;
  }
  return `Your wheel this week has a Life Score of ${lifeScore}. ${strongest} are your brightest spots right now. ${weakest} have been quietly low — not an emergency, but worth noticing. The goal isn't perfection. It's a slow, honest rise across all twelve.`;
}

// ─── Score change badge ────────────────────────────────────────────────────────
function ScoreDelta({ score }: { score: number }) {
  const trending = score >= 6;
  return (
    <span
      className="flex items-center gap-1 text-xs font-semibold"
      style={{ color: trending ? "#34d399" : "#f472b6" }}
    >
      {trending ? (
        <TrendingUp className="w-3.5 h-3.5" />
      ) : (
        <TrendingDown className="w-3.5 h-3.5" />
      )}
      {score}
    </span>
  );
}

// ─── Area row card ─────────────────────────────────────────────────────────────
interface AreaRowProps {
  label: string;
  emoji: string;
  score: number;
  color: string;
  areaId: string;
  index: number;
}

function AreaRow({ label, emoji, score, color, areaId, index }: AreaRowProps) {
  const navigate = useNavigate();
  return (
    <motion.button
      type="button"
      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/20 hover:bg-muted/40 transition-smooth text-left group"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.05 * index, duration: 0.35 }}
      onClick={() => navigate({ to: "/area/$areaId", params: { areaId } })}
      data-ocid={`wheel.area_row.${index + 1}`}
    >
      <span className="text-lg w-7 text-center">{emoji}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-semibold text-foreground/85 truncate">
            {label}
          </span>
          <span
            className="text-xs font-bold ml-2 tabular-nums"
            style={{ color }}
          >
            {score}/10
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-muted/30 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: color }}
            initial={{ width: 0 }}
            animate={{ width: `${(score / 10) * 100}%` }}
            transition={{ duration: 0.8, delay: 0.1 * index, ease: "easeOut" }}
          />
        </div>
      </div>
      <ChevronRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors flex-shrink-0" />
    </motion.button>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function LifeWheelPage() {
  const { areas, lifeScore, isLoading } = useLifeAreas();
  const ariaMood = useAppStore((s) => s.ariaMood);
  const { data: insights = [], isLoading: insightsLoading } =
    useAriaInsights(null);

  // Build enriched areas with layer-aware colors
  const LAYER_COLORS: Record<string, string[]> = {
    inner: ["#22d3ee", "#34d399", "#10b981", "#6ee7b7"],
    relationship: ["#f9a8d4", "#fb923c", "#fbbf24", "#f472b6"],
    external: ["#818cf8", "#a78bfa", "#60a5fa", "#38bdf8"],
  };
  const layerCounters: Record<string, number> = {
    inner: 0,
    relationship: 0,
    external: 0,
  };
  const coloredAreas = areas.map((a) => {
    const palette = LAYER_COLORS[a.layer] ?? LAYER_COLORS.inner;
    const color = palette[layerCounters[a.layer]++ % palette.length];
    return { ...a, color };
  });

  const ariaReading = getAriaWheelReading(lifeScore, coloredAreas);
  const latestInsight = insights[0];

  const innerAreas = coloredAreas.filter((a) => a.layer === "inner");
  const relationshipAreas = coloredAreas.filter(
    (a) => a.layer === "relationship",
  );
  const externalAreas = coloredAreas.filter((a) => a.layer === "external");

  return (
    <div
      className="px-4 md:px-6 py-6 max-w-5xl mx-auto space-y-6"
      data-ocid="wheel.page"
    >
      {/* Page header */}
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
          Life Wheel
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Your life across all 12 dimensions — honest, real-time, beautiful.
        </p>
      </div>

      {/* Main two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[auto,1fr] gap-6 items-start">
        {/* ── Wheel + legend col ── */}
        <div className="flex flex-col items-center gap-5">
          {isLoading ? (
            <Skeleton className="w-[400px] h-[400px] rounded-full" />
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.34, 1.3, 0.64, 1] }}
              data-ocid="wheel.svg_container"
            >
              <LifeWheelFull
                areas={coloredAreas}
                lifeScore={lifeScore}
                size={420}
                showLabels
              />
            </motion.div>
          )}

          {/* Layer legend */}
          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            data-ocid="wheel.legend"
          >
            {LAYER_LEGEND.map((l) => (
              <div
                key={l.label}
                className="flex flex-col items-center gap-1 text-center"
              >
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                      background: l.color,
                      boxShadow: `0 0 6px ${l.color}88`,
                    }}
                  />
                  <span className="text-xs font-semibold text-foreground/70">
                    {l.label}
                  </span>
                </div>
                <span className="text-[10px] text-muted-foreground/50">
                  {l.sublabel}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Life Score stat */}
          <motion.div
            className="card-elevated px-6 py-4 flex items-center gap-4 w-full max-w-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground/50 font-semibold mb-0.5">
                Life Score
              </div>
              <div className="font-display text-4xl font-bold text-foreground tabular-nums">
                {isLoading ? "—" : lifeScore}
              </div>
            </div>
            <div className="flex-1 text-right">
              {!isLoading && <ScoreDelta score={lifeScore} />}
              <p className="text-[10px] text-muted-foreground/50 mt-1">
                Average across all 12 areas
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── Right column: insights + area lists ── */}
        <div className="space-y-5">
          {/* ARIA Weekly Reading */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50 mb-2 flex items-center gap-2">
              <span className="w-4 h-[1px] bg-accent/40 block" />
              ARIA's Weekly Reading
            </h2>
            {insightsLoading ? (
              <Skeleton className="h-24 w-full rounded-2xl" />
            ) : (
              <ARIAInsightCard
                text={latestInsight?.text ?? ariaReading}
                mood={ariaMood}
                timestamp={
                  latestInsight
                    ? new Date(Number(latestInsight.timestamp / 1_000_000n))
                    : undefined
                }
              />
            )}
          </motion.div>

          {/* Areas by layer */}
          {[
            { label: "🌿 Inner World", areas: innerAreas },
            { label: "🤝 Relationship World", areas: relationshipAreas },
            { label: "🚀 External World", areas: externalAreas },
          ].map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + gi * 0.1 }}
              className="space-y-2"
            >
              <h2 className="text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50">
                {group.label}
              </h2>
              <div className="space-y-1">
                {group.areas.map((area, ai) => (
                  <AreaRow
                    key={area.id}
                    label={area.label}
                    emoji={area.emoji}
                    score={area.score}
                    color={area.color}
                    areaId={area.id}
                    index={gi * 4 + ai}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
