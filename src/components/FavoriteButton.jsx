// Like / bookmark toggle used on cards and in the recipe modal.
function FavoriteButton({ active, onToggle, label, className = '' }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      aria-label={active ? `Remove ${label} from saved` : `Save ${label}`}
      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[15px] shadow-md transition hover:scale-110 ${
        active ? 'text-cf-orange' : 'text-cf-brown'
      } ${className}`}
    >
      <i className={`${active ? 'fa-solid' : 'fa-regular'} fa-heart`} />
    </button>
  )
}

export default FavoriteButton
