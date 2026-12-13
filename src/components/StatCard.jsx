export default function StatCard({ title, value, icon: Icon, tone = 'emerald' }) {
  const tones = {
    emerald: 'from-emerald-500/20 to-emerald-500/5 text-emerald-300 border-emerald-500/20',
    blue: 'from-sky-500/20 to-sky-500/5 text-sky-300 border-sky-500/20',
    amber: 'from-amber-500/20 to-amber-500/5 text-amber-300 border-amber-500/20',
    rose: 'from-rose-500/20 to-rose-500/5 text-rose-300 border-rose-500/20',
  };

  return (
    <div className={`rounded-3xl border bg-gradient-to-br ${tones[tone]} p-5 shadow-lg shadow-black/20 backdrop-blur`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
        </div>
        <div className="rounded-2xl bg-white/10 p-3">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}
