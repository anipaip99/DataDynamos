// src/components/UploadZone.jsx
import { useState, useRef } from "react";
import { Upload, FileText, Image, X } from "lucide-react";

export default function UploadZone({ onFileSelect, isScanning }) {
  const [dragging, setDragging]     = useState(false);
  const [selected, setSelected]     = useState(null);
  const inputRef                    = useRef();

  const handleFile = (file) => {
    if (!file) return;
    setSelected(file);
    onFileSelect(file);
  };

  const clearFile = (e) => {
    e.stopPropagation();
    setSelected(null);
  };

  const isPDF = selected?.name?.toLowerCase().endsWith(".pdf");

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
      onClick={() => !isScanning && inputRef.current.click()}
      className={`
        relative overflow-hidden rounded-2xl border-2 border-dashed
        transition-all duration-300 cursor-pointer select-none
        ${dragging
          ? "border-cyan-400 bg-cyan-950/30 shadow-[0_0_30px_rgba(34,211,238,0.15)]"
          : "border-slate-600 bg-slate-800/40 hover:border-slate-400 hover:bg-slate-800/60"}
        ${isScanning ? "pointer-events-none" : ""}
      `}
      style={{ minHeight: 200 }}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />

      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-5"
           style={{
             backgroundImage: "linear-gradient(rgba(148,163,184,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.3) 1px, transparent 1px)",
             backgroundSize: "40px 40px"
           }} />

      <div className="relative z-10 flex flex-col items-center justify-center p-10 gap-4">
        {isScanning ? (
          <>
            {/* Scanner animation */}
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-2 border-cyan-500/30" />
              <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 animate-spin" />
              <div className="absolute inset-2 rounded-full border-t-2 border-cyan-300 animate-spin"
                   style={{ animationDirection: "reverse", animationDuration: "0.8s" }} />
              <div className="absolute inset-4 rounded-full bg-cyan-400/20 animate-pulse" />
            </div>
            <div className="text-center">
              <p className="text-cyan-300 font-semibold text-lg tracking-wide">Scanning document…</p>
              <p className="text-slate-500 text-sm mt-1">OCR + AI detection in progress</p>
            </div>
            {/* Scan line animation */}
            <div className="w-48 h-0.5 bg-slate-700 rounded overflow-hidden">
              <div className="h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent
                              animate-pulse w-1/3 rounded"
                   style={{ animation: "scan 1.5s linear infinite" }} />
            </div>
          </>
        ) : selected ? (
          <>
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-slate-700 flex items-center justify-center
                              shadow-lg border border-slate-600">
                {isPDF
                  ? <FileText size={32} className="text-red-400" />
                  : <Image size={32} className="text-blue-400" />}
              </div>
              <button
                onClick={clearFile}
                className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-600
                           border border-slate-500 flex items-center justify-center
                           hover:bg-red-500 transition-colors"
              >
                <X size={12} className="text-white" />
              </button>
            </div>
            <div className="text-center">
              <p className="text-white font-semibold truncate max-w-xs">{selected.name}</p>
              <p className="text-slate-400 text-sm mt-0.5">
                {(selected.size / 1024).toFixed(1)} KB · Click to change
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20
                            border border-cyan-500/30 flex items-center justify-center
                            group-hover:scale-110 transition-transform">
              <Upload size={28} className="text-cyan-400" />
            </div>
            <div className="text-center">
              <p className="text-white font-semibold text-lg">
                Drop your document here
              </p>
              <p className="text-slate-400 text-sm mt-1">or click to browse files</p>
            </div>
            <div className="flex gap-2 mt-1">
              {["PDF", "PNG", "JPG"].map(t => (
                <span key={t}
                      className="px-3 py-1 rounded-full text-xs font-mono
                                 bg-slate-700 text-slate-300 border border-slate-600">
                  {t}
                </span>
              ))}
            </div>
            <p className="text-slate-600 text-xs">Max 10 MB</p>
          </>
        )}
      </div>
    </div>
  );
}