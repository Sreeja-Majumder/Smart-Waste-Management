export default function Pagination({ page, totalPages, onPageChange }) {
  return (
    <div className="mt-4 flex flex-col gap-3 rounded-3xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
      <p>Page <span className="text-white">{page}</span> of <span className="text-white">{totalPages}</span></p>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onPageChange(1)}
          disabled={page <= 1}
          className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-2 transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          First
        </button>
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-2 transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-2 transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={page >= totalPages}
          className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-2 transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Last
        </button>
      </div>
    </div>
  );
}
