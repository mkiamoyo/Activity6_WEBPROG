import SettingsShell from '../components/SettingsShell'
import { LockArt, ShieldArt } from '../components/SettingsArt'
import { Link } from '../components/Router'

// Data-driven cards rendered with .map()
const cards = [
  {
    title: 'Privacy',
    Art: ShieldArt,
    links: [
      { label: 'Communications', to: '/settings/communications' },
      { label: 'Ads', to: '/settings/ads' },
    ],
  },
  { title: 'Security', Art: LockArt, links: [{ label: 'Account Security', to: '/settings/security' }] },
]

function SettingsPage() {
  return (
    <SettingsShell backTo="/home">
      <h1 className="mb-7 text-center text-[38px] font-bold max-[500px]:text-[30px]">Settings</h1>

      <div className="mx-auto flex max-w-[620px] justify-center gap-6 max-[640px]:flex-col max-[640px]:items-center">
        {cards.map(({ title, Art, links }) => (
          <section
            key={title}
            className="flex min-h-[400px] w-full max-w-[290px] flex-col items-center rounded-2xl bg-[#f8f0dc] px-5 pb-8 pt-8 transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(48,42,37,0.12)] max-[640px]:min-h-0"
          >
            <Art className="h-[170px] w-[190px] max-[500px]:h-[140px] max-[500px]:w-[160px]" />
            <h2 className="mb-8 mt-5 text-[24px] font-semibold text-cf-orange">{title}</h2>
            <div className="flex flex-col items-center gap-1.5">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-[17px] text-cf-brown underline underline-offset-2 transition-colors hover:text-cf-orange"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </SettingsShell>
  )
}

export default SettingsPage
