import DishCard from './DishCard'
import SectionHeading from './SectionHeading'

// Search, category and favourites state live in <App/> ("lifting state up");
// this component only receives them as props and reports changes back.
function DishExplorer({
  dishes,
  tabs,
  search,
  onSearchChange,
  category,
  onCategoryChange,
  showFavorites,
  onToggleShowFavorites,
  favoriteIds,
  onToggleFavorite,
  onOpenDish,
}) {
  const term = search.trim().toLowerCase()

  const visible = dishes.filter((dish) => {
    const matchesCategory = category === 'All' || dish.category === category
    const matchesSearch =
      term === '' ||
      dish.name.toLowerCase().includes(term) ||
      dish.category.toLowerCase().includes(term) ||
      dish.ingredients.some((item) => item.toLowerCase().includes(term))
    const matchesFavorites = !showFavorites || favoriteIds.includes(dish.id)
    return matchesCategory && matchesSearch && matchesFavorites
  })

  const clearFilters = () => {
    onSearchChange('')
    onCategoryChange('All')
    if (showFavorites) onToggleShowFavorites()
  }

  return (
    <section id="dishes" className="bg-cf-sand px-[8%] pb-24 pt-20 max-[900px]:px-[5%] max-[500px]:px-5 max-[500px]:py-16">
      <SectionHeading
        label="SOMETHING DELICIOUS"
        title="Popular Food Picks"
        subtitle="Discover dishes that might become your next favorite."
      />

      {/* Live search + category tabs + favourites toggle */}
      <div className="mb-8 flex flex-col gap-4">
        <div className="flex h-12 max-w-[420px] items-center rounded-full bg-white px-5 shadow-[0_5px_20px_rgba(48,42,37,0.06)]">
          <i className="fa-solid fa-magnifying-glass mr-3 text-sm text-cf-orange" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search dishes or ingredients..."
            aria-label="Search dishes"
            className="w-full min-w-0 bg-transparent text-[13px] outline-none placeholder:text-[#999]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Dish categories">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={category === tab}
              onClick={() => onCategoryChange(tab)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                category === tab
                  ? 'border-cf-orange bg-cf-orange text-white'
                  : 'border-[#d9d0bd] bg-white text-cf-brown hover:border-cf-orange hover:text-cf-orange'
              }`}
            >
              {tab}
            </button>
          ))}

          <button
            type="button"
            onClick={onToggleShowFavorites}
            aria-pressed={showFavorites}
            className={`ml-auto cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
              showFavorites
                ? 'border-cf-olive-dark bg-cf-olive-dark text-white'
                : 'border-[#d9d0bd] bg-white text-cf-brown hover:border-cf-olive-dark'
            }`}
          >
            <i className={`${showFavorites ? 'fa-solid' : 'fa-regular'} fa-heart mr-1.5`} />
            Saved ({favoriteIds.length})
          </button>
        </div>
      </div>

      <p className="mb-5 text-[11px] text-cf-muted" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? 'dish' : 'dishes'}
      </p>

      {visible.length > 0 ? (
        <div className="grid grid-cols-3 gap-7 max-[900px]:grid-cols-2 max-[500px]:gap-3.5 max-[350px]:grid-cols-1">
          {visible.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              isFavorite={favoriteIds.includes(dish.id)}
              onToggleFavorite={onToggleFavorite}
              onOpen={onOpenDish}
            />
          ))}
        </div>
      ) : (
        // Conditional rendering: friendly empty state
        <div className="rounded-2xl bg-white px-6 py-14 text-center shadow-[0_5px_20px_rgba(48,42,37,0.05)]">
          <i className="fa-solid fa-plate-wheat mb-4 text-4xl text-cf-olive" />
          <h3 className="font-display text-2xl">
            {category === 'Drinks' && term === '' && !showFavorites ? 'Drinks are coming soon' : 'No cravings found'}
          </h3>
          <p className="mx-auto mb-5 mt-2 max-w-sm text-xs leading-relaxed text-cf-muted">
            {category === 'Drinks' && term === '' && !showFavorites
              ? "We're still mixing up our drinks menu. Check out another category in the meantime."
              : 'Try a different search word, another category, or clear your filters.'}
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="cursor-pointer rounded-full bg-cf-olive px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cf-olive-dark"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  )
}

export default DishExplorer
