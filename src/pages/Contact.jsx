import { useState } from 'react'
import Button from '../components/Button.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { apiRequest } from '../services/api.js'

const contactCards = [
  { label: 'Project Email', value: 'cleangrid.project@example.com' },
  { label: 'Response Time', value: 'Within 1 working day' },
  {
    label: 'Team',
    value: [
      'Member 1 - Barnisha Biswas',
      'Member 2 - Adrija Nag',
      'Member 3 - Debatri Roy',
      'Member 4 - Trisha Dolui',
      'Member 5 - Sreeja Majumder',
    ],
  },
]

export default function Contact() {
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
      await apiRequest('/contact', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message'),
        }),
      })

      setMessage('Your message has been saved successfully.')
      form.reset()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="px-5 py-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader
            eyebrow="Contact Us"
              title="Reach the project team."
                  text="Have a question, spotted an issue, or want to share feedback? Send us a message and we'll get back to you soon."
            />
          <div className="mt-8 grid gap-4">
            {contactCards.map((card) => (
  <div key={card.label} className="rounded-panel border border-smoke bg-white p-5 shadow-sm">
    <p className="text-xs font-black uppercase tracking-[0.18em] text-lagoon">{card.label}</p>
    {Array.isArray(card.value) ? (
      <ul className="mt-2 space-y-1">
        {card.value.map((name) => (
          <li key={name} className="font-bold text-night">{name}</li>
        ))}
      </ul>
    ) : (
      <p className="mt-2 font-bold text-night">{card.value}</p>
    )}
  </div>
))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-panel bg-white p-6 shadow-soft md:p-8">
          {message && (
            <div className="mb-5 rounded-panel bg-mint/30 px-4 py-3 text-sm font-semibold text-night">
              {message}
            </div>
          )}
          {error && <div className="mb-5 rounded-panel bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full Name" name="name" placeholder="Your name" />
            <Field label="Email Address" name="email" type="email" placeholder="you@example.com" />
          </div>
          <div className="mt-5">
            <Field label="Subject" name="subject" placeholder="Project feedback" />
          </div>
          <div className="mt-5">
            <label htmlFor="message" className="mb-2 block text-sm font-black text-night">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="6"
              required
              className="w-full rounded-panel border border-smoke bg-cloud px-4 py-3 text-sm outline-none transition focus:border-lagoon focus:bg-white"
              placeholder="Write your message..."
            />
          </div>
          <Button type="submit" className="mt-6 w-full sm:w-auto" disabled={loading}>
            {loading ? 'Sending Message...' : 'Send Message'}
          </Button>
        </form>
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
