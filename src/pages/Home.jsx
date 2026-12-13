import Hero from '../components/Hero.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import CTASection from '../components/CTASection.jsx'

const features = [
  {
    title: 'Citizen Reports',
    text: 'Residents can understand how the platform will let them report missed pickups, overflowing bins, and illegal dumping.',
  },
  {
    title: 'Public Awareness',
    text: 'The public pages explain waste categories, system benefits, and why reporting matters for cleaner neighborhoods.',
  },
  {
    title: 'No IoT Dependency',
    text: 'The project concept stays practical by using software workflows and human reports instead of sensors or smart bins.',
  },
]

const flow = [
  'Citizen notices a waste issue',
  'Report is submitted through the system',
  'Team reviews and assigns the request',
  'Status can be tracked after login',
]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Project Focus"
            title="A connected civic product for waste reporting."
            text="Member 1's module now includes public pages, citizen authentication, contact storage, and a protected reporting dashboard connected to the backend."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {features.map((feature, index) => (
              <article key={feature.title} className="rounded-panel border border-smoke bg-white p-6 shadow-sm">
                <div className="grid h-11 w-11 place-items-center rounded-panel bg-lagoon text-lg font-black text-white">
                  {index + 1}
                </div>
                <h3 className="mt-5 text-xl font-black text-night">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/65">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-smoke bg-white px-5 py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <SectionHeader
            eyebrow="How It Works"
            title="Simple waste reporting journey."
            text="Citizens can register, login, submit a complaint, and view saved report status from the dashboard."
          />
          <div className="grid gap-4">
            {flow.map((item, index) => (
              <div key={item} className="flex items-center gap-4 rounded-panel bg-cloud p-4">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-panel bg-sun text-sm font-black text-night">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="font-bold text-night">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
