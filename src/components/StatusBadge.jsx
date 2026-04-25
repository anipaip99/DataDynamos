export default function StatusBadge({ risk }) {
  const styles = {
    HIGH:   "bg-red-100 text-red-700 border border-red-400",
    MEDIUM: "bg-yellow-100 text-yellow-700 border border-yellow-400",
    SAFE:   "bg-green-100 text-green-700 border border-green-400",
  };
  const icons = { HIGH: "🔴", MEDIUM: "🟡", SAFE: "🟢" };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${styles[risk]}`}>
      {icons[risk]} {risk} RISK
    </span>
  );
}