import { useState } from 'react'
import SettingsShell from '../components/SettingsShell'

const labelCls = 'mb-1 block text-[10px] font-bold tracking-[1.5px] text-cf-muted'
const inputCls = 'w-full rounded-lg border border-transparent bg-cf-cream px-4 py-3 text-[13px] outline-none focus:border-cf-olive read-only:text-cf-muted'

function SecurityPage({ profile }) {
  const [passkey, setPasskey] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password && password.length < 8) {
      return setMessage({ type: 'error', text: 'Your new password needs at least 8 characters.' })
    }
    if (!password && !passkey) {
      return setMessage({ type: 'error', text: 'Nothing to update yet.' })
    }
    setMessage({ type: 'success', text: 'Your security settings were updated.' })
    setPassword('')
    setPasskey('')
  }

  return (
    <SettingsShell backTo="/settings">
      <h1 className="mb-6 font-display text-[28px] font-bold">Account Security</h1>
      <form onSubmit={handleSubmit} noValidate className="max-w-[520px]">
        <h2 className="mb-3 text-base font-semibold">Authentication methods</h2>
        <div className="mb-3">
          <label className={labelCls}>VERIFIED EMAIL ADDRESS*</label>
          <input type="email" value={profile.email} readOnly className={inputCls} />
        </div>
        <div className="mb-3">
          <label className={labelCls}>VERIFIED PHONE NUMBER*</label>
          <input type="tel" value={profile.phone} readOnly className={inputCls} />
        </div>
        <div className="mb-6">
          <label htmlFor="passkey" className={labelCls}>PASSKEY (OPTIONAL)</label>
          <input id="passkey" value={passkey} onChange={(e) => setPasskey(e.target.value)} placeholder="Enter passkey" className={inputCls} />
        </div>

        <h2 className="mb-3 text-base font-semibold">Password</h2>
        <div className="relative mb-5">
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

        <button type="submit" className="cursor-pointer rounded-full bg-cf-olive px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cf-olive-dark">
          Save Changes
        </button>
        {message.text && (
          <p role="status" className={`mt-3 text-xs ${message.type === 'error' ? 'text-cf-orange-dark' : 'text-cf-olive-dark'}`}>
            {message.text}
          </p>
        )}
      </form>
    </SettingsShell>
  )
}

export default SecurityPage
