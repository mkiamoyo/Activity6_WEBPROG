import ProfileShell from '../components/ProfileShell'
import NotificationBell from '../components/NotificationBell'
import { Link } from '../components/Router'

function DetailRow({ icon, label, value }) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-3 rounded-xl bg-cf-cream px-4 py-3 text-[13px]">
      <span className="flex items-center gap-2 text-cf-muted">
        <i className={`fa-solid ${icon} text-cf-olive-dark`} />
        {label}
      </span>
      <strong className="break-all font-semibold">{value}</strong>
    </div>
  )
}

function ProfilePage({ profile, noteCount }) {

  return (
    <ProfileShell
      title="Account Overview"
      backTo="/home"
      topIcons={
        <>
          <Link to="/settings" title="Settings" aria-label="Settings" className="hover:text-cf-orange">
            <i className="fa-solid fa-gear" />
          </Link>
          <NotificationBell />
        </>
      }
    >
      <div className="flex items-center gap-9 px-6 max-md:flex-col max-md:items-center max-md:px-0 max-md:text-center">
        <img
          src={profile.photo}
          alt="Profile"
          className="h-[175px] w-[175px] shrink-0 rounded-full border-4 border-[#a9b86b] object-cover md:-mt-24"
        />
        <div className="min-w-0 flex-1 max-md:w-full max-md:text-left">
          <h1 className="text-[25px] font-semibold max-md:text-center">{profile.name}</h1>
          <p className="mb-2 text-sm text-cf-olive-dark max-md:text-center">@{profile.username}</p>
          <p className="mb-5 text-[13px] italic text-cf-muted max-md:text-center">“{profile.bio}”</p>
          <DetailRow icon="fa-envelope" label="Email:" value={profile.email} />
          <DetailRow icon="fa-phone" label="Number:" value={profile.phone} />
          <div className="mt-5 flex flex-wrap gap-3 max-md:justify-center">
            <Link
              to="/profile/edit"
              className="flex items-center gap-2 rounded-full bg-cf-olive px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cf-olive-dark"
            >
              <i className="fa-regular fa-pen-to-square" /> Edit Profile Details
            </Link>
            <Link
              to="/notebook"
              className="flex items-center gap-2 rounded-full bg-cf-orange px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cf-orange-dark"
            >
              <i className="fa-solid fa-book-bookmark" /> My Notebook ({noteCount})
            </Link>
          </div>
        </div>
      </div>

    </ProfileShell>
  )
}

export default ProfilePage
