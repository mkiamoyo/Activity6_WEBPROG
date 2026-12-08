import FavoriteButton from './FavoriteButton'

function DishCard({ dish, isFavorite, onToggleFavorite, onOpen }) {
  const { name, image, tagline, badge, category } = dish

  return (
    <article className="group relative overflow-hidden rounded-2xl bg-white shadow-[0_5px_20px_rgba(48,42,37,0.06)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_12px_30px_rgba(48,42,37,0.13)]">
      <div className="relative h-[230px] overflow-hidden max-[500px]:h-[145px]">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.07]"
        />
        {badge && (
          <span className="absolute left-4 top-4 rounded-full bg-cf-olive px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[1px] text-white max-[500px]:left-2 max-[500px]:top-2 max-[500px]:text-[7px]">
            {badge}
          </span>
        )}
        <FavoriteButton
          active={isFavorite}
          label={name}
          onToggle={() => onToggleFavorite(dish.id)}
          className="absolute right-3 top-3"
        />
      </div>

      <div className="p-[22px] max-[500px]:p-3.5">
        <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-cf-olive-dark">{category}</span>
        <h3 className="mb-2 mt-1 font-display text-[23px] max-[500px]:text-base">{name}</h3>
        <p className="mb-[18px] text-[11px] leading-[1.8] text-cf-muted max-[500px]:text-[9px]">{tagline}</p>
        <button
          type="button"
          onClick={() => onOpen(dish)}
          className="inline-flex cursor-pointer items-center gap-2 text-[11px] font-semibold text-cf-orange max-[500px]:text-[9px]"
        >
          View Recipe
          <i className="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </article>
  )
}

export default DishCard
