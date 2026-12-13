import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'
import { apiRequest, saveAuthSession } from '../services/api.js'

export default function Register() {
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setMessage('')
    setError('')

    const formData = new FormData(form)
    const password = formData.get('password')
    const confirmPassword = formData.get('confirmPassword')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      setLoading(true)
      const data = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          ward: formData.get('ward'),
          phone: formData.get('phone'),
          password,
        }),
      })

      saveAuthSession(data)
      setMessage('Registration successful. Your account is now created.')
      form.reset()
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="px-5 py-16 lg:px-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-panel bg-white shadow-soft lg:grid-cols-[1fr_0.8fr]">
        <form onSubmit={handleSubmit} className="p-8 md:p-10">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-lagoon">Citizen Registration</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-night">Create citizen account</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-ink/65">
            This form creates a citizen account through the connected authentication backend.
          </p>
          {message && <div className="mt-5 rounded-panel bg-mint/30 p-3 text-sm font-semibold">{message}</div>}
          {error && <div className="mt-5 rounded-panel bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</div>}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Full Name" name="name" placeholder="Your name" />
            <Field label="Email Address" name="email" type="email" placeholder="you@example.com" />
            <Field label="Ward / Area" name="ward" placeholder="Ward 12" />
            <Field label="Phone Number" name="phone" placeholder="+91 98765 43210" />
            <Field label="Password" name="password" type="password" placeholder="Create password" />
            <Field label="Confirm Password" name="confirmPassword" type="password" placeholder="Repeat password" />
          </div>
          <label className="mt-5 flex items-start gap-3 text-sm font-semibold leading-6 text-ink/70">
            <input type="checkbox" className="mt-1 h-4 w-4 accent-lagoon" required />
            I agree to use this Smart Waste Management System account for genuine project testing.
          </label>
          <Button type="submit" className="mt-6 w-full sm:w-auto" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </Button>
          <p className="mt-6 text-sm text-ink/65">
            Already registered?{' '}
            <Link to="/login" className="font-black text-lagoon">
              Login here
            </Link>
          </p>
        </form>

        <aside className="bg-lagoon p-8 text-white md:p-10">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-mint">Why Register?</p>
          <h2 className="mt-4 text-3xl font-black leading-tight">Citizens become the first sensor.</h2>
          <p className="mt-4 text-sm leading-6 text-white/70">
            The full project will use citizen reports to help teams identify waste issues without physical sensors.
          </p>
          <div className="mt-8 grid gap-3">
            {['Submit waste complaints', 'Track complaint progress', 'Improve ward cleanliness'].map((item) => (
              <div key={item} className="rounded-panel bg-white/12 p-4 text-sm font-bold">
                {item}
              </div>
            ))}
          </div>
        </aside>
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
        minLength={type === 'password' ? 6 : undefined}
        className="w-full rounded-panel border border-smoke bg-cloud px-4 py-3 text-sm outline-none transition focus:border-lagoon focus:bg-white"
        placeholder={placeholder}
      />
    </div>
  )
}
