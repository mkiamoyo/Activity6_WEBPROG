import { useState } from 'react'

// Toggle state: bell opens/closes a small dropdown.
function NotificationBell({ className = '', variant = 'bell' }) {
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
        {variant === 'alert' ? (
          <span className="relative flex h-[27px] w-[27px] items-center justify-center rounded-md border-2 border-current text-base font-bold leading-none">
            !<span className="absolute -right-1.5 -top-1.5 h-2.5 w-2.5 rounded-full bg-red-600" />
          </span>
        ) : (
          <i className="fa-regular fa-bell" />
        )}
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
