import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import BrandMark from './BrandMark.jsx'
import Button from './Button.jsx'
import { clearAuthSession, getAuthUser } from '../services/api.js'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const user = getAuthUser()

  const navClass = ({ isActive }) =>
    `rounded-panel px-3 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-lagoon text-white' : 'text-ink/70 hover:bg-white hover:text-night'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-smoke/80 bg-cloud/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <NavLink to="/" onClick={() => setOpen(false)}>
          <BrandMark />
        </NavLink>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={navClass}>
              {link.label}
            </NavLink>
          ))}
          {user && (
            <NavLink to="/dashboard" className={navClass}>
              Dashboard
            </NavLink>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="max-w-40 truncate text-sm font-bold text-night">{user.name}</span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  clearAuthSession()
                  navigate('/login')
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button href="/login" variant="secondary" size="sm">
                Login
              </Button>
              <Button href="/register" variant="primary" size="sm">
                Register
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-panel bg-white text-night shadow-sm md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="text-xl font-black">{open ? 'x' : '='}</span>
        </button>
      </div>

      {open && (
        <div className="border-t border-smoke bg-cloud px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={navClass} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            {user && (
              <NavLink to="/dashboard" className={navClass} onClick={() => setOpen(false)}>
                Dashboard
              </NavLink>
            )}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {user ? (
              <Button
                variant="secondary"
                size="sm"
                className="col-span-2"
                onClick={() => {
                  clearAuthSession()
                  setOpen(false)
                  navigate('/login')
                }}
              >
                Logout
              </Button>
            ) : (
              <>
                <Button href="/login" variant="secondary" size="sm" onClick={() => setOpen(false)}>
                  Login
                </Button>
                <Button href="/register" variant="primary" size="sm" onClick={() => setOpen(false)}>
                  Register
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
