import RiskGauge from "./RiskGauge";
import { useState } from "react";
import { Download, AlertTriangle, CheckCircle, Loader2, FileText } from "lucide-react";
import FindingCard from "./FindingCard";
import { downloadMasked } from "../api/sentinelApi";

export default function AlertPanel({ result, currentFile }) {
  const [downloading, setDownloading] = useState(false);
  const [dlError, setDlError] = useState(null);

  // 🚀 UPDATED: This function now forces the browser to save the file
  const handleDownload = async () => {
    if (!currentFile) return;
    setDownloading(true);
    setDlError(null);
    try {
      // 1. Get the file (Blob) from the backend
      const blob = await downloadMasked(currentFile);
      
      // 2. THE MAGIC PART: Create an invisible link to force the browser to save it
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `masked_${currentFile.name}`);
      
      // 3. Click the invisible link and clean it up
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      
    } catch (e) {
      console.error(e);
      setDlError("Failed to generate masked file. Check backend terminal.");
    } finally {
      setDownloading(false);
    }
  };

  const isRisky = result.overall_risk !== "SAFE";

  return (
    <div className="space-y-4 mt-6">

      {/* ── Status Banner ─────────────────────────────── */}
      <div className={`rounded-2xl border p-5 ${
        isRisky
          ? "bg-red-500/10 border-red-500/30"
          : "bg-emerald-500/10 border-emerald-500/30"
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isRisky
              ? <AlertTriangle className="text-red-400" size={24} />
              : <CheckCircle className="text-emerald-400" size={24} />}
            <div>
              <p className={`font-bold text-lg ${
                isRisky ? "text-red-400" : "text-emerald-400"
              }`}>
                {isRisky ? "Sensitive data detected" : "Document is clean"}
              </p>
              <p className="text-slate-400 text-xs mt-0.5">
                Scan ID:{" "}
                <span className="font-mono">{result.scan_id}</span>
                {" · "}{result.filename}
              </p>
            </div>
          </div>

          {/* Download button */}
          {isRisky && (
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="flex items-center gap-2 px-4 py-2 rounded-xl
                         text-sm font-bold bg-cyan-500 text-slate-950
                         hover:bg-cyan-400 transition-colors
                         shadow-[0_0_15px_rgba(34,211,238,0.4)]
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {downloading
                ? <Loader2 size={16} className="animate-spin" />
                : <Download size={16} />}
              {downloading ? "Masking..." : "Download Masked"}
            </button>
          )}
        </div>

        {/* Error message */}
        {dlError && (
          <p className="text-red-400 text-xs mt-3">{dlError}</p>
        )}
      </div>

      {/* ── Document Type Badge (from NLP) ────────────── */}
      {result.document_type && (
        <div className="flex items-center gap-2 px-4 py-2.5
                        rounded-xl bg-slate-800/60 border border-slate-700/50">
          <FileText size={14} className="text-cyan-400" />
          <span className="text-slate-400 text-xs">Document type detected:</span>
          <span className="text-cyan-300 text-xs font-semibold">
            {result.document_type.type}
          </span>
          <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${
            result.document_type.confidence === "HIGH"
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-amber-500/15 text-amber-400"
          }`}>
            {result.document_type.confidence} confidence
          </span>
        </div>
      )}

      {/* ── Risk Gauge Speedometer ─────────────────────── */}
      <div className="rounded-2xl border border-slate-700/50
                      bg-slate-800/40 backdrop-blur p-4">
        <p className="text-xs uppercase tracking-widest text-slate-500
                      font-semibold text-center mb-2">
          Risk Level
        </p>
        <div className="flex justify-center">
          <RiskGauge score={result.risk_score ?? 0} />
        </div>
      </div>

      {/* ── Findings List ──────────────────────────────── */}
      {result.sensitive_data.length > 0 ? (
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-widest
                        text-slate-500 font-semibold px-1">
            Detected Identifiers ({result.total_findings})
          </p>
          {result.sensitive_data.map((f, i) => (
            <FindingCard key={i} finding={f} index={i} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center
                        py-10 gap-3">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10
                          border border-emerald-500/20
                          flex items-center justify-center">
            <CheckCircle size={30} className="text-emerald-400" />
          </div>
          <p className="text-emerald-400 font-semibold text-lg">
            No sensitive data found
          </p>
          <p className="text-slate-500 text-sm text-center max-w-xs">
            This document appears safe to share.
          </p>
        </div>
      )}

    </div>
  );
}