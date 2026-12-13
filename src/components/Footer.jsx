import { Link } from 'react-router-dom'
import BrandMark from './BrandMark.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/login', label: 'Login' },
  { to: '/register', label: 'Register' },
]

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <BrandMark dark />
            <p className="mt-5 max-w-md text-sm leading-6 text-white/62">
              A connected Smart Waste Management System for citizen registration, waste complaints, contact messages, and MongoDB-backed project records.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.18em] text-mint">Public Pages</h3>
            <div className="mt-4 grid gap-3 text-sm text-white/65">
              {links.map((link) => (
                <Link key={link.to} to={link.to} className="hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.18em] text-mint">Connected Features</h3>
            <p className="mt-4 text-sm leading-6 text-white/65">
              Authentication, protected citizen dashboard, waste complaint submission, contact storage, and clean responsive public pages.
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>CleanGrid - BCA Third Year Major Project</p>
          <p>React, Express, MongoDB connected</p>
        </div>
      </div>
    </footer>
  )
}
