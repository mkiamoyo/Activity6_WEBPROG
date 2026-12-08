import Logo from './Logo'
import NotificationBell from './NotificationBell'
import BackButton from './BackButton'
import { Link } from './Router'

// Dark-brown rounded frame with a brand bar, used by Settings, Security, Communications and Ads.
function SettingsShell({ children, backTo }) {
  return (
    <div className="min-h-screen bg-[#1e1e1e] px-5 py-10 max-[500px]:px-2.5 max-[500px]:py-5">
      <main className="mx-auto max-w-[1150px] overflow-hidden rounded-[38px] bg-cf-brown max-[500px]:rounded-3xl">
        {/* white bar: the logo has a plain white background, icons stay the same */}
        <header className="flex items-center justify-between bg-white px-10 py-1 text-cf-brown max-[500px]:px-3.5">
          <Link to="/home" aria-label="CraveFinds home">
            <Logo homeLabel />
          </Link>
          <div className="flex items-center gap-3 text-[21px]">
            <Link to="/profile" title="Profile" aria-label="Profile" className="hover:text-cf-orange">
              <i className="fa-regular fa-circle-user" />
            </Link>
            <NotificationBell />
          </div>
        </header>
        <div className="px-10 pb-6 pt-6 max-[500px]:px-3.5">
          <section className="min-h-[420px] rounded-[38px] border border-[#a9b86b] bg-white px-8 pb-6 pt-8 max-[500px]:rounded-3xl max-[500px]:px-4">
            {children}
            <div className="mt-10">
              <BackButton to={backTo} />
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default SettingsShell
