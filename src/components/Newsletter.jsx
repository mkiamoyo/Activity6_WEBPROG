import { useState } from 'react'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Controlled form with basic validation.
function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const value = email.trim()

    if (value === '') {
      setStatus({ type: 'error', message: 'Please enter your email address.' })
    } else if (!emailPattern.test(value)) {
      setStatus({ type: 'error', message: "That doesn't look like a valid email." })
    } else {
      setStatus({ type: 'success', message: `Thanks! Fresh cravings are on their way to ${value}.` })
      setEmail('')
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto mb-8 max-w-[420px]">
      <p className="mb-2.5 text-xs font-semibold text-cf-brown">Get a weekly craving in your inbox</p>
      <div className="flex gap-2 max-[500px]:flex-col">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status.type !== 'idle') setStatus({ type: 'idle', message: '' })
          }}
          placeholder="you@example.com"
          aria-label="Email address"
          aria-invalid={status.type === 'error'}
          className={`min-w-0 flex-1 rounded-full border bg-cf-cream px-4 py-2.5 text-xs outline-none focus:border-cf-olive ${
            status.type === 'error' ? 'border-cf-orange' : 'border-transparent'
          }`}
        />
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-cf-orange px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cf-orange-dark"
        >
          Subscribe
        </button>
      </div>
      {status.type !== 'idle' && (
        <p
          role="status"
          className={`mt-2 text-left text-[11px] ${status.type === 'error' ? 'text-cf-orange-dark' : 'text-cf-olive-dark'}`}
        >
          {status.message}
        </p>
      )}
    </form>
  )
}

export default Newsletter
