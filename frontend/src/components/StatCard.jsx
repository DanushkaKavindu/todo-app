export default function StatCard({ icon, label, value, accent = "bg-mist" }) {
  return (
    <div className="glass flex items-center gap-3 rounded-3xl p-4 shadow-card">
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${accent}`}>
        {icon}
      </div>
      <div>
        <p className="text-[11px] font-medium text-ink/40">{label}</p>
        <p className="text-sm font-bold text-ink/80">{value}</p>
      </div>
    </div>
  );
}
