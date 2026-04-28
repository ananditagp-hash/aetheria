import { i as interpolate, g as frame, h as isMotionValue, J as JSAnimation, k as useConstant, l as motionValue, r as reactExports, M as MotionConfigContext, n as useIsomorphicLayoutEffect, o as cancelFrame, p as collectMotionValues, c as createLucideIcon, u as useNavigate, j as jsxRuntimeExports, a as cn, b as useAppStore, d as useAriaInsights, S as Skeleton, m as motion, T as TrendingUp, q as TrendingDown } from "./index-DjarlSE5.js";
import { A as ARIAInsightCard } from "./ARIAInsightCard-CmoQmPJ_.js";
import { L as LIFE_AREAS } from "./index-BOKtvPtL.js";
import { u as useLifeAreas } from "./useLifeAreas-DNnV_9BZ.js";
function transform(...args) {
  const useImmediate = !Array.isArray(args[0]);
  const argOffset = useImmediate ? 0 : -1;
  const inputValue = args[0 + argOffset];
  const inputRange = args[1 + argOffset];
  const outputRange = args[2 + argOffset];
  const options = args[3 + argOffset];
  const interpolator = interpolate(inputRange, outputRange, options);
  return useImmediate ? interpolator(inputValue) : interpolator;
}
function attachFollow(value, source, options = {}) {
  const initialValue = value.get();
  let activeAnimation = null;
  let latestValue = initialValue;
  let latestSetter;
  const unit = typeof initialValue === "string" ? initialValue.replace(/[\d.-]/g, "") : void 0;
  const stopAnimation = () => {
    if (activeAnimation) {
      activeAnimation.stop();
      activeAnimation = null;
    }
    value.animation = void 0;
  };
  const startAnimation = () => {
    const currentValue = asNumber(value.get());
    const targetValue = asNumber(latestValue);
    if (currentValue === targetValue) {
      stopAnimation();
      return;
    }
    const velocity = activeAnimation ? activeAnimation.getGeneratorVelocity() : value.getVelocity();
    stopAnimation();
    activeAnimation = new JSAnimation({
      keyframes: [currentValue, targetValue],
      velocity,
      // Default to spring if no type specified (matches useSpring behavior)
      type: "spring",
      restDelta: 1e-3,
      restSpeed: 0.01,
      ...options,
      onUpdate: latestSetter
    });
  };
  const scheduleAnimation = () => {
    var _a;
    startAnimation();
    value.animation = activeAnimation ?? void 0;
    (_a = value["events"].animationStart) == null ? void 0 : _a.notify();
    activeAnimation == null ? void 0 : activeAnimation.then(() => {
      var _a2;
      value.animation = void 0;
      (_a2 = value["events"].animationComplete) == null ? void 0 : _a2.notify();
    });
  };
  value.attach((v, set) => {
    latestValue = v;
    latestSetter = (latest) => set(parseValue(latest, unit));
    frame.postRender(scheduleAnimation);
  }, stopAnimation);
  if (isMotionValue(source)) {
    let skipNextAnimation = options.skipInitialAnimation === true;
    const removeSourceOnChange = source.on("change", (v) => {
      if (skipNextAnimation) {
        skipNextAnimation = false;
        value.jump(parseValue(v, unit), false);
      } else {
        value.set(parseValue(v, unit));
      }
    });
    const removeValueOnDestroy = value.on("destroy", removeSourceOnChange);
    return () => {
      removeSourceOnChange();
      removeValueOnDestroy();
    };
  }
  return stopAnimation;
}
function parseValue(v, unit) {
  return unit ? v + unit : v;
}
function asNumber(v) {
  return typeof v === "number" ? v : parseFloat(v);
}
function useMotionValue(initial) {
  const value = useConstant(() => motionValue(initial));
  const { isStatic } = reactExports.useContext(MotionConfigContext);
  if (isStatic) {
    const [, setLatest] = reactExports.useState(initial);
    reactExports.useEffect(() => value.on("change", setLatest), []);
  }
  return value;
}
function useCombineMotionValues(values, combineValues) {
  const value = useMotionValue(combineValues());
  const updateValue = () => value.set(combineValues());
  updateValue();
  useIsomorphicLayoutEffect(() => {
    const scheduleUpdate = () => frame.preRender(updateValue, false, true);
    const subscriptions = values.map((v) => v.on("change", scheduleUpdate));
    return () => {
      subscriptions.forEach((unsubscribe) => unsubscribe());
      cancelFrame(updateValue);
    };
  });
  return value;
}
function useComputed(compute) {
  collectMotionValues.current = [];
  compute();
  const value = useCombineMotionValues(collectMotionValues.current, compute);
  collectMotionValues.current = void 0;
  return value;
}
function useTransform(input, inputRangeOrTransformer, outputRangeOrMap, options) {
  if (typeof input === "function") {
    return useComputed(input);
  }
  const outputRange = outputRangeOrMap;
  const transformer = transform(inputRangeOrTransformer, outputRange, options);
  const result = Array.isArray(input) ? useListTransform(input, transformer) : useListTransform([input], ([latest]) => transformer(latest));
  const inputAccelerate = !Array.isArray(input) ? input.accelerate : void 0;
  if (inputAccelerate && !inputAccelerate.isTransformed && typeof inputRangeOrTransformer !== "function" && Array.isArray(outputRangeOrMap) && (options == null ? void 0 : options.clamp) !== false) {
    result.accelerate = {
      ...inputAccelerate,
      times: inputRangeOrTransformer,
      keyframes: outputRangeOrMap,
      isTransformed: true,
      ...{}
    };
  }
  return result;
}
function useListTransform(values, transformer) {
  const latest = useConstant(() => []);
  return useCombineMotionValues(values, () => {
    latest.length = 0;
    const numValues = values.length;
    for (let i = 0; i < numValues; i++) {
      latest[i] = values[i].get();
    }
    return transformer(latest);
  });
}
function useFollowValue(source, options = {}) {
  const { isStatic } = reactExports.useContext(MotionConfigContext);
  const getFromSource = () => isMotionValue(source) ? source.get() : source;
  if (isStatic) {
    return useTransform(getFromSource);
  }
  const value = useMotionValue(getFromSource());
  reactExports.useInsertionEffect(() => {
    return attachFollow(value, source, options);
  }, [value, JSON.stringify(options)]);
  return value;
}
function useSpring(source, options = {}) {
  return useFollowValue(source, { type: "spring", ...options });
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
const LAYER_COLORS = {
  inner: ["#22d3ee", "#34d399", "#10b981", "#6ee7b7"],
  relationship: ["#f9a8d4", "#fb923c", "#fbbf24", "#f472b6"],
  external: ["#818cf8", "#a78bfa", "#60a5fa", "#38bdf8"]
};
function getSegmentColor(layer, indexInLayer) {
  const palette = LAYER_COLORS[layer] ?? LAYER_COLORS.inner;
  return palette[indexInLayer % palette.length];
}
const TOTAL = 12;
const ANGLE = 2 * Math.PI / TOTAL;
const GAP = 0.025;
const START = -Math.PI / 2;
function polar(cx, cy, r, a) {
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}
function arcPath(cx, cy, innerR, outerR, sa, ea) {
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
    "Z"
  ].join(" ");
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
  onClick
}) {
  const endAngle = startAngle + ANGLE;
  const midAngle = startAngle + ANGLE / 2;
  const animatedRatio = useMotionValue(0);
  const springRatio = useSpring(animatedRatio, {
    stiffness: 140,
    damping: 22,
    restDelta: 1e-3
  });
  const [displayRatio, setDisplayRatio] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const timer = setTimeout(() => {
      animatedRatio.set(Math.max(0.04, Math.min(10, score) / 10));
    }, index * 80);
    return () => clearTimeout(timer);
  }, [score, index, animatedRatio]);
  reactExports.useEffect(() => {
    const unsubscribe = springRatio.on("change", (v) => setDisplayRatio(v));
    return unsubscribe;
  }, [springRatio]);
  const outerR = innerR + (maxR - innerR) * displayRatio;
  const bgPath = arcPath(cx, cy, innerR, maxR, startAngle, endAngle);
  const filledPath = arcPath(cx, cy, innerR, outerR, startAngle, endAngle);
  const hoverPath = arcPath(cx, cy, innerR, maxR + 6, startAngle, endAngle);
  const lp = polar(cx, cy, labelR, midAngle);
  const cos = Math.cos(midAngle);
  const textAnchor = cos > 0.18 ? "start" : cos < -0.18 ? "end" : "middle";
  const scoreMidR = innerR + (outerR - innerR) * 0.62;
  const sp = polar(cx, cy, scoreMidR, midAngle);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "g",
    {
      className: cn("cursor-pointer", isHovered && "drop-shadow-lg"),
      onClick,
      onMouseEnter: () => onHover(index),
      onMouseLeave: () => onHover(null),
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      },
      tabIndex: 0,
      "aria-label": `${label}: ${score}/10. Click to open.`,
      "data-ocid": `wheel.segment.${index + 1}`,
      children: [
        isHovered && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: hoverPath,
            fill: color,
            fillOpacity: 0.08,
            stroke: color,
            strokeWidth: 1,
            strokeOpacity: 0.3
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: bgPath,
            fill: `${color}16`,
            stroke: "oklch(var(--background) / 0.8)",
            strokeWidth: 0.6
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: filledPath,
            fill: color,
            fillOpacity: isHovered ? 0.9 : 0.75,
            stroke: "oklch(var(--background) / 0.9)",
            strokeWidth: 0.8,
            style: { transition: "fill-opacity 0.2s" }
          }
        ),
        displayRatio > 0.25 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: sp.x,
            y: sp.y,
            textAnchor: "middle",
            dominantBaseline: "middle",
            fontSize: 9,
            fill: "white",
            fillOpacity: 0.9,
            fontWeight: 700,
            fontFamily: "Space Grotesk, sans-serif",
            children: score
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: lp.x,
            y: lp.y,
            textAnchor,
            dominantBaseline: "middle",
            fontSize: isHovered ? 11 : 10,
            fill: isHovered ? color : "oklch(var(--foreground) / 0.65)",
            fontFamily: "DM Sans, sans-serif",
            fontWeight: isHovered ? 600 : 400,
            style: { transition: "font-size 0.15s, fill 0.2s" },
            children: label
          }
        ),
        isHovered && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: lp.x + (cos > 0.18 ? -14 : cos < -0.18 ? 14 : 0),
            y: lp.y - 12,
            textAnchor: "middle",
            dominantBaseline: "middle",
            fontSize: 11,
            children: emoji
          }
        )
      ]
    }
  );
}
function SegmentTooltip({ area, cx, cy, maxR, index }) {
  const midAngle = START + index * ANGLE + ANGLE / 2;
  const tipR = maxR * 0.55;
  const tp = polar(cx, cy, tipR, midAngle);
  const score = area.score;
  const barWidth = 48;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { style: { pointerEvents: "none" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "rect",
      {
        x: tp.x - 38,
        y: tp.y - 28,
        width: 76,
        height: 52,
        rx: 8,
        fill: "oklch(var(--popover))",
        stroke: area.color,
        strokeWidth: 1,
        strokeOpacity: 0.5,
        opacity: 0.97
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "text",
      {
        x: tp.x,
        y: tp.y - 14,
        textAnchor: "middle",
        fontSize: 11,
        fill: "oklch(var(--foreground))",
        fontWeight: 600,
        fontFamily: "Space Grotesk, sans-serif",
        children: [
          area.emoji,
          " ",
          area.label
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "text",
      {
        x: tp.x,
        y: tp.y + 2,
        textAnchor: "middle",
        fontSize: 14,
        fill: area.color,
        fontWeight: 700,
        fontFamily: "Space Grotesk, sans-serif",
        children: [
          score,
          "/10"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "rect",
      {
        x: tp.x - barWidth / 2,
        y: tp.y + 12,
        width: barWidth,
        height: 4,
        rx: 2,
        fill: `${area.color}33`
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "rect",
      {
        x: tp.x - barWidth / 2,
        y: tp.y + 12,
        width: score / 10 * barWidth,
        height: 4,
        rx: 2,
        fill: area.color,
        fillOpacity: 0.85
      }
    )
  ] });
}
function LifeWheelFull({
  areas,
  lifeScore,
  size = 480,
  onSegmentClick,
  className,
  showLabels = true
}) {
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = reactExports.useState(null);
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2 - (showLabels ? 44 : 8);
  const innerR = maxR * 0.1;
  const labelR = maxR + (showLabels ? 20 : 0);
  const layerCounters = {
    inner: 0,
    relationship: 0,
    external: 0
  };
  const segmentData = LIFE_AREAS.map((meta, i) => {
    const enriched = areas.find((a) => a.id === meta.id);
    const layerIdx = layerCounters[meta.layer]++;
    const color = getSegmentColor(meta.layer, layerIdx);
    const sa = START + i * ANGLE;
    return {
      ...meta,
      score: (enriched == null ? void 0 : enriched.score) ?? 0,
      scoreRecord: enriched == null ? void 0 : enriched.scoreRecord,
      color,
      startAngle: sa,
      index: i
    };
  });
  const hoveredArea = hoveredIndex !== null ? segmentData[hoveredIndex] : null;
  const handleClick = (areaId) => {
    if (onSegmentClick) {
      onSegmentClick(areaId);
    } else {
      navigate({ to: "/area/$areaId", params: { areaId } });
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn("relative inline-block", className),
      style: { width: size, height: size },
      "data-ocid": "life-wheel-full.canvas_target",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "svg",
        {
          width: size,
          height: size,
          viewBox: `0 0 ${size} ${size}`,
          role: "img",
          "aria-labelledby": "wheel-full-title",
          style: { overflow: "visible" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("title", { id: "wheel-full-title", children: "Life Wheel — 12 Life Areas" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "circle",
              {
                cx,
                cy,
                r: maxR + 2,
                fill: "none",
                stroke: "oklch(var(--border) / 0.15)",
                strokeWidth: 1
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx, cy, r: maxR, fill: "oklch(0.11 0 0 / 0.85)" }),
            [0.25, 0.5, 0.75].map((ratio) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "circle",
              {
                cx,
                cy,
                r: innerR + (maxR - innerR) * ratio,
                fill: "none",
                stroke: "oklch(var(--border) / 0.08)",
                strokeWidth: 0.5,
                strokeDasharray: "2 5"
              },
              ratio
            )),
            segmentData.map((seg) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              WheelSegment,
              {
                cx,
                cy,
                innerR,
                maxR,
                startAngle: seg.startAngle,
                score: seg.score,
                color: seg.color,
                label: seg.label,
                emoji: seg.emoji,
                labelR,
                index: seg.index,
                isHovered: hoveredIndex === seg.index,
                onHover: setHoveredIndex,
                onClick: () => handleClick(seg.id)
              },
              seg.id
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "circle",
              {
                cx,
                cy,
                r: innerR * 1.1,
                fill: "oklch(0.14 0 0)",
                stroke: "oklch(var(--border) / 0.3)",
                strokeWidth: 0.5
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "text",
              {
                x: cx,
                y: cy - 6,
                textAnchor: "middle",
                dominantBaseline: "middle",
                fontSize: 20,
                fill: "oklch(var(--foreground) / 0.95)",
                fontWeight: 700,
                fontFamily: "Space Grotesk, sans-serif",
                "data-ocid": "wheel.life_score",
                children: lifeScore
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "text",
              {
                x: cx,
                y: cy + 10,
                textAnchor: "middle",
                dominantBaseline: "middle",
                fontSize: 6.5,
                fill: "oklch(var(--foreground) / 0.4)",
                fontFamily: "DM Sans, sans-serif",
                letterSpacing: "0.1em",
                children: "LIFE SCORE"
              }
            ),
            hoveredArea && hoveredIndex !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(
              SegmentTooltip,
              {
                area: hoveredArea,
                cx,
                cy,
                maxR,
                index: hoveredIndex
              }
            )
          ]
        }
      )
    }
  );
}
const LAYER_LEGEND = [
  {
    color: "#22d3ee",
    label: "Inner World",
    sublabel: "Mind · Health · Spirit · Creativity"
  },
  {
    color: "#f9a8d4",
    label: "Relationship World",
    sublabel: "Love · Family · Friendship · Community"
  },
  {
    color: "#818cf8",
    label: "External World",
    sublabel: "Career · Finance · Adventure · Environment"
  }
];
function getAriaWheelReading(lifeScore, areas) {
  const sorted = [...areas].sort((a, b) => b.score - a.score);
  const strongest = sorted.slice(0, 2).map((a) => a.label).join(" and ");
  const weakest = sorted.slice(-2).map((a) => a.label).join(" and ");
  const innerAvg = areas.filter((a) => a.layer === "inner").reduce((s, a) => s + a.score, 0) / 4;
  const externalAvg = areas.filter((a) => a.layer === "external").reduce((s, a) => s + a.score, 0) / 4;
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
function ScoreDelta({ score }) {
  const trending = score >= 6;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "flex items-center gap-1 text-xs font-semibold",
      style: { color: trending ? "#34d399" : "#f472b6" },
      children: [
        trending ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "w-3.5 h-3.5" }),
        score
      ]
    }
  );
}
function AreaRow({ label, emoji, score, color, areaId, index }) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.button,
    {
      type: "button",
      className: "w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/20 hover:bg-muted/40 transition-smooth text-left group",
      initial: { opacity: 0, x: -8 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: 0.05 * index, duration: 0.35 },
      onClick: () => navigate({ to: "/area/$areaId", params: { areaId } }),
      "data-ocid": `wheel.area_row.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg w-7 text-center", children: emoji }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground/85 truncate", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "text-xs font-bold ml-2 tabular-nums",
                style: { color },
                children: [
                  score,
                  "/10"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1.5 rounded-full bg-muted/30 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "h-full rounded-full",
              style: { background: color },
              initial: { width: 0 },
              animate: { width: `${score / 10 * 100}%` },
              transition: { duration: 0.8, delay: 0.1 * index, ease: "easeOut" }
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors flex-shrink-0" })
      ]
    }
  );
}
function LifeWheelPage() {
  const { areas, lifeScore, isLoading } = useLifeAreas();
  const ariaMood = useAppStore((s) => s.ariaMood);
  const { data: insights = [], isLoading: insightsLoading } = useAriaInsights(null);
  const LAYER_COLORS2 = {
    inner: ["#22d3ee", "#34d399", "#10b981", "#6ee7b7"],
    relationship: ["#f9a8d4", "#fb923c", "#fbbf24", "#f472b6"],
    external: ["#818cf8", "#a78bfa", "#60a5fa", "#38bdf8"]
  };
  const layerCounters = {
    inner: 0,
    relationship: 0,
    external: 0
  };
  const coloredAreas = areas.map((a) => {
    const palette = LAYER_COLORS2[a.layer] ?? LAYER_COLORS2.inner;
    const color = palette[layerCounters[a.layer]++ % palette.length];
    return { ...a, color };
  });
  const ariaReading = getAriaWheelReading(lifeScore, coloredAreas);
  const latestInsight = insights[0];
  const innerAreas = coloredAreas.filter((a) => a.layer === "inner");
  const relationshipAreas = coloredAreas.filter(
    (a) => a.layer === "relationship"
  );
  const externalAreas = coloredAreas.filter((a) => a.layer === "external");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "px-4 md:px-6 py-6 max-w-5xl mx-auto space-y-6",
      "data-ocid": "wheel.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl md:text-3xl font-bold text-foreground", children: "Life Wheel" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Your life across all 12 dimensions — honest, real-time, beautiful." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[auto,1fr] gap-6 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-5", children: [
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-[400px] h-[400px] rounded-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.92 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.7, ease: [0.34, 1.3, 0.64, 1] },
                "data-ocid": "wheel.svg_container",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  LifeWheelFull,
                  {
                    areas: coloredAreas,
                    lifeScore,
                    size: 420,
                    showLabels: true
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "flex flex-wrap gap-4 justify-center",
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.5 },
                "data-ocid": "wheel.legend",
                children: LAYER_LEGEND.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center gap-1 text-center",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-2.5 h-2.5 rounded-full",
                            style: {
                              background: l.color,
                              boxShadow: `0 0 6px ${l.color}88`
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground/70", children: l.label })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/50", children: l.sublabel })
                    ]
                  },
                  l.label
                ))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "card-elevated px-6 py-4 flex items-center gap-4 w-full max-w-xs",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 0.6 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-widest text-muted-foreground/50 font-semibold mb-0.5", children: "Life Score" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl font-bold text-foreground tabular-nums", children: isLoading ? "—" : lifeScore })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-right", children: [
                    !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(ScoreDelta, { score: lifeScore }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground/50 mt-1", children: "Average across all 12 areas" })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.3 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50 mb-2 flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-[1px] bg-accent/40 block" }),
                    "ARIA's Weekly Reading"
                  ] }),
                  insightsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-2xl" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ARIAInsightCard,
                    {
                      text: (latestInsight == null ? void 0 : latestInsight.text) ?? ariaReading,
                      mood: ariaMood,
                      timestamp: latestInsight ? new Date(Number(latestInsight.timestamp / 1000000n)) : void 0
                    }
                  )
                ]
              }
            ),
            [
              { label: "🌿 Inner World", areas: innerAreas },
              { label: "🤝 Relationship World", areas: relationshipAreas },
              { label: "🚀 External World", areas: externalAreas }
            ].map((group, gi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.35 + gi * 0.1 },
                className: "space-y-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-[10px] uppercase tracking-[0.18em] font-semibold text-muted-foreground/50", children: group.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: group.areas.map((area, ai) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    AreaRow,
                    {
                      label: area.label,
                      emoji: area.emoji,
                      score: area.score,
                      color: area.color,
                      areaId: area.id,
                      index: gi * 4 + ai
                    },
                    area.id
                  )) })
                ]
              },
              group.label
            ))
          ] })
        ] })
      ]
    }
  );
}
export {
  LifeWheelPage as default
};
