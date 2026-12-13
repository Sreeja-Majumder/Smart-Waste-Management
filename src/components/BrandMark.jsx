export default function BrandMark({ dark = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-panel bg-lagoon shadow-glow">
        <span className="relative h-5 w-5">
          <span className="absolute left-1/2 top-0 h-5 w-2 -translate-x-1/2 rounded-full bg-mint" />
          <span className="absolute bottom-0 left-0 h-2 w-5 rounded-full bg-sun" />
        </span>
      </div>
      <div>
        <p className={`text-lg font-black leading-none tracking-tight ${dark ? 'text-white' : 'text-night'}`}>
          CleanGrid
        </p>
        <p className={`text-[11px] font-bold uppercase tracking-[0.18em] ${dark ? 'text-white/50' : 'text-lagoon'}`}>
          Waste System
        </p>
      </div>
    </div>
  )
}
