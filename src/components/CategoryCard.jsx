function CategoryCard({ name, icon, blurb, count, active, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(name)}
      aria-pressed={active}
      className={`flex min-h-[190px] cursor-pointer flex-col items-center justify-center rounded-2xl px-4 py-7 text-cf-brown shadow-[0_5px_20px_rgba(48,42,37,0.05)] transition duration-300 hover:-translate-y-[7px] hover:bg-[#f1e8d4] hover:shadow-[0_10px_25px_rgba(48,42,37,0.1)] max-[500px]:min-h-[160px] max-[500px]:px-2.5 max-[500px]:py-5 ${
        active ? 'bg-[#f1e8d4] ring-2 ring-cf-olive' : 'bg-white'
      }`}
    >
      <div className="mb-4 flex h-[65px] w-[65px] items-center justify-center rounded-full bg-cf-olive-soft text-[25px] text-cf-olive-dark max-[500px]:h-[52px] max-[500px]:w-[52px] max-[500px]:text-[21px]">
        <i className={`fa-solid ${icon}`} />
      </div>
      <h3 className="mb-1.5 font-display text-lg max-[500px]:text-[15px]">{name}</h3>
      <span className="text-[10px] text-[#888078]">{blurb}</span>
      <span className="mt-2 text-[10px] font-semibold text-cf-orange">
        {count} {count === 1 ? 'dish' : 'dishes'}
      </span>
    </button>
  )
}

export default CategoryCard
