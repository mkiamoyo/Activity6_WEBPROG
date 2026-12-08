import Logo from './Logo'
import NotificationBell from './NotificationBell'
import BackButton from './BackButton'
import { Link } from './Router'

// Dark-brown rounded frame with a brand bar, used by Settings, Security, Communications and Ads.
function SettingsShell({ children, backTo }) {
  return (
    <div className="min-h-screen bg-[#1e1e1e] px-5 py-10 max-[500px]:px-2.5 max-[500px]:py-5">
      <main className="mx-auto max-w-[1150px] rounded-[38px] bg-cf-brown px-10 pb-6 pt-6 max-[500px]:rounded-3xl max-[500px]:px-3.5">
        <header className="mb-4 flex items-center justify-between text-white">
          <Link to="/home" aria-label="CraveFinds home" className="rounded-full bg-white/95 pr-4">
            <Logo />
          </Link>
          <div className="flex items-center gap-3 text-[21px]">
            <Link to="/profile" title="Profile" aria-label="Profile" className="hover:text-cf-olive">
              <i className="fa-regular fa-circle-user" />
            </Link>
            <NotificationBell />
          </div>
        </header>
        <section className="min-h-[420px] rounded-[38px] bg-white px-8 pb-6 pt-8 max-[500px]:rounded-3xl max-[500px]:px-4">
          {children}
          <div className="mt-10">
            <BackButton to={backTo} />
          </div>
        </section>
      </main>
    </div>
  )
}

export default SettingsShell
