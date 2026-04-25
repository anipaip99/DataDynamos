export default function Dashboard({ history }) {
  const total = history.length;
  const risky = history.filter(r => r.overall_risk !== "SAFE").length;
  const safe = total - risky;

  const stats = [
    { label: "Total Scanned", value: total, color: "text-cyan-400", border: "border-cyan-500/20", bg: "bg-cyan-500/5" },
    { label: "Risky Files", value: risky, color: "text-rose-400", border: "border-rose-500/20", bg: "bg-rose-500/5" },
    { label: "Clean Logs", value: safe, color: "text-emerald-400", border: "border-emerald-500/20", bg: "bg-emerald-500/5" },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      {stats.map((s, i) => (
        <div key={i} className={`${s.bg} ${s.border} border rounded-2xl p-4 text-center backdrop-blur-sm`}>
          <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mt-1">{s.label}</p>
        </div>
      ))}
    </div>
  );
}