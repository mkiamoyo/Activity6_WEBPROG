// One saved recipe in the Notebook (matches the Figma card: Ingredients / Price / Time boxes).
function InfoBox({ title, children, className = '' }) {
  return (
    <div className={`rounded-2xl border-[5px] border-[#d7dca9] bg-cf-cream px-5 py-3 shadow-[0_3px_6px_rgba(48,42,37,0.12)] ${className}`}>
      <h3 className="mb-1 text-[19px] font-bold leading-tight">{title}</h3>
      {children}
    </div>
  )
}

function NoteCard({ note, onEdit, onDelete }) {
  const times = [
    ['Preparation time', note.prep],
    ['Cooking time', note.cook],
    ['Total time', note.total],
  ].filter(([, value]) => value)

  return (
    <article className="rounded-[40px] bg-[#f8f0dc] px-10 py-8 max-[600px]:rounded-[28px] max-[600px]:px-5 max-[600px]:py-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-[40px] font-bold leading-none text-cf-orange max-[600px]:text-[32px]">{note.name}</h2>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => onEdit(note)}
            className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#a9b86b] px-5 py-2 text-[13px] font-bold text-white transition-colors hover:bg-cf-olive-dark"
          >
            <i className="fa-solid fa-pencil text-xs" /> Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(note)}
            className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#ff0000] px-5 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#cc0000]"
          >
            <i className="fa-regular fa-trash-can text-xs" /> Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[1.15fr_1fr] gap-6 max-[800px]:grid-cols-1">
        <InfoBox title="Ingredients">
          <ul className="list-disc space-y-0.5 pl-5 text-[13px]">
            {note.ingredients.map((item, i) => (
              <li key={`${item}-${i}`}>{item}</li>
            ))}
          </ul>
        </InfoBox>

        <div className="flex flex-col gap-4">
          <InfoBox title="Estimated Price">
            <p className="text-[13px]">{note.price || 'Not set'}</p>
          </InfoBox>
          <InfoBox title="Estimated Time">
            {times.length === 0 ? (
              <p className="text-[13px]">Not set</p>
            ) : (
              <ul className="list-disc space-y-0.5 pl-5 text-[13px]">
                {times.map(([label, value]) => (
                  <li key={label}>
                    {label}: {value}
                  </li>
                ))}
              </ul>
            )}
          </InfoBox>
        </div>
      </div>
    </article>
  )
}

export default NoteCard
