import { useState } from 'react'
import SettingsShell from '../components/SettingsShell'

const labelCls = 'mb-1 block text-[10px] font-bold tracking-[1.5px] text-cf-muted'
const inputCls =
  'w-full rounded-xl border-2 border-transparent bg-white px-4 py-3 text-[13px] outline-none transition-colors focus:border-cf-olive'

// Password rules, checked live as the user types.
const rules = [
  { id: 'len', label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { id: 'upper', label: 'One uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { id: 'num', label: 'One number', test: (p) => /\d/.test(p) },
  { id: 'sym', label: 'One symbol (!@#$…)', test: (p) => /[^A-Za-z0-9]/.test(p) },
]
const strengthLabels = ['Too short', 'Weak', 'Okay', 'Good', 'Strong']
const strengthColors = ['bg-[#d9d0bd]', 'bg-cf-orange', 'bg-[#e0a43b]', 'bg-cf-olive', 'bg-cf-olive-dark']

// Brand illustration: a lock with an eye (same idea as the Figma security artwork).
function LockArt() {
  return (
    <svg viewBox="0 0 120 120" className="h-[110px] w-[110px] shrink-0 max-[500px]:h-[84px] max-[500px]:w-[84px]" aria-hidden="true">
      <path d="M36 54V40a24 24 0 0 1 48 0v14" fill="none" stroke="#a6bb67" strokeWidth="9" strokeLinecap="round" />
      <rect x="22" y="52" width="76" height="58" rx="14" fill="#a6bb67" />
      <path d="M26 82c10-14 22-20 34-20s24 6 34 20c-10 14-22 20-34 20S36 96 26 82Z" fill="#fff" />
      <circle cx="60" cy="82" r="13" fill="#a6bb67" />
      <circle cx="60" cy="80" r="4" fill="#fff" />
      <rect x="58" y="82" width="4" height="9" rx="2" fill="#fff" />
      <circle cx="70" cy="70" r="5" fill="#d56b43" />
      <circle cx="66" cy="75" r="2.4" fill="#d56b43" />
    </svg>
  )
}

// Circular progress for the security score.
function ScoreRing({ score }) {
  const radius = 42
  const circumference = 2 * Math.PI * radius
  return (
    <div className="relative h-[110px] w-[110px] shrink-0">
      <svg viewBox="0 0 100 100" className="-rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#e8dfc9" strokeWidth="9" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={score >= 75 ? '#83964f' : '#d56b43'}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - score / 100)}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-2xl font-extrabold leading-none">{score}%</span>
        <span className="text-[9px] tracking-wider text-cf-muted">SECURE</span>
      </div>
    </div>
  )
}

function Badge({ ok, okText = 'Verified', noText = 'Not added' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
        ok ? 'bg-cf-olive-soft text-cf-olive-dark' : 'bg-[#fbe6dc] text-cf-orange-dark'
      }`}
    >
      <i className={`fa-solid ${ok ? 'fa-circle-check' : 'fa-circle-exclamation'}`} />
      {ok ? okText : noText}
    </span>
  )
}

function VerifiedRow({ icon, label, value, ok }) {
  return (
    <div className="mb-3">
      <label className={labelCls}>{label}</label>
      <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3">
        <i className={`fa-solid ${icon} w-4 text-center text-cf-olive-dark`} />
        <input readOnly value={value || '—'} aria-label={label} className="min-w-0 flex-1 bg-transparent text-[13px] text-cf-muted outline-none" />
        <Badge ok={ok} />
      </div>
    </div>
  )
}

function SecurityPage({ profile }) {
  const [passkey, setPasskey] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [savedPasskey, setSavedPasskey] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  // Strength = how many rules pass (0–4), recomputed on every keystroke.
  const passed = rules.filter((r) => r.test(password)).length
  const strength = password ? Math.max(passed, 1) : 0
  const passwordOk = password.length >= 8

  // Live security score: 25% each for email, phone, passkey, strong password.
  const score =
    25 + (profile.phone ? 25 : 0) + (savedPasskey || passkey.trim() ? 25 : 0) + (passed === 4 ? 25 : 0)
  const level = score >= 100 ? 'Fully protected' : score >= 75 ? 'Looking good' : score >= 50 ? 'Getting there' : 'Needs love'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password && !passwordOk) {
      return setMessage({ type: 'error', text: 'Your new password needs at least 8 characters.' })
    }
    if (!password && !passkey.trim()) {
      return setMessage({ type: 'error', text: 'Nothing to update yet. Add a passkey or a new password.' })
    }
    if (passkey.trim()) setSavedPasskey(true)
    setMessage({ type: 'success', text: 'All set! Your security settings were updated.' })
    setPassword('')
    setPasskey('')
  }

  return (
    <SettingsShell backTo="/settings">
      {/* Hero */}
      <div className="mb-6 flex items-center gap-5 rounded-3xl bg-gradient-to-r from-[#f8f0dc] to-cf-olive-soft p-6 max-[700px]:flex-wrap max-[500px]:p-4">
        <LockArt />
        <div className="min-w-0 flex-1">
          <span className="text-[10px] font-bold tracking-[2.5px] text-cf-orange">YOUR ACCOUNT</span>
          <h1 className="font-display text-[34px] font-extrabold leading-tight max-[500px]:text-[27px]">Account Security</h1>
          <p className="mt-1 text-xs leading-relaxed text-cf-muted">Keep your cravings (and your account) safe and sound.</p>
        </div>
        <div className="flex items-center gap-4 max-[700px]:w-full max-[700px]:justify-center">
          <ScoreRing score={score} />
          <div>
            <p className="font-display text-lg font-bold leading-tight">{level}</p>
            <p className="text-[11px] text-cf-muted">Security level</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-2 gap-5 max-[800px]:grid-cols-1">
          {/* Authentication methods */}
          <section className="rounded-3xl border border-cf-sand bg-cf-cream p-6 max-[500px]:p-4">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cf-olive text-white">
                <i className="fa-solid fa-user-shield" />
              </span>
              <h2 className="font-display text-xl font-bold">Authentication methods</h2>
            </div>

            <VerifiedRow icon="fa-envelope" label="VERIFIED EMAIL ADDRESS*" value={profile.email} ok />
            <VerifiedRow icon="fa-phone" label="VERIFIED PHONE NUMBER*" value={profile.phone} ok={Boolean(profile.phone)} />

            <div>
              <label htmlFor="passkey" className={`${labelCls} flex items-center justify-between`}>
                <span>PASSKEY (OPTIONAL)</span>
                {(savedPasskey || passkey.trim()) && <Badge ok okText="Passkey ready" />}
              </label>
              <div className="relative">
                <i className="fa-solid fa-key pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cf-olive-dark" />
                <input id="passkey" value={passkey} onChange={(e) => setPasskey(e.target.value)} placeholder="Enter passkey" className={`${inputCls} pl-11`} />
              </div>
            </div>
          </section>

          {/* Password */}
          <section className="rounded-3xl border border-cf-sand bg-cf-cream p-6 max-[500px]:p-4">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cf-orange text-white">
                <i className="fa-solid fa-lock" />
              </span>
              <h2 className="font-display text-xl font-bold">Password</h2>
            </div>

            <div className="relative mb-3">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Change password"
                aria-label="Change password"
                className={`${inputCls} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-cf-muted hover:text-cf-orange"
              >
                <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} />
              </button>
            </div>

            {/* strength meter */}
            <div className="mb-1 flex gap-1.5" aria-hidden="true">
              {[1, 2, 3, 4].map((n) => (
                <span key={n} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${n <= strength ? strengthColors[strength] : 'bg-[#e4dbc6]'}`} />
              ))}
            </div>
            <p className="mb-4 text-[11px] font-semibold text-cf-muted" aria-live="polite">
              {password ? `Strength: ${strengthLabels[strength]}` : 'Type a new password to see its strength'}
            </p>

            <ul className="grid grid-cols-1 gap-1.5">
              {rules.map((rule) => {
                const ok = rule.test(password)
                return (
                  <li key={rule.id} className={`flex items-center gap-2 text-[12px] transition-colors ${ok ? 'text-cf-olive-dark' : 'text-cf-muted'}`}>
                    <i className={`fa-solid ${ok ? 'fa-circle-check' : 'fa-circle'} w-4 text-center ${ok ? '' : 'text-[7px] opacity-50'}`} />
                    {rule.label}
                  </li>
                )
              })}
            </ul>
          </section>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="flex cursor-pointer items-center gap-2 rounded-full bg-cf-olive px-7 py-3 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(131,150,79,0.35)] transition hover:-translate-y-0.5 hover:bg-cf-olive-dark"
          >
            <i className="fa-solid fa-shield-halved" /> Save Changes
          </button>
          {message.text && (
            <p role="status" className={`text-xs font-medium ${message.type === 'error' ? 'text-cf-orange-dark' : 'text-cf-olive-dark'}`}>
              {message.text}
            </p>
          )}
        </div>
      </form>
    </SettingsShell>
  )
}

export default SecurityPage
