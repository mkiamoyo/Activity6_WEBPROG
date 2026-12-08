import SettingsShell from '../components/SettingsShell'
import { Link } from '../components/Router'

// Data-driven cards rendered with .map()
const cards = [
  {
    title: 'Privacy',
    icon: 'fa-shield-halved',
    links: [
      { label: 'Communications', to: '/settings/communications' },
      { label: 'Ads', to: '/settings/ads' },
    ],
  },
  { title: 'Security', icon: 'fa-lock', links: [{ label: 'Account Security', to: '/settings/security' }] },
]

function SettingsPage() {
  return (
    <SettingsShell backTo="/home">
      <h1 className="mb-8 font-display text-[32px] font-bold">Settings</h1>
      <div className="grid grid-cols-2 gap-6 max-[700px]:grid-cols-1">
        {cards.map((card) => (
          <div key={card.title} className="rounded-2xl bg-cf-cream p-6 shadow-[0_5px_20px_rgba(48,42,37,0.05)]">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cf-olive-soft text-xl text-cf-olive-dark">
              <i className={`fa-solid ${card.icon}`} />
            </div>
            <h2 className="mb-3 font-display text-xl font-bold">{card.title}</h2>
            <div className="flex flex-col gap-2">
              {card.links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center justify-between rounded-lg bg-white px-4 py-3 text-[13px] transition-colors hover:text-cf-orange"
                >
                  {link.label} <i className="fa-solid fa-chevron-right text-[10px]" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SettingsShell>
  )
}

export default SettingsPage
