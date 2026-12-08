import Logo from './Logo'
import BackButton from './BackButton'
import { Link } from './Router'

// Cream rounded frame with a white card, used by Profile and Edit Profile.
function ProfileShell({ title, topIcons, backTo, children }) {
  return (
    <div className="min-h-screen bg-white px-5 py-12 max-[500px]:px-2.5 max-[500px]:py-5">
      <main className="relative mx-auto max-w-[1150px] rounded-[38px] bg-[#f8f0dc] px-10 pb-6 pt-7 max-[500px]:rounded-3xl max-[500px]:px-3.5">
        <header className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-sm font-semibold">
            <i className="fa-regular fa-circle-user text-[19px]" />
            <span>Profile Page</span>
          </div>
          <div className="flex items-center gap-4 text-[21px]">{topIcons}</div>
        </header>

        <section className="rounded-[38px] bg-white px-8 pb-8 pt-6 max-[500px]:rounded-3xl max-[500px]:px-4">
          <div className="mb-10 flex items-center justify-between border-b border-[#ddd] px-2 pb-4 max-[500px]:mb-6">
            <span className="rounded-full bg-[#a9b86b] px-4 py-2 text-[11px] font-semibold text-white">{title}</span>
            <Link to="/home" className="flex items-center gap-1">
              <Logo />
            </Link>
          </div>
          {children}
        </section>

        <footer className="mt-5 flex items-center justify-between">
          <BackButton to={backTo} />
          <Link
            to="/login"
            className="flex items-center gap-2 rounded-full bg-cf-brown px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cf-orange"
          >
            Log Out <i className="fa-solid fa-arrow-right-from-bracket" />
          </Link>
        </footer>
      </main>
    </div>
  )
}

export default ProfileShell
