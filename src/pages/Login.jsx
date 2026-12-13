import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'
import { apiRequest, saveAuthSession } from '../services/api.js'

export default function Login() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('user') // 'user' or 'admin'
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setMessage('')
    setError('')
    const formData = new FormData(form)

    try {
      setLoading(true)
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: formData.get('email'),
          password: formData.get('password'),
        }),
      })

      saveAuthSession(data)
      const role = data.user?.role

      if (tab === 'admin') {
        // Extra check: make sure the logged-in user is actually an admin
        if (role !== 'admin') {
          setError('Access denied. This account does not have admin privileges.')
          return
        }
        setMessage(`Welcome Admin, ${data.user.name}.`)
        form.reset()
        navigate('/admin')
      } else {
        if (role === 'admin') {
          setError('Please use the Admin Login tab for your account.')
          return
        }
        setMessage(`Login successful. Welcome, ${data.user.name}.`)
        form.reset()
        navigate('/citizen/dashboard')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-panel bg-white shadow-soft">
        {/* Tab Switcher */}
        <div className="flex border-b border-smoke">
          <button
            type="button"
            onClick={() => { setTab('user'); setError(''); setMessage('') }}
            className={`flex-1 py-4 text-sm font-black tracking-wide transition ${
              tab === 'user'
                ? 'border-b-2 border-lagoon text-lagoon'
                : 'text-ink/50 hover:text-ink'
            }`}
          >
            👤 Login as User
          </button>
          <button
            type="button"
            onClick={() => { setTab('admin'); setError(''); setMessage('') }}
            className={`flex-1 py-4 text-sm font-black tracking-wide transition ${
              tab === 'admin'
                ? 'border-b-2 border-lagoon text-lagoon'
                : 'text-ink/50 hover:text-ink'
            }`}
          >
            🛡️ Login as Admin
          </button>
        </div>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left Panel */}
          <div className="bg-night p-8 text-white md:p-10">
            {tab === 'user' ? (
              <>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-mint">Citizen Access</p>
                <h1 className="mt-4 text-4xl font-black tracking-tight">Citizen Login</h1>
                <p className="mt-4 text-sm leading-6 text-white/65">
                  Sign in to submit waste complaints, check your previous reports, and keep your ward cleanup requests organized.
                </p>
                <div className="mt-8 grid gap-3 text-sm">
                  <span className="rounded-panel bg-white/8 p-3">Report waste after login</span>
                  <span className="rounded-panel bg-white/8 p-3">Track complaint status</span>
                  <span className="rounded-panel bg-white/8 p-3">View collection schedules</span>
                </div>
              </>
            ) : (
              <>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-mint">Admin Access</p>
                <h1 className="mt-4 text-4xl font-black tracking-tight">Admin Login</h1>
                <p className="mt-4 text-sm leading-6 text-white/65">
                  Sign in as an administrator to manage users, workers, complaints, and system settings.
                </p>
                <div className="mt-8 grid gap-3 text-sm">
                  <span className="rounded-panel bg-white/8 p-3">Manage users & workers</span>
                  <span className="rounded-panel bg-white/8 p-3">Handle all complaints</span>
                  <span className="rounded-panel bg-white/8 p-3">Full system access</span>
                </div>
              </>
            )}
          </div>

          {/* Right Form */}
          <form onSubmit={handleSubmit} className="p-8 md:p-10">
            <h2 className="text-3xl font-black text-night">
              {tab === 'admin' ? 'Admin Portal' : 'Welcome back'}
            </h2>
            <p className="mt-2 text-sm text-ink/65">
              {tab === 'admin'
                ? 'Enter your admin credentials to continue.'
                : 'Use your registered citizen account to continue.'}
            </p>
            {message && (
              <div className="mt-5 rounded-panel bg-mint/30 p-3 text-sm font-semibold">{message}</div>
            )}
            {error && (
              <div className="mt-5 rounded-panel bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</div>
            )}
            <div className="mt-6 grid gap-5">
              <Field
                label="Email Address"
                name="email"
                type="email"
                placeholder={tab === 'admin' ? 'admin@example.com' : 'citizen@example.com'}
              />
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-black text-night">Password</label>
                  <button
                    type="button"
                    className="text-xs font-black text-lagoon"
                    onClick={() => setShowPassword((v) => !v)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength="6"
                  className="w-full rounded-panel border border-smoke bg-cloud px-4 py-3 text-sm outline-none transition focus:border-lagoon focus:bg-white"
                  placeholder="Enter password"
                />
              </div>
            </div>
            <Button type="submit" className="mt-6 w-full" disabled={loading}>
              {loading ? 'Logging in...' : tab === 'admin' ? 'Login as Admin' : 'Login as User'}
            </Button>
            {tab === 'user' && (
              <p className="mt-6 text-center text-sm text-ink/65">
                New citizen?{' '}
                <Link to="/register" className="font-black text-lagoon">
                  Create account
                </Link>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', placeholder }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-black text-night">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        className="w-full rounded-panel border border-smoke bg-cloud px-4 py-3 text-sm outline-none transition focus:border-lagoon focus:bg-white"
        placeholder={placeholder}
      />
    </div>
  )
}
