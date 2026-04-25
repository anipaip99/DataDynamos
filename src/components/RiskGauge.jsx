import { useEffect, useState } from "react";
import { motion, useAnimation, animate } from "framer-motion";

// ── Config ─────────────────────────────────────────────────
const GAUGE_CONFIG = {
  cx:          160,
  cy:          160,
  radius:      120,
  strokeWidth: 18,
  startAngle:  -220,   // degrees — bottom-left
  endAngle:    40,     // degrees — bottom-right
};

// Risk zones painted on the arc
const ZONES = [
  { from: 0,   to: 33,  color: "#10b981", label: "SAFE"   },
  { from: 33,  to: 66,  color: "#f59e0b", label: "MEDIUM" },
  { from: 66,  to: 100, color: "#ef4444", label: "HIGH"   },
];

// ── Helpers ────────────────────────────────────────────────
function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx, cy, r, startDeg, endDeg) {
  const s    = polarToCartesian(cx, cy, r, startDeg);
  const e    = polarToCartesian(cx, cy, r, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
}

function scoreToAngle(score) {
  const { startAngle, endAngle } = GAUGE_CONFIG;
  const clamped = Math.max(0, Math.min(100, score));
  return startAngle + (clamped / 100) * (endAngle - startAngle);
}

function scoreToColor(score) {
  if (score >= 66) return "#ef4444";
  if (score >= 33) return "#f59e0b";
  return "#10b981";
}

function scoreToLabel(score) {
  if (score >= 66) return "HIGH RISK";
  if (score >= 33) return "MEDIUM RISK";
  return "SAFE";
}

// ── Animated counter hook ──────────────────────────────────
function useAnimatedNumber(target, duration = 1.5) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const controls = animate(0, target, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return controls.stop;
  }, [target, duration]);
  return display;
}

// ── Zone arc segments ──────────────────────────────────────
function ZoneArc({ zone, index }) {
  const { cx, cy, radius, startAngle, endAngle } = GAUGE_CONFIG;
  const totalSpan = endAngle - startAngle;
  const zStart    = startAngle + (zone.from / 100) * totalSpan;
  const zEnd      = startAngle + (zone.to   / 100) * totalSpan;

  return (
    <motion.path
      d={describeArc(cx, cy, radius, zStart, zEnd)}
      stroke={zone.color}
      strokeWidth={GAUGE_CONFIG.strokeWidth}
      strokeLinecap="butt"
      fill="none"
      opacity={0.25}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 0.25 }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
    />
  );
}

// ── Needle ─────────────────────────────────────────────────
function Needle({ score }) {
  const { cx, cy, radius } = GAUGE_CONFIG;
  const angle              = scoreToAngle(score);
  const color              = scoreToColor(score);
  const needleLen          = radius - 10;

  const tip = polarToCartesian(cx, cy, needleLen, angle);
  const bl  = polarToCartesian(cx, cy, 12, angle - 90);
  const br  = polarToCartesian(cx, cy, 12, angle + 90);

  return (
    <motion.g
      initial={{ rotate: scoreToAngle(0), originX: cx, originY: cy }}
      animate={{ rotate: angle }}
      transition={{ type: "spring", stiffness: 60, damping: 18, delay: 0.5 }}
      style={{ originX: `${cx}px`, originY: `${cy}px` }}
    >
      {/* Needle body */}
      <motion.polygon
        points={`${tip.x},${tip.y} ${bl.x},${bl.y} ${br.x},${br.y}`}
        fill={color}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      />
      {/* Needle glow */}
      <motion.polygon
        points={`${tip.x},${tip.y} ${bl.x},${bl.y} ${br.x},${br.y}`}
        fill={color}
        opacity={0.3}
        filter="blur(4px)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 0.6 }}
      />
    </motion.g>
  );
}

// ── Main RiskGauge component ───────────────────────────────
export default function RiskGauge({ score = 0 }) {
  const { cx, cy, radius, strokeWidth, startAngle, endAngle } = GAUGE_CONFIG;
  const displayScore  = useAnimatedNumber(score);
  const activeColor   = scoreToColor(score);
  const activeLabel   = scoreToLabel(score);
  const activeAngle   = scoreToAngle(score);
  const totalSpan     = endAngle - startAngle;

  // Tick marks
  const ticks = Array.from({ length: 11 }, (_, i) => i * 10);

  return (
    <div className="flex flex-col items-center">
      {/* Gauge SVG */}
      <div className="relative">
        <svg width={320} height={210} viewBox="0 0 320 220">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background track */}
          <path
            d={describeArc(cx, cy, radius, startAngle, endAngle)}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={strokeWidth + 4}
            strokeLinecap="round"
            fill="none"
          />

          {/* Zone arcs */}
          {ZONES.map((z, i) => <ZoneArc key={i} zone={z} index={i} />)}

          {/* Active progress arc */}
          <motion.path
            d={describeArc(cx, cy, radius, startAngle, endAngle)}
            stroke={activeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill="none"
            filter="url(#glow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: score / 100 }}
            transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
            style={{ pathOffset: 0 }}
          />

          {/* Tick marks */}
          {ticks.map((pct) => {
            const tickAngle = startAngle + (pct / 100) * totalSpan;
            const outer = polarToCartesian(cx, cy, radius + strokeWidth / 2 + 6, tickAngle);
            const inner = polarToCartesian(cx, cy, radius - strokeWidth / 2 - 6, tickAngle);
            const isMajor = pct % 50 === 0;
            return (
              <motion.line
                key={pct}
                x1={inner.x} y1={inner.y}
                x2={outer.x} y2={outer.y}
                stroke={isMajor ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.15)"}
                strokeWidth={isMajor ? 2 : 1}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 + pct * 0.005 }}
              />
            );
          })}

          {/* Zone labels */}
          {[
            { pct: 16, text: "SAFE",   color: "#10b981" },
            { pct: 50, text: "MED",    color: "#f59e0b" },
            { pct: 83, text: "HIGH",   color: "#ef4444" },
          ].map(({ pct, text, color }) => {
            const labelAngle = startAngle + (pct / 100) * totalSpan;
            const pos = polarToCartesian(cx, cy, radius - 36, labelAngle);
            return (
              <motion.text
                key={text}
                x={pos.x} y={pos.y}
                fill={color}
                fontSize="9"
                fontWeight="700"
                textAnchor="middle"
                dominantBaseline="middle"
                letterSpacing="0.5"
                opacity={0.7}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 1 }}
              >
                {text}
              </motion.text>
            );
          })}

          {/* Needle */}
          <Needle score={score} />

          {/* Center hub */}
          <circle cx={cx} cy={cy} r={14}
                  fill="rgba(15,23,42,0.9)"
                  stroke={activeColor} strokeWidth={2} />
          <circle cx={cx} cy={cy} r={6}  fill={activeColor} />

          {/* Score number */}
          <motion.text
            x={cx} y={cy - 38}
            textAnchor="middle"
            fill="white"
            fontSize="32"
            fontWeight="700"
            letterSpacing="-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {displayScore}
          </motion.text>

          {/* /100 label */}
          <text x={cx + 28} y={cy - 26}
                fill="rgba(255,255,255,0.3)"
                fontSize="11" fontWeight="500">
            /100
          </text>

          {/* Risk label */}
          <motion.text
            x={cx} y={cy + 6}
            textAnchor="middle"
            fill={activeColor}
            fontSize="11"
            fontWeight="700"
            letterSpacing="1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {activeLabel}
          </motion.text>
        </svg>
      </div>

      {/* Legend pills */}
      <motion.div
        className="flex gap-3 mt-1"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
      >
        {ZONES.map((z) => (
          <div key={z.label}
               className="flex items-center gap-1.5 px-3 py-1 rounded-full
                          bg-white/5 border border-white/10">
            <span className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: z.color }} />
            <span className="text-xs text-slate-400 font-medium">{z.label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}