export default function EmptyState({ title, message }) {
  return (
    <div className="rounded-3xl border border-dashed border-white/10 bg-slate-900/60 p-12 text-center text-slate-200 shadow-inner shadow-black/20">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-800/80 text-slate-400">
        <span className="text-2xl">∅</span>
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-slate-400">{message}</p>
    </div>
  );
}
