import { useState } from 'react'
import SettingsShell from './SettingsShell'
import ToggleSwitch from './ToggleSwitch'

// Shared page for Communications and Ads: a heading plus a list of toggle rows.
function ToggleList({ icon, title, subtitle, items }) {
  // one object { id: boolean } holds the state of every switch
  const [values, setValues] = useState(() => Object.fromEntries(items.map((i) => [i.id, i.on])))
  const flip = (id) => setValues((v) => ({ ...v, [id]: !v[id] }))
  const enabled = Object.values(values).filter(Boolean).length

  return (
    <SettingsShell backTo="/settings">
      <div className="mb-6 flex items-center gap-4">
        <i className={`${icon} text-3xl text-cf-olive-dark`} />
        <div>
          <h1 className="font-display text-[28px] font-bold leading-tight">{title}</h1>
          <p className="text-xs text-cf-muted">{subtitle}</p>
        </div>
      </div>

      <ul className="divide-y divide-cf-sand overflow-hidden rounded-2xl border border-cf-sand">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-4 px-5 py-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cf-olive-soft text-cf-olive-dark">
              <i className={item.icon} />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold">{item.title}</h2>
              <p className="text-[11px] leading-relaxed text-cf-muted">{item.text}</p>
            </div>
            <ToggleSwitch checked={values[item.id]} onChange={() => flip(item.id)} label={item.title} />
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-cf-muted" aria-live="polite">
        {enabled} of {items.length} options on
      </p>
    </SettingsShell>
  )
}

export default ToggleList
