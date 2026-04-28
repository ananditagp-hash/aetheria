import { useNavigate } from "@tanstack/react-router";
import type { EnrichedLifeArea } from "../../hooks/useLifeAreas";
import { cn } from "../../lib/utils";
import { LIFE_AREAS } from "../../types";

interface LifeWheelMiniProps {
  areas: EnrichedLifeArea[];
  size?: number;
  interactive?: boolean;
  className?: string;
  onSegmentClick?: (areaId: string) => void;
}

const TOTAL_AREAS = 12;
const ANGLE_PER_SEGMENT = (2 * Math.PI) / TOTAL_AREAS;
// Small gap between segments in radians
const GAP = 0.04;

function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
  return {
    x: cx + r * Math.cos(angle),
    y: cy + r * Math.sin(angle),
  };
}

function buildSegmentPath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startAngle: number,
  endAngle: number,
): string {
  const sa = startAngle + GAP / 2;
  const ea = endAngle - GAP / 2;

  const p1 = polarToCartesian(cx, cy, innerR, sa);
  const p2 = polarToCartesian(cx, cy, outerR, sa);
  const p3 = polarToCartesian(cx, cy, outerR, ea);
  const p4 = polarToCartesian(cx, cy, innerR, ea);

  const largeArc = ea - sa > Math.PI ? 1 : 0;

  return [
    `M ${p1.x} ${p1.y}`,
    `L ${p2.x} ${p2.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p3.x} ${p3.y}`,
    `L ${p4.x} ${p4.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p1.x} ${p1.y}`,
    "Z",
  ].join(" ");
}

export function LifeWheelMini({
  areas,
  size = 150,
  interactive = true,
  className,
  onSegmentClick,
}: LifeWheelMiniProps) {
  const navigate = useNavigate();
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2 - 4;
  const innerR = maxR * 0.12;

  // Start from the top (-90 degrees)
  const startOffset = -Math.PI / 2;

  const orderedAreas = LIFE_AREAS.map((meta) => {
    const enriched = areas.find((a) => a.id === meta.id);
    return enriched ?? { ...meta, score: 0, scoreRecord: undefined };
  });

  const handleSegmentClick = (areaId: string) => {
    if (onSegmentClick) {
      onSegmentClick(areaId);
      return;
    }
    if (!interactive) return;
    navigate({ to: "/area/$areaId", params: { areaId } });
  };

  return (
    <div
      className={cn("relative", className)}
      style={{ width: size, height: size }}
      data-ocid="life-wheel-mini.canvas_target"
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-label="Life Wheel — overview of 12 life areas"
        role="img"
      >
        {/* Background circle */}
        <circle
          cx={cx}
          cy={cy}
          r={maxR}
          fill="oklch(var(--card) / 0.4)"
          stroke="oklch(var(--border) / 0.3)"
          strokeWidth={0.5}
        />

        {/* Segments */}
        {orderedAreas.map((area, i) => {
          const startAngle = startOffset + i * ANGLE_PER_SEGMENT;
          const endAngle = startAngle + ANGLE_PER_SEGMENT;

          // Score 0–10 → inner radius to max radius
          const scoreRatio = Math.max(0.05, Math.min(10, area.score) / 10);
          const outerR = innerR + (maxR - innerR) * scoreRatio;

          const path = buildSegmentPath(
            cx,
            cy,
            innerR,
            outerR,
            startAngle,
            endAngle,
          );

          // Background (empty) segment
          const bgPath = buildSegmentPath(
            cx,
            cy,
            innerR,
            maxR,
            startAngle,
            endAngle,
          );

          return (
            <g
              key={area.id}
              className={cn("wheel-segment", interactive && "cursor-pointer")}
              onClick={() => handleSegmentClick(area.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ")
                  handleSegmentClick(area.id);
              }}
              role={interactive ? "button" : undefined}
              tabIndex={interactive ? 0 : undefined}
              aria-label={`${area.label}: ${area.score}/10`}
              data-ocid={`life-wheel.segment.${i + 1}`}
            >
              {/* Empty background segment */}
              <path
                d={bgPath}
                fill={`${area.color}1A`}
                stroke="oklch(var(--background) / 0.6)"
                strokeWidth={0.5}
              />
              {/* Filled score segment */}
              <path
                d={path}
                fill={area.color}
                fillOpacity={0.75}
                stroke="oklch(var(--background) / 0.8)"
                strokeWidth={0.5}
              />
            </g>
          );
        })}

        {/* Center dot */}
        <circle cx={cx} cy={cy} r={innerR * 0.7} fill="oklch(var(--card))" />
        <circle
          cx={cx}
          cy={cy}
          r={innerR * 0.4}
          fill="oklch(var(--primary) / 0.5)"
        />
      </svg>
    </div>
  );
}
