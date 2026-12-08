import { useState } from 'react'
import ProfileShell from '../components/ProfileShell'
import NotificationBell from '../components/NotificationBell'
import { Link } from '../components/Router'
import { dishes } from '../data/dishes'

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

function ProfilePage({ profile, favoriteIds, onToggleFavorite }) {
  // Toggle state: "My Notebook" shows the dishes saved with the heart button.
  const [notebookOpen, setNotebookOpen] = useState(false)
  const saved = dishes.filter((d) => favoriteIds.includes(d.id))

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
            <button
              type="button"
              onClick={() => setNotebookOpen((open) => !open)}
              aria-expanded={notebookOpen}
              className="flex cursor-pointer items-center gap-2 rounded-full bg-cf-orange px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cf-orange-dark"
            >
              <i className="fa-solid fa-book-bookmark" /> My Notebook ({saved.length})
            </button>
          </div>
        </div>
      </div>

      {notebookOpen && (
        <div className="mt-8 rounded-2xl bg-cf-cream p-5">
          <h2 className="mb-3 font-display text-xl font-bold">My Notebook</h2>
          {saved.length === 0 ? (
            <p className="text-xs text-cf-muted">
              Nothing saved yet. Tap the heart on a dish in{' '}
              <Link to="/dishes" className="font-semibold text-cf-orange hover:underline">Explore Dishes</Link> to add it here.
            </p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 max-[500px]:grid-cols-1">
              {saved.map((dish) => (
                <li key={dish.id} className="flex items-center gap-3 rounded-xl bg-white p-2.5">
                  <img src={dish.image} alt="" className="h-14 w-14 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-base font-bold">{dish.name}</p>
                    <p className="text-[10px] text-cf-muted">{dish.category}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(dish.id)}
                    aria-label={`Remove ${dish.name} from notebook`}
                    className="cursor-pointer px-2 text-cf-orange hover:text-cf-orange-dark"
                  >
                    <i className="fa-solid fa-trash-can text-xs" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </ProfileShell>
  )
}

export default ProfilePage
