import { useEffect, useState } from 'react'

const labelCls = 'mb-1 block text-[10px] font-bold tracking-[1.5px] text-cf-muted'
const inputCls = 'w-full rounded-lg border border-transparent bg-cf-cream px-4 py-2.5 text-[13px] text-cf-brown outline-none focus:border-cf-olive'

// Create / edit form for a notebook note (controlled inputs + validation).
function NoteModal({ note, onSave, onClose }) {
  const isEditing = Boolean(note.id)
  const [form, setForm] = useState({ ...note, ingredients: note.ingredients.join('\n') })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const onKeyDown = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKeyDown)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previous
    }
  }, [onClose])

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const ingredients = form.ingredients.split('\n').map((line) => line.trim()).filter(Boolean)
    const found = {}
    if (!form.name.trim()) found.name = 'Give your note a name.'
    if (ingredients.length === 0) found.ingredients = 'Add at least one ingredient (one per line).'
    setErrors(found)
    if (Object.keys(found).length > 0) return
    onSave({ ...note, ...form, name: form.name.trim(), ingredients })
  }

  const Error = ({ field }) => errors[field] && <p className="mt-1 text-[11px] text-cf-orange-dark">{errors[field]}</p>

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={isEditing ? 'Edit note' : 'Create note'}>
      <form
        onSubmit={handleSubmit}
        noValidate
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-[28px] bg-white p-7 shadow-2xl max-[500px]:p-5"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold">{isEditing ? 'Edit Note' : 'Create Note'}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="cursor-pointer text-xl text-cf-muted hover:text-cf-orange">&times;</button>
        </div>

        <div className="mb-3">
          <label htmlFor="note-name" className={labelCls}>DISH / NOTE NAME</label>
          <input id="note-name" value={form.name} onChange={update('name')} placeholder="e.g. Lola's Sinigang" className={inputCls} />
          <Error field="name" />
        </div>
        <div className="mb-3">
          <label htmlFor="note-ing" className={labelCls}>INGREDIENTS (ONE PER LINE)</label>
          <textarea id="note-ing" rows={6} value={form.ingredients} onChange={update('ingredients')} className={`${inputCls} resize-y`} />
          <Error field="ingredients" />
        </div>
        <div className="mb-3">
          <label htmlFor="note-price" className={labelCls}>ESTIMATED PRICE</label>
          <input id="note-price" value={form.price} onChange={update('price')} placeholder="e.g. ₱60–₱80 per serving" className={inputCls} />
        </div>
        <div className="mb-5 grid grid-cols-3 gap-3 max-[500px]:grid-cols-1">
          <div>
            <label htmlFor="note-prep" className={labelCls}>PREP TIME</label>
            <input id="note-prep" value={form.prep} onChange={update('prep')} placeholder="10–15 minutes" className={inputCls} />
          </div>
          <div>
            <label htmlFor="note-cook" className={labelCls}>COOKING TIME</label>
            <input id="note-cook" value={form.cook} onChange={update('cook')} placeholder="35–45 minutes" className={inputCls} />
          </div>
          <div>
            <label htmlFor="note-total" className={labelCls}>TOTAL TIME</label>
            <input id="note-total" value={form.total} onChange={update('total')} placeholder="45–60 minutes" className={inputCls} />
          </div>
        </div>

        <div className="flex gap-3">
          <button type="submit" className="cursor-pointer rounded-full bg-cf-olive px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cf-olive-dark">
            <i className="fa-solid fa-floppy-disk mr-1.5" /> Save Note
          </button>
          <button type="button" onClick={onClose} className="cursor-pointer rounded-full border border-cf-brown px-6 py-2.5 text-xs font-semibold text-cf-brown transition-colors hover:bg-cf-brown hover:text-white">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default NoteModal
