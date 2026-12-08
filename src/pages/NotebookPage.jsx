import { useState } from 'react'
import Logo from '../components/Logo'
import NotificationBell from '../components/NotificationBell'
import NoteCard from '../components/NoteCard'
import NoteModal from '../components/NoteModal'
import { Link } from '../components/Router'
import { blankNote } from '../data/notebook'

function NotebookPage({ notes, onSaveNote, onDeleteNote }) {
  // editing = null (closed) | a note object (edit) | blankNote (create)
  const [editing, setEditing] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)

  const save = (note) => {
    onSaveNote(note)
    setEditing(null)
  }

  return (
    <div className="min-h-screen bg-white px-5 pb-16 pt-3 max-[500px]:px-3">
      <div className="mx-auto max-w-[1100px]">
        <header className="mb-3 flex items-center justify-between">
          <Link to="/home" aria-label="CraveFinds home" className="flex items-end">
            <Logo />
            <span className="mb-3 text-[8px] text-cf-muted">Home</span>
          </Link>
          <div className="flex items-center gap-3 text-[26px] text-cf-brown max-[500px]:gap-1.5">
            <Link to="/profile" title="Profile" aria-label="Profile" className="flex h-10 w-10 items-center justify-center hover:text-cf-orange">
              <i className="fa-regular fa-circle-user" />
            </Link>
            <Link to="/settings" title="Settings" aria-label="Settings" className="flex h-10 w-10 items-center justify-center hover:text-cf-orange">
              <i className="fa-solid fa-gear" />
            </Link>
            <NotificationBell variant="alert" />
          </div>
        </header>

        <section className="mb-12 rounded-[48px] bg-[#f8f0dc] px-6 py-14 text-center max-[600px]:rounded-[32px] max-[600px]:py-10">
          <h1 className="mx-auto mb-8 max-w-[640px] text-[clamp(32px,5vw,55px)] font-bold leading-[1.15]">
            Welcome to your Notebook, Craver!
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-10 max-[600px]:gap-4">
            <button
              type="button"
              onClick={() => setEditing(blankNote)}
              className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-cf-brown px-9 py-2.5 text-[13px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-cf-orange max-[600px]:px-6"
            >
              <span className="text-lg leading-none">+</span> Create Notes
            </button>
            <Link
              to="/dishes"
              className="rounded-lg bg-cf-brown px-9 py-2.5 text-[13px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-cf-orange max-[600px]:px-6"
            >
              Explore Dishes!
            </Link>
          </div>
        </section>

        <h2 className="mb-3 pl-3 text-[22px] font-bold text-[#999]" aria-live="polite">
          Saved {notes.length}
        </h2>

        {notes.length > 0 ? (
          <div className="flex flex-col gap-6">
            {notes.map((note) => (
              <NoteCard key={note.id} note={note} onEdit={setEditing} onDelete={setPendingDelete} />
            ))}
          </div>
        ) : (
          <div className="rounded-[40px] bg-[#f8f0dc] px-6 py-14 text-center">
            <i className="fa-regular fa-heart mb-3 text-4xl text-cf-orange" />
            <h3 className="font-display text-2xl font-bold">Nothing saved yet</h3>
            <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-cf-muted">
              Tap the heart on any dish in Explore Dishes and it lands here automatically, or write your own note with Create Notes.
            </p>
          </div>
        )}
      </div>

      {editing && <NoteModal note={editing} onSave={save} onClose={() => setEditing(null)} />}

      {pendingDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4" onClick={() => setPendingDelete(null)} role="alertdialog" aria-modal="true" aria-label="Confirm delete">
          <div className="w-full max-w-[380px] rounded-[24px] bg-white p-7 text-center shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="mb-2 font-display text-xl font-bold">Delete &ldquo;{pendingDelete.name}&rdquo;?</h3>
            <p className="mb-5 text-xs text-cf-muted">
              {pendingDelete.dishId ? 'It will also be removed from your favorites.' : 'This note will be removed from your notebook.'}
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onDeleteNote(pendingDelete)
                  setPendingDelete(null)
                }}
                className="cursor-pointer rounded-full bg-[#ff0000] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#cc0000]"
              >
                Delete
              </button>
              <button type="button" onClick={() => setPendingDelete(null)} className="cursor-pointer rounded-full border border-cf-brown px-6 py-2.5 text-xs font-semibold hover:bg-cf-brown hover:text-white">
                Keep it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default NotebookPage
