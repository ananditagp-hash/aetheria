import { Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import { ARIAPresence } from "./ARIAPresence";

interface ARIAInsightCardProps {
  text: string;
  mood?:
    | "calm"
    | "alert"
    | "heavy"
    | "celebratory"
    | "restMode"
    | "checkIn"
    | "growth";
  timestamp?: Date;
  className?: string;
  animate?: boolean;
}

export function ARIAInsightCard({
  text,
  mood = "calm",
  timestamp,
  className,
  animate = true,
}: ARIAInsightCardProps) {
  const Wrapper = animate ? motion.div : "div";
  const wrapperProps = animate
    ? {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: "easeOut" },
      }
    : {};

  return (
    <Wrapper
      {...(wrapperProps as object)}
      className={cn("aria-insight relative overflow-hidden", className)}
      data-ocid="aria.insight_card"
    >
      {/* Subtle top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="flex items-start gap-4">
        {/* ARIA orb mini */}
        <div className="flex-shrink-0 mt-1">
          <ARIAPresence mood={mood} size="sm" showLabel={false} />
        </div>

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center gap-2 mb-2">
            <Sparkles
              className="w-3.5 h-3.5 text-accent/70"
              aria-hidden="true"
            />
            <span className="text-[10px] font-display font-semibold tracking-[0.2em] uppercase text-accent/70">
              ARIA
            </span>
            {timestamp && (
              <span className="text-[10px] text-muted-foreground/50 ml-auto">
                {formatTime(timestamp)}
              </span>
            )}
          </div>

          {/* Insight text */}
          <p className="text-sm leading-relaxed text-foreground/85 italic font-body">
            &ldquo;{text}&rdquo;
          </p>
        </div>
      </div>
    </Wrapper>
  );
}

function formatTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  if (diff < 60_000) return "just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
