import { useState } from 'react'
import ProfileShell from '../components/ProfileShell'
import { Link, navigate } from '../components/Router'

const labelCls = 'mb-1 block text-[10px] font-bold tracking-[1.5px] text-cf-muted'
const inputCls =
  'w-full rounded-lg border border-transparent bg-cf-cream px-4 py-2.5 text-[13px] outline-none focus:border-cf-olive'

function EditProfilePage({ profile, onSave }) {
  // Controlled form: a draft copy of the profile, only saved when "Save Changes" is pressed.
  const [draft, setDraft] = useState(profile)
  const [errors, setErrors] = useState({})

  const update = (field) => (e) => setDraft({ ...draft, [field]: e.target.value })

  const handlePhoto = (e) => {
    const file = e.target.files?.[0]
    if (file) setDraft({ ...draft, photo: URL.createObjectURL(file) })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = {}
    if (!draft.name.trim()) found.name = 'Name is required.'
    if (!draft.username.trim()) found.username = 'Username is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) found.email = 'Enter a valid email.'
    setErrors(found)
    if (Object.keys(found).length > 0) return
    onSave(draft)
    navigate('/profile')
  }

  const Error = ({ field }) => errors[field] && <p className="mt-1 text-[11px] text-cf-orange-dark">{errors[field]}</p>

  return (
    <ProfileShell title="Edit Profile Details" backTo="/profile">
      <form onSubmit={handleSubmit} noValidate className="flex items-start gap-9 px-6 max-md:flex-col max-md:items-center max-md:px-0">
        <div className="relative shrink-0 md:-mt-24">
          <img src={draft.photo} alt="Profile preview" className="h-[175px] w-[175px] rounded-full border-4 border-[#a9b86b] object-cover" />
          <label
            htmlFor="photo"
            className="absolute bottom-2 right-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-cf-orange text-white shadow-md"
            title="Change photo"
          >
            <i className="fa-solid fa-camera" />
          </label>
          <input type="file" id="photo" accept="image/*" onChange={handlePhoto} className="sr-only" />
        </div>

        <div className="w-full min-w-0 flex-1">
          <div className="mb-3">
            <label htmlFor="fullname" className={labelCls}>FULL NAME</label>
            <input id="fullname" value={draft.name} onChange={update('name')} className={inputCls} />
            <Error field="name" />
          </div>
          <div className="mb-3">
            <label htmlFor="username" className={labelCls}>USERNAME</label>
            <input id="username" value={draft.username} onChange={update('username')} className={inputCls} />
            <Error field="username" />
          </div>
          <div className="mb-3">
            <label htmlFor="bio" className={labelCls}>BIO</label>
            <textarea id="bio" rows={2} value={draft.bio} onChange={update('bio')} className={`${inputCls} resize-none`} />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className={labelCls}><i className="fa-solid fa-envelope mr-1" />EMAIL</label>
            <input id="email" type="email" value={draft.email} onChange={update('email')} className={inputCls} />
            <Error field="email" />
          </div>
          <div className="mb-5">
            <label htmlFor="phone" className={labelCls}><i className="fa-solid fa-phone mr-1" />NUMBER</label>
            <input id="phone" type="tel" value={draft.phone} onChange={update('phone')} className={inputCls} />
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="submit" className="flex cursor-pointer items-center gap-2 rounded-full bg-cf-olive px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cf-olive-dark">
              <i className="fa-solid fa-floppy-disk" /> Save Changes
            </button>
            <Link to="/profile" className="flex items-center gap-2 rounded-full border border-cf-brown px-5 py-2.5 text-xs font-semibold text-cf-brown transition-colors hover:bg-cf-brown hover:text-white">
              <i className="fa-solid fa-xmark" /> Cancel Changes
            </Link>
          </div>
        </div>
      </form>
    </ProfileShell>
  )
}

export default EditProfilePage
