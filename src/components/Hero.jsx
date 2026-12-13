import Button from './Button.jsx'

const statusCards = [
  { label: 'Overflow', value: '12', color: 'bg-coral' },
  { label: 'Missed Pickup', value: '08', color: 'bg-sun' },
  { label: 'Sorted Waste', value: '31', color: 'bg-mint' },
]

export default function Hero() {
  return (
    <section className="px-5 pb-16 pt-10 lg:px-8 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-smoke bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-lagoon shadow-sm">
            <span className="h-2 w-2 rounded-full bg-sun" />
            Smart Waste Management System
          </div>
          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.98] tracking-tight text-night md:text-7xl">
            Cleaner city. Faster reports. No IoT required.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">
            CleanGrid lets citizens register, login, submit waste complaints, and contact the project team through a connected React, Express, and MongoDB workflow.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/register" size="lg">
              Create Account
            </Button>
            <Button href="/login" variant="secondary" size="lg">
              Login
            </Button>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {statusCards.map((card) => (
              <div key={card.label} className="rounded-panel bg-white p-4 shadow-sm">
                <span className={`block h-2 w-10 rounded-full ${card.color}`} />
                <p className="mt-4 text-2xl font-black text-night">{card.value}</p>
                <p className="text-xs font-semibold text-ink/55">{card.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="city-grid relative min-h-[470px] overflow-hidden rounded-panel border border-smoke bg-white p-5 shadow-soft">
          <div className="absolute left-8 right-8 top-10 h-2 rounded-full route-line" />
          <div className="absolute bottom-10 left-8 right-8 h-2 rounded-full route-line" />
          <div className="absolute left-12 top-28 w-56 rounded-panel bg-night p-5 text-white shadow-soft">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-mint">Live Public Queue</p>
            <div className="mt-5 grid gap-3">
              {['Ward 12 overflow bin', 'Market road plastic waste', 'Park side cleanup request'].map((item, index) => (
                <div key={item} className="flex items-center gap-3 rounded-panel bg-white/8 p-3">
                  <span className="grid h-8 w-8 place-items-center rounded-panel bg-sun text-xs font-black text-night">
                    {index + 1}
                  </span>
                  <p className="text-sm text-white/80">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute right-8 top-24 w-44 rounded-panel border border-smoke bg-cloud p-4 shadow-soft">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-lagoon">Waste Types</p>
            <div className="mt-4 grid gap-3 text-sm font-bold">
              <span className="rounded-panel bg-mint/40 px-3 py-2">Organic</span>
              <span className="rounded-panel bg-sun/35 px-3 py-2">Recyclable</span>
              <span className="rounded-panel bg-coral/20 px-3 py-2">Hazardous</span>
            </div>
          </div>
          <div className="absolute bottom-16 right-12 w-64 rounded-panel bg-lagoon p-5 text-white shadow-glow">
            <p className="text-sm font-black">Collection Route Preview</p>
            <div className="mt-5 grid grid-cols-5 gap-2">
              {Array.from({ length: 15 }).map((_, index) => (
                <span
                  key={index}
                  className={`h-8 rounded-panel ${index % 4 === 0 ? 'bg-sun' : index % 3 === 0 ? 'bg-mint' : 'bg-white/18'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
