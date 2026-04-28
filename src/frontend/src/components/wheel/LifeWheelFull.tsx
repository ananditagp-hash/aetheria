import { useNavigate } from "@tanstack/react-router";
import { useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import type { EnrichedLifeArea } from "../../hooks/useLifeAreas";
import { cn } from "../../lib/utils";
import { LIFE_AREAS } from "../../types";

// ─── Layer colors (richer, premium variants) ─────────────────────────────────
const LAYER_COLORS: Record<string, string[]> = {
  inner: ["#22d3ee", "#34d399", "#10b981", "#6ee7b7"],
  relationship: ["#f9a8d4", "#fb923c", "#fbbf24", "#f472b6"],
  external: ["#818cf8", "#a78bfa", "#60a5fa", "#38bdf8"],
};

function getSegmentColor(layer: string, indexInLayer: number): string {
  const palette = LAYER_COLORS[layer] ?? LAYER_COLORS.inner;
  return palette[indexInLayer % palette.length];
}

// ─── Geometry helpers ─────────────────────────────────────────────────────────
const TOTAL = 12;
const ANGLE = (2 * Math.PI) / TOTAL;
const GAP = 0.025; // radians gap between segments
const START = -Math.PI / 2; // top

function polar(cx: number, cy: number, r: number, a: number) {
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

function arcPath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  sa: number,
  ea: number,
): string {
  const s = sa + GAP / 2;
  const e = ea - GAP / 2;
  const p1 = polar(cx, cy, innerR, s);
  const p2 = polar(cx, cy, outerR, s);
  const p3 = polar(cx, cy, outerR, e);
  const p4 = polar(cx, cy, innerR, e);
  const la = e - s > Math.PI ? 1 : 0;
  return [
    `M ${p1.x} ${p1.y}`,
    `L ${p2.x} ${p2.y}`,
    `A ${outerR} ${outerR} 0 ${la} 1 ${p3.x} ${p3.y}`,
    `L ${p4.x} ${p4.y}`,
    `A ${innerR} ${innerR} 0 ${la} 0 ${p1.x} ${p1.y}`,
    "Z",
  ].join(" ");
}

// ─── Animated segment ─────────────────────────────────────────────────────────
interface SegmentProps {
  cx: number;
  cy: number;
  innerR: number;
  maxR: number;
  startAngle: number;
  score: number; // 0-10
  color: string;
  label: string;
  emoji: string;
  labelR: number;
  index: number;
  isHovered: boolean;
  onHover: (i: number | null) => void;
  onClick: () => void;
}

function WheelSegment({
  cx,
  cy,
  innerR,
  maxR,
  startAngle,
  score,
  color,
  label,
  emoji,
  labelR,
  index,
  isHovered,
  onHover,
  onClick,
}: SegmentProps) {
  const endAngle = startAngle + ANGLE;
  const midAngle = startAngle + ANGLE / 2;

  // Animated score ratio
  const animatedRatio = useMotionValue(0);
  const springRatio = useSpring(animatedRatio, {
    stiffness: 140,
    damping: 22,
    restDelta: 0.001,
  });

  const [displayRatio, setDisplayRatio] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      animatedRatio.set(Math.max(0.04, Math.min(10, score) / 10));
    }, index * 80);
    return () => clearTimeout(timer);
  }, [score, index, animatedRatio]);

  useEffect(() => {
    const unsubscribe = springRatio.on("change", (v) => setDisplayRatio(v));
    return unsubscribe;
  }, [springRatio]);

  const outerR = innerR + (maxR - innerR) * displayRatio;
  const bgPath = arcPath(cx, cy, innerR, maxR, startAngle, endAngle);
  const filledPath = arcPath(cx, cy, innerR, outerR, startAngle, endAngle);
  const hoverPath = arcPath(cx, cy, innerR, maxR + 6, startAngle, endAngle);

  // Label positioning
  const lp = polar(cx, cy, labelR, midAngle);
  const cos = Math.cos(midAngle);
  const textAnchor = cos > 0.18 ? "start" : cos < -0.18 ? "end" : "middle";

  // Score text inside segment (only when filled enough)
  const scoreMidR = innerR + (outerR - innerR) * 0.62;
  const sp = polar(cx, cy, scoreMidR, midAngle);

  return (
    <g
      className={cn("cursor-pointer", isHovered && "drop-shadow-lg")}
      onClick={onClick}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      }}
      tabIndex={0}
      aria-label={`${label}: ${score}/10. Click to open.`}
      data-ocid={`wheel.segment.${index + 1}`}
    >
      {/* Hover highlight ring */}
      {isHovered && (
        <path
          d={hoverPath}
          fill={color}
          fillOpacity={0.08}
          stroke={color}
          strokeWidth={1}
          strokeOpacity={0.3}
        />
      )}

      {/* Empty background segment */}
      <path
        d={bgPath}
        fill={`${color}16`}
        stroke="oklch(var(--background) / 0.8)"
        strokeWidth={0.6}
      />

      {/* Filled score segment */}
      <path
        d={filledPath}
        fill={color}
        fillOpacity={isHovered ? 0.9 : 0.75}
        stroke="oklch(var(--background) / 0.9)"
        strokeWidth={0.8}
        style={{ transition: "fill-opacity 0.2s" }}
      />

      {/* Score number inside segment */}
      {displayRatio > 0.25 && (
        <text
          x={sp.x}
          y={sp.y}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={9}
          fill="white"
          fillOpacity={0.9}
          fontWeight={700}
          fontFamily="Space Grotesk, sans-serif"
        >
          {score}
        </text>
      )}

      {/* Outer label */}
      <text
        x={lp.x}
        y={lp.y}
        textAnchor={textAnchor}
        dominantBaseline="middle"
        fontSize={isHovered ? 11 : 10}
        fill={isHovered ? color : "oklch(var(--foreground) / 0.65)"}
        fontFamily="DM Sans, sans-serif"
        fontWeight={isHovered ? 600 : 400}
        style={{ transition: "font-size 0.15s, fill 0.2s" }}
      >
        {label}
      </text>

      {/* Emoji at label when hovered */}
      {isHovered && (
        <text
          x={lp.x + (cos > 0.18 ? -14 : cos < -0.18 ? 14 : 0)}
          y={lp.y - 12}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={11}
        >
          {emoji}
        </text>
      )}
    </g>
  );
}

// ─── Tooltip ──────────────────────────────────────────────────────────────────
interface TooltipProps {
  area: EnrichedLifeArea & { color: string };
  cx: number;
  cy: number;
  maxR: number;
  index: number;
}

function SegmentTooltip({ area, cx, cy, maxR, index }: TooltipProps) {
  const midAngle = START + index * ANGLE + ANGLE / 2;
  const tipR = maxR * 0.55;
  const tp = polar(cx, cy, tipR, midAngle);
  const score = area.score;
  const barWidth = 48;

  return (
    <g style={{ pointerEvents: "none" }}>
      <rect
        x={tp.x - 38}
        y={tp.y - 28}
        width={76}
        height={52}
        rx={8}
        fill="oklch(var(--popover))"
        stroke={area.color}
        strokeWidth={1}
        strokeOpacity={0.5}
        opacity={0.97}
      />
      <text
        x={tp.x}
        y={tp.y - 14}
        textAnchor="middle"
        fontSize={11}
        fill="oklch(var(--foreground))"
        fontWeight={600}
        fontFamily="Space Grotesk, sans-serif"
      >
        {area.emoji} {area.label}
      </text>
      <text
        x={tp.x}
        y={tp.y + 2}
        textAnchor="middle"
        fontSize={14}
        fill={area.color}
        fontWeight={700}
        fontFamily="Space Grotesk, sans-serif"
      >
        {score}/10
      </text>
      {/* Mini score bar */}
      <rect
        x={tp.x - barWidth / 2}
        y={tp.y + 12}
        width={barWidth}
        height={4}
        rx={2}
        fill={`${area.color}33`}
      />
      <rect
        x={tp.x - barWidth / 2}
        y={tp.y + 12}
        width={(score / 10) * barWidth}
        height={4}
        rx={2}
        fill={area.color}
        fillOpacity={0.85}
      />
    </g>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export interface LifeWheelFullProps {
  areas: EnrichedLifeArea[];
  lifeScore: number;
  size?: number;
  onSegmentClick?: (areaId: string) => void;
  className?: string;
  showLabels?: boolean;
}

export function LifeWheelFull({
  areas,
  lifeScore,
  size = 480,
  onSegmentClick,
  className,
  showLabels = true,
}: LifeWheelFullProps) {
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2 - (showLabels ? 44 : 8);
  const innerR = maxR * 0.1;
  const labelR = maxR + (showLabels ? 20 : 0);

  // Track layer index per segment
  const layerCounters: Record<string, number> = {
    inner: 0,
    relationship: 0,
    external: 0,
  };

  const segmentData = LIFE_AREAS.map((meta, i) => {
    const enriched = areas.find((a) => a.id === meta.id);
    const layerIdx = layerCounters[meta.layer]++;
    const color = getSegmentColor(meta.layer, layerIdx);
    const sa = START + i * ANGLE;
    return {
      ...meta,
      score: enriched?.score ?? 0,
      scoreRecord: enriched?.scoreRecord,
      color,
      startAngle: sa,
      index: i,
    };
  });

  const hoveredArea = hoveredIndex !== null ? segmentData[hoveredIndex] : null;

  const handleClick = (areaId: string) => {
    if (onSegmentClick) {
      onSegmentClick(areaId);
    } else {
      navigate({ to: "/area/$areaId", params: { areaId } });
    }
  };

  return (
    <div
      className={cn("relative inline-block", className)}
      style={{ width: size, height: size }}
      data-ocid="life-wheel-full.canvas_target"
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-labelledby="wheel-full-title"
        style={{ overflow: "visible" }}
      >
        <title id="wheel-full-title">Life Wheel — 12 Life Areas</title>

        {/* Outer glow ring */}
        <circle
          cx={cx}
          cy={cy}
          r={maxR + 2}
          fill="none"
          stroke="oklch(var(--border) / 0.15)"
          strokeWidth={1}
        />

        {/* Dark background disk */}
        <circle cx={cx} cy={cy} r={maxR} fill="oklch(0.11 0 0 / 0.85)" />

        {/* Concentric guide rings */}
        {[0.25, 0.5, 0.75].map((ratio) => (
          <circle
            key={ratio}
            cx={cx}
            cy={cy}
            r={innerR + (maxR - innerR) * ratio}
            fill="none"
            stroke="oklch(var(--border) / 0.08)"
            strokeWidth={0.5}
            strokeDasharray="2 5"
          />
        ))}

        {/* All segments */}
        {segmentData.map((seg) => (
          <WheelSegment
            key={seg.id}
            cx={cx}
            cy={cy}
            innerR={innerR}
            maxR={maxR}
            startAngle={seg.startAngle}
            score={seg.score}
            color={seg.color}
            label={seg.label}
            emoji={seg.emoji}
            labelR={labelR}
            index={seg.index}
            isHovered={hoveredIndex === seg.index}
            onHover={setHoveredIndex}
            onClick={() => handleClick(seg.id)}
          />
        ))}

        {/* Center hub */}
        <circle
          cx={cx}
          cy={cy}
          r={innerR * 1.1}
          fill="oklch(0.14 0 0)"
          stroke="oklch(var(--border) / 0.3)"
          strokeWidth={0.5}
        />

        {/* Life Score in center */}
        <text
          x={cx}
          y={cy - 6}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={20}
          fill="oklch(var(--foreground) / 0.95)"
          fontWeight={700}
          fontFamily="Space Grotesk, sans-serif"
          data-ocid="wheel.life_score"
        >
          {lifeScore}
        </text>
        <text
          x={cx}
          y={cy + 10}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={6.5}
          fill="oklch(var(--foreground) / 0.4)"
          fontFamily="DM Sans, sans-serif"
          letterSpacing="0.1em"
        >
          LIFE SCORE
        </text>

        {/* Tooltip overlay */}
        {hoveredArea && hoveredIndex !== null && (
          <SegmentTooltip
            area={hoveredArea}
            cx={cx}
            cy={cy}
            maxR={maxR}
            index={hoveredIndex}
          />
        )}
      </svg>
    </div>
  );
}
