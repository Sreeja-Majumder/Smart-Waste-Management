import SectionHeader from '../components/SectionHeader.jsx'
import CTASection from '../components/CTASection.jsx'

const principles = [
  {
    title: 'Software First',
    text: 'The system is designed for colleges and municipalities that need a practical solution without expensive IoT hardware.',
  },
  {
    title: 'Clear Public Entry',
    text: 'Visitors can understand the platform, contact the team, and reach login or registration pages from any device.',
  },
  {
    title: 'Ready For Integration',
    text: 'The public module is structured so Member 5 can connect it with dashboards, routing, reports, and backend modules later.',
  },
]

const teamMembers = [
  {
    name: 'Member 1(BARNISHA BISWAS)',
    role: 'Public Pages & Authentication',
    text: 'Built the public site (Home, About, Contact), login/register screens, and the JWT-based authentication system connecting React to Express and MongoDB.',
  },
  {
    name: 'Member 2(ADRIJA NAG)',
    role: 'Citizen Dashboard & Complaints',
    text: 'Built the citizen dashboard: reporting waste with photo upload, tracking complaint status, eco-points and badges, educational resources, quizzes, and event sign-ups.',
  },
]

export default function About() {
  return (
    <>
      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeader
            eyebrow="About The Project"
            title="A smart waste system built around people, not devices."
            text="CleanGrid presents a Smart Waste Management System where citizens can create accounts, report waste issues, and save records through the connected backend."
          />
          <div className="rounded-panel bg-night p-7 text-white shadow-soft">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-mint">BCA Major Project</p>
            <p className="mt-4 text-2xl font-black leading-tight">
              Built by a 5-member team — from public pages to citizen tools to admin analytics.
            </p>
            <p className="mt-4 text-sm leading-6 text-white/65">
                Each person's individual contribution is broken down in the Team section below.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Design Direction"
            title="Professional, clean, and different from the old starter."
            text="The interface uses a civic-tech visual style with strong typography, clear sections, responsive layouts, and functional forms."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {principles.map((item) => (
              <article key={item.title} className="rounded-panel border border-smoke bg-cloud p-6">
                <h3 className="text-xl font-black text-night">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/65">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-panel border border-smoke bg-white p-6 shadow-sm md:p-8">
          <div className="grid gap-5 md:grid-cols-5">
            {['Public Pages', 'Navigation', 'Authentication', 'Waste Reports', 'MongoDB'].map((item) => (
              <div key={item} className="rounded-panel bg-cloud p-4 text-center font-black text-lagoon">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="The Team"
            title="Who built what."
            text="Each member owns a module of the system, from public pages to citizen tools to admin analytics."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {teamMembers.map((member) => (
              <article key={member.name} className="rounded-panel border border-smoke bg-cloud p-6">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-lagoon">{member.name}</p>
                <h3 className="mt-2 text-xl font-black text-night">{member.role}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/65">{member.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
