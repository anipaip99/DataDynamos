// src/components/FindingCard.jsx
import { useState } from "react";
import { Eye, EyeOff, ChevronDown, ChevronUp } from "lucide-react";

const RISK_STYLES = {
  HIGH:   { badge: "bg-red-500/15 text-red-400 border-red-500/30",   bar: "bg-red-500",    dot: "bg-red-400"    },
  MEDIUM: { badge: "bg-amber-500/15 text-amber-400 border-amber-500/30", bar: "bg-amber-500", dot: "bg-amber-400" },
  LOW:    { badge: "bg-slate-500/15 text-slate-400 border-slate-500/30", bar: "bg-slate-500", dot: "bg-slate-400" },
};

const CONF_COLORS = {
  HIGH:   "text-emerald-400",
  MEDIUM: "text-amber-400",
  LOW:    "text-slate-500",
};

export default function FindingCard({ finding, index }) {
  const [masked,    setMasked]    = useState(false);
  const [expanded,  setExpanded]  = useState(true);

  const rs   = RISK_STYLES[finding.risk] || RISK_STYLES.MEDIUM;
  const vals = masked ? finding.masked : finding.matches;

  return (
    <div
      className="rounded-xl border border-slate-700/60 bg-slate-800/50
                 backdrop-blur overflow-hidden transition-all duration-300
                 hover:border-slate-600"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700/40">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{finding.icon}</span>
          <div>
            <p className="font-semibold text-white text-sm">{finding.type}</p>
            <p className="text-slate-500 text-xs">{finding.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold
                            border uppercase tracking-wide ${rs.badge}`}>
            {finding.risk}
          </span>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-slate-500 hover:text-slate-300 transition-colors"
          >
            {expanded ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
          </button>
        </div>
      </div>

      {/* Body */}
      {expanded && (
        <div className="px-4 py-3 space-y-3">
          {/* Confidence bar */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 w-20 shrink-0">Confidence</span>
            <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div className={`h-full rounded-full transition-all duration-500 ${rs.bar}`}
                   style={{
                     width: finding.confidence === "HIGH" ? "90%"
                          : finding.confidence === "MEDIUM" ? "55%" : "25%"
                   }} />
            </div>
            <span className={`text-xs font-semibold ${CONF_COLORS[finding.confidence]}`}>
              {finding.confidence}
            </span>
          </div>

          {/* Values */}
          <div className={`rounded-lg p-3 border transition-all duration-300
                          ${masked
                            ? "bg-emerald-950/30 border-emerald-500/20"
                            : "bg-slate-900/60 border-slate-700/40"}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-500 uppercase tracking-wider">
                {masked ? "Masked values" : "Detected values"}
              </span>
              <span className={`flex items-center gap-1 text-xs ${rs.dot.replace("bg-", "text-")}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${rs.dot}`} />
                {finding.matches.length} match{finding.matches.length !== 1 ? "es" : ""}
              </span>
            </div>
            {vals.map((v, i) => (
              <code key={i}
                    className={`block text-sm font-mono py-0.5 transition-all duration-300
                                ${masked ? "text-emerald-300" : "text-cyan-300"}`}>
                {v}
              </code>
            ))}
          </div>

          {/* Toggle mask */}
          <button
            onClick={() => setMasked(!masked)}
            className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg
                        text-sm font-medium transition-all duration-200
                        ${masked
                          ? "bg-slate-700 text-slate-300 hover:bg-slate-600"
                          : "bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:opacity-90 shadow-lg"}`}
          >
            {masked
              ? <><Eye size={14}/> Show Original</>
              : <><EyeOff size={14}/> Preview Masked</>}
          </button>
        </div>
      )}
    </div>
  );
}