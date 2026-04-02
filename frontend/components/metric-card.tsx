export function MetricCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="glass rounded-[1.75rem] border border-white/70 p-6 shadow-panel">
      <p className="text-sm uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-4 font-display text-4xl text-ink">{value}</p>
      <p className="mt-2 text-sm text-slate-600">{detail}</p>
    </div>
  );
}

