export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-center">
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-10 shadow-2xl">
        <h1 className="text-4xl font-semibold">404</h1>
        <p className="mt-3 text-slate-400">The page you are looking for does not exist.</p>
      </div>
    </div>
  );
}
