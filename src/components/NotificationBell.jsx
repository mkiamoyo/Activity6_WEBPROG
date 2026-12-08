import { useState } from 'react'

// Toggle state: bell opens/closes a small dropdown.
function NotificationBell({ className = '' }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Notifications"
        title="Notifications"
        className={`flex h-9 w-9 cursor-pointer items-center justify-center text-[22px] transition hover:scale-110 hover:text-cf-orange ${className}`}
      >
        <i className="fa-regular fa-bell" />
      </button>
      {open && (
        <div className="absolute right-0 top-11 z-50 w-56 rounded-xl bg-white p-4 text-left text-cf-brown shadow-xl">
          <h6 className="mb-1 text-xs font-bold">Notifications</h6>
          <p className="text-xs text-cf-muted">You&apos;re all caught up.</p>
        </div>
      )}
    </div>
  )
}

export default NotificationBell
