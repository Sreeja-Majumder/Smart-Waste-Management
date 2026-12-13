import Button from './Button.jsx'

export default function CTASection() {
  return (
    <section className="px-5 py-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-panel bg-night p-8 text-white shadow-soft md:grid-cols-[1fr_auto] md:items-center md:p-10">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-mint">Citizen first platform</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-black tracking-tight md:text-4xl">
            Register, login, and submit waste complaints through the connected system.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/65">
            CleanGrid now includes public pages, authentication, MongoDB storage, and a citizen dashboard for reporting waste issues.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <Button href="/register" variant="sun" size="lg">
            Create Account
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Contact Team
          </Button>
        </div>
      </div>
    </section>
  )
}
