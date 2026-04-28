import { motion } from "motion/react";
import { cn } from "../../lib/utils";

// Use string union to avoid enum runtime import issues with biome
type MoodKey =
  | "calm"
  | "alert"
  | "heavy"
  | "celebratory"
  | "restMode"
  | "checkIn"
  | "growth";

interface ARIAPresenceProps {
  mood?: MoodKey;
  size?: "sm" | "md" | "lg" | "xl";
  showLabel?: boolean;
  className?: string;
}

const MOOD_CONFIG: Record<
  MoodKey,
  { pulseClass: string; gradient: string; label: string; labelColor: string }
> = {
  calm: {
    pulseClass: "aria-pulse-calm",
    gradient:
      "from-[oklch(0.65_0.15_265)] via-[oklch(0.55_0.12_265)] to-[oklch(0.35_0.08_265)]",
    label: "Calm & Clear",
    labelColor: "text-primary",
  },
  alert: {
    pulseClass: "aria-pulse-alert",
    gradient:
      "from-[oklch(0.72_0.22_40)] via-[oklch(0.62_0.18_40)] to-[oklch(0.42_0.1_40)]",
    label: "Alert",
    labelColor: "text-accent",
  },
  heavy: {
    pulseClass: "aria-pulse-heavy",
    gradient:
      "from-[oklch(0.45_0.06_270)] via-[oklch(0.38_0.04_270)] to-[oklch(0.25_0.02_270)]",
    label: "Heavy",
    labelColor: "text-muted-foreground",
  },
  celebratory: {
    pulseClass: "aria-pulse-celebrate",
    gradient:
      "from-[oklch(0.78_0.2_80)] via-[oklch(0.68_0.18_60)] to-[oklch(0.5_0.12_40)]",
    label: "Celebratory",
    labelColor: "text-accent",
  },
  restMode: {
    pulseClass: "aria-pulse-heavy",
    gradient:
      "from-[oklch(0.38_0.08_265)] via-[oklch(0.3_0.05_265)] to-[oklch(0.2_0.02_265)]",
    label: "Rest Mode",
    labelColor: "text-muted-foreground",
  },
  checkIn: {
    pulseClass: "aria-pulse-alert",
    gradient:
      "from-[oklch(0.68_0.18_50)] via-[oklch(0.58_0.14_50)] to-[oklch(0.4_0.08_50)]",
    label: "Check-in",
    labelColor: "text-accent",
  },
  growth: {
    pulseClass: "aria-pulse-calm",
    gradient:
      "from-[oklch(0.65_0.18_150)] via-[oklch(0.55_0.14_150)] to-[oklch(0.38_0.08_150)]",
    label: "Growth Mode",
    labelColor: "text-primary",
  },
};

const SIZE_MAP = {
  sm: {
    orb: "w-[60px] h-[60px]",
    inner: "w-[44px] h-[44px]",
    core: "w-[28px] h-[28px]",
    text: "text-[9px] mt-1",
  },
  md: {
    orb: "w-[80px] h-[80px]",
    inner: "w-[60px] h-[60px]",
    core: "w-[38px] h-[38px]",
    text: "text-[10px] mt-1.5",
  },
  lg: {
    orb: "w-[120px] h-[120px]",
    inner: "w-[90px] h-[90px]",
    core: "w-[58px] h-[58px]",
    text: "text-[11px] mt-2",
  },
  xl: {
    orb: "w-[160px] h-[160px]",
    inner: "w-[124px] h-[124px]",
    core: "w-[80px] h-[80px]",
    text: "text-[13px] mt-3",
  },
};

export function ARIAPresence({
  mood = "calm",
  size = "md",
  showLabel = true,
  className,
}: ARIAPresenceProps) {
  const config = MOOD_CONFIG[mood] ?? MOOD_CONFIG.calm;
  const sizes = SIZE_MAP[size];

  return (
    <motion.div
      className={cn("flex flex-col items-center", className)}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      data-ocid="aria.presence"
    >
      {/* Outer glow ring */}
      <div
        className={cn("relative flex items-center justify-center", sizes.orb)}
      >
        {/* Outer orb with glow pulse */}
        <div
          className={cn("absolute inset-0 rounded-full", config.pulseClass)}
          style={{
            background:
              "radial-gradient(circle at 35% 35%, oklch(0.85 0.1 265 / 0.25), transparent 70%)",
          }}
        />

        {/* Mid orb */}
        <div
          className={cn("absolute rounded-full", sizes.inner)}
          style={{
            background:
              "radial-gradient(circle at 35% 30%, oklch(0.8 0.08 265 / 0.15), oklch(0.2 0.05 265 / 0.4) 70%)",
            border: "1px solid oklch(0.6 0.1 265 / 0.3)",
          }}
        />

        {/* Core orb with gradient */}
        <div
          className={cn(
            "relative rounded-full",
            sizes.core,
            "bg-gradient-to-br",
            config.gradient,
          )}
          style={{
            boxShadow:
              "inset 2px 2px 6px oklch(0.9 0.05 0 / 0.3), inset -2px -2px 4px oklch(0.1 0 0 / 0.4)",
          }}
        >
          {/* Inner light refraction */}
          <div
            className="absolute top-[20%] left-[22%] w-[30%] h-[30%] rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.95 0 0 / 0.6) 0%, transparent 70%)",
            }}
          />
        </div>
      </div>

      {showLabel && (
        <motion.span
          className={cn(
            "font-display font-semibold tracking-[0.25em] uppercase",
            sizes.text,
            config.labelColor,
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          ARIA
        </motion.span>
      )}
    </motion.div>
  );
}
