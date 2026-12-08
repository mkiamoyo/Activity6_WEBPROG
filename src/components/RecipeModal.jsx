import { useEffect } from 'react'
import FavoriteButton from './FavoriteButton'
import VideoPlayer from './VideoPlayer'

function RecipeModal({ dish, isFavorite, onToggleFavorite, onClose }) {
  // Close with the Escape key and stop the page behind from scrolling.
  useEffect(() => {
    const onKeyDown = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${dish.recipeTitle} recipe`}
    >
      <div
        className="max-h-[90vh] w-full max-w-[640px] overflow-y-auto rounded-[20px] bg-cf-brown text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[220px] max-[500px]:h-[170px]">
          <img src={dish.image} alt={dish.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-cf-brown to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close recipe"
            className="absolute left-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-cf-brown shadow-md"
          >
            <i className="fa-solid fa-xmark" />
          </button>
          <FavoriteButton
            active={isFavorite}
            label={dish.name}
            onToggle={() => onToggleFavorite(dish.id)}
            className="absolute right-3 top-3"
          />
        </div>

        <div className="px-8 pb-8 pt-2 max-[500px]:px-5">
          <span className="text-[10px] font-bold uppercase tracking-[2px] text-cf-olive">{dish.category}</span>
          <h3 className="mb-4 font-display text-[28px] font-bold leading-tight text-[#f4c58a]">{dish.recipeTitle}</h3>

          <h4 className="mb-2 text-sm font-medium text-[#a9ba70]">Ingredients</h4>
          <ul className="mb-5 grid list-disc grid-cols-2 gap-x-6 gap-y-1 pl-5 text-[13px] leading-relaxed max-[500px]:grid-cols-1">
            {dish.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h4 className="mb-2 text-sm font-medium text-[#a9ba70]">Cooking Procedure</h4>
          <ol className="list-decimal space-y-1.5 pl-5 text-[13px] leading-relaxed">
            {dish.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          {/* key resets the player when a different dish is opened */}
          {dish.videoId && <VideoPlayer key={dish.videoId} videoId={dish.videoId} title={dish.videoTitle} />}
        </div>
      </div>
    </div>
  )
}

export default RecipeModal
