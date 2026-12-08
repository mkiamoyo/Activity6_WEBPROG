import { useState } from 'react'
import AuthLayout from '../components/AuthLayout'
import TextField from '../components/TextField'
import { Link } from '../components/Router'

const DEMO_CODE = '1234'
const MAX_ATTEMPTS = 3

const primaryBtn =
  'w-full cursor-pointer rounded-lg bg-cf-olive py-3 text-sm font-medium text-white transition-colors hover:bg-[#91a753]'

// The recovery flow is a small state machine: one `step` value decides which screen to render.
function ForgotPasswordPage() {
  const [step, setStep] = useState('email') // email | phone | code | change | success | error
  const [contact, setContact] = useState('')
  const [digits, setDigits] = useState(['', '', '', ''])
  const [attempts, setAttempts] = useState(0)
  const [passwords, setPasswords] = useState({ next: '', confirm: '' })
  const [error, setError] = useState('')

  const goTo = (next) => {
    setError('')
    setStep(next)
  }

  const sendCode = (e) => {
    e.preventDefault()
    if (!contact.trim()) return setError(step === 'email' ? 'Enter your email address.' : 'Enter your phone number.')
    goTo('code')
  }

  const setDigit = (index, value) => {
    if (!/^\d?$/.test(value)) return
    setDigits(digits.map((d, i) => (i === index ? value : d)))
    // move focus to the next box automatically
    if (value && index < 3) document.getElementById(`code-${index + 1}`)?.focus()
  }

  const verify = (e) => {
    e.preventDefault()
    if (digits.join('') === DEMO_CODE) return goTo('change')
    const used = attempts + 1
    setAttempts(used)
    setDigits(['', '', '', ''])
    if (used >= MAX_ATTEMPTS) return goTo('error')
    setError(`Incorrect code. ${MAX_ATTEMPTS - used} attempt${MAX_ATTEMPTS - used === 1 ? '' : 's'} left.`)
  }

  const changePassword = (e) => {
    e.preventDefault()
    if (passwords.next.length < 8) return setError('Use at least 8 characters.')
    if (passwords.next !== passwords.confirm) return setError('Passwords do not match.')
    goTo('success')
  }

  const BackLink = ({ to }) => (
    <button type="button" onClick={() => goTo(to)} className="mb-3 cursor-pointer text-xl text-cf-brown hover:text-cf-orange" aria-label="Back">
      ←
    </button>
  )

  return (
    <AuthLayout image="/img/choice-5.jpg" overlay={0.5}>
      <div className="rounded-[19px] bg-white px-9 py-8 text-center shadow-xl max-[500px]:px-6">
        {(step === 'email' || step === 'phone') && (
          <div className="text-left">
            <Link to="/login" className="mb-3 inline-block text-xl text-cf-brown hover:text-cf-orange" aria-label="Back to log in">
              ←
            </Link>
            <p className="mb-4 text-sm text-cf-brown">
              Please enter your {step === 'email' ? 'email address' : 'phone number'} to receive a verification code
            </p>
            <form onSubmit={sendCode} noValidate className="flex flex-col gap-3">
              <TextField
                key={step}
                type={step === 'email' ? 'email' : 'tel'}
                placeholder={step === 'email' ? 'Email Address' : 'Number'}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                error={error}
              />
              <button type="submit" className={primaryBtn}>Send Code</button>
            </form>
            <button
              type="button"
              onClick={() => goTo(step === 'email' ? 'phone' : 'email')}
              className="mt-4 cursor-pointer text-xs text-cf-orange hover:underline"
            >
              {step === 'email' ? 'Try another way' : 'Use email instead'}
            </button>
          </div>
        )}

        {step === 'code' && (
          <div>
            <BackLink to="email" />
            <h2 className="mb-1 font-display text-2xl font-bold">Please enter the code</h2>
            <p className="mb-4 text-[11px] text-cf-muted">Demo project: the code is {DEMO_CODE}.</p>
            <form onSubmit={verify} className="flex flex-col items-center gap-4">
              <div className="flex gap-3">
                {digits.map((digit, i) => (
                  <input
                    key={i}
                    id={`code-${i}`}
                    value={digit}
                    onChange={(e) => setDigit(i, e.target.value)}
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={`Digit ${i + 1}`}
                    className="h-12 w-12 rounded-lg bg-cf-cream text-center text-lg outline-none focus:ring-2 focus:ring-cf-olive"
                  />
                ))}
              </div>
              {error && <p className="text-[11px] text-cf-orange-dark">{error}</p>}
              <button type="submit" disabled={digits.some((d) => !d)} className={`${primaryBtn} disabled:opacity-50`}>
                Verify Code
              </button>
            </form>
            <button type="button" onClick={() => setError('A new code has been sent.')} className="mt-4 cursor-pointer text-xs text-cf-orange hover:underline">
              Resend code
            </button>
          </div>
        )}

        {step === 'error' && (
          <div>
            <h2 className="mb-3 font-display text-2xl font-bold">
              Too Much Attempt <span className="text-cf-orange">ⓧ</span>
            </h2>
            <p className="mb-4 text-xs leading-relaxed text-cf-muted">
              You&apos;ve reached the maximum number of verification attempts. Please wait a few minutes before requesting a new code or trying again.
            </p>
            <p className="text-xs">
              Back to <Link to="/login" className="font-semibold text-cf-olive-dark hover:underline">Log in</Link>
            </p>
          </div>
        )}

        {step === 'change' && (
          <form onSubmit={changePassword} noValidate className="flex flex-col gap-3 text-left">
            <h2 className="font-display text-lg font-bold">Enter your new password</h2>
            <TextField type="password" placeholder="New Password*" value={passwords.next} onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} />
            <h2 className="font-display text-lg font-bold">Re-enter new password</h2>
            <TextField type="password" placeholder="Re-enter Password*" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} error={error} />
            <button type="submit" className={primaryBtn}>Confirm</button>
          </form>
        )}

        {step === 'success' && (
          <div>
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-cf-olive text-3xl text-white">✓</div>
            <h2 className="mb-2 font-display text-2xl font-bold">Password Changed!</h2>
            <p className="mb-5 text-xs leading-relaxed text-cf-muted">
              Your password has been successfully changed. You can now log in using your new password.
            </p>
            <Link to="/login" className={`${primaryBtn} block`}>Back to Log In</Link>
          </div>
        )}
      </div>
    </AuthLayout>
  )
}

export default ForgotPasswordPage
