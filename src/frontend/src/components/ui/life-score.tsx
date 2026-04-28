import { Minus, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "../../lib/utils";

interface LifeScoreProps {
  score: number;
  previousScore?: number;
  trend?: "up" | "down" | "stable";
  commentary?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LifeScore({
  score,
  previousScore,
  trend,
  commentary,
  size = "md",
  className,
}: LifeScoreProps) {
  const delta = previousScore !== undefined ? score - previousScore : 0;
  const hasPrevious = previousScore !== undefined;

  // Compute effective trend: explicit prop overrides, else derive from delta
  const effectiveTrend: "up" | "down" | "stable" =
    trend ??
    (hasPrevious
      ? delta > 0
        ? "up"
        : delta < 0
          ? "down"
          : "stable"
      : "stable");

  const TrendIcon =
    effectiveTrend === "up"
      ? TrendingUp
      : effectiveTrend === "down"
        ? TrendingDown
        : Minus;

  const trendColor =
    effectiveTrend === "up"
      ? "text-emerald-400"
      : effectiveTrend === "down"
        ? "text-rose-400"
        : "text-muted-foreground";

  const sizes = {
    sm: {
      label: "text-[10px]",
      number: "text-xl",
      icon: "w-3.5 h-3.5",
      gap: "gap-1",
      commentary: "text-[10px]",
    },
    md: {
      label: "text-xs",
      number: "text-2xl",
      icon: "w-4 h-4",
      gap: "gap-1.5",
      commentary: "text-xs",
    },
    lg: {
      label: "text-sm",
      number: "text-4xl",
      icon: "w-5 h-5",
      gap: "gap-2",
      commentary: "text-sm",
    },
  }[size];

  return (
    <div
      className={cn("flex flex-col", className)}
      data-ocid="life-score.display"
      aria-label={`Life score: ${score} out of 100`}
    >
      <div className={cn("flex items-baseline", sizes.gap)}>
        <span
          className={cn(
            "font-body text-muted-foreground/60 tracking-wide",
            sizes.label,
          )}
        >
          Life Score
        </span>
        <span className={cn("life-score-display tabular-nums", sizes.number)}>
          {score}
        </span>
        <TrendIcon className={cn(sizes.icon, trendColor)} aria-hidden="true" />
      </div>
      {commentary && (
        <p
          className={cn(
            "italic text-muted-foreground/70 leading-relaxed mt-1",
            sizes.commentary,
          )}
        >
          {commentary}
        </p>
      )}
    </div>
  );
}
