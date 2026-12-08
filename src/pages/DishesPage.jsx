import { useState } from 'react'
import Navbar from '../components/Navbar'
import DishExplorer from '../components/DishExplorer'
import RecipeModal from '../components/RecipeModal'
import Footer from '../components/Footer'
import { Link, useLocation } from '../components/Router'
import { dishes } from '../data/dishes'
import { categories, footerLinks } from '../data/site'

const tabs = ['All', ...categories.map((c) => c.name)]

// Reads ?category=Pasta or ?search=adobo from the URL for the initial filters.
function DishesPage({ favoriteIds, onToggleFavorite }) {
  const params = new URLSearchParams(useLocation().search)
  const initialCategory = tabs.includes(params.get('category')) ? params.get('category') : 'All'

  const [search, setSearch] = useState(params.get('search') ?? '')
  const [category, setCategory] = useState(initialCategory)
  const [showFavorites, setShowFavorites] = useState(false)
  const [activeDish, setActiveDish] = useState(null)

  return (
    <div id="top">
      <Navbar
        current="/dishes"
        favoritesCount={favoriteIds.length}
        onShowFavorites={() => {
          setShowFavorites(true)
          setCategory('All')
          setSearch('')
        }}
      />
      <main>
        <DishExplorer
          dishes={dishes}
          tabs={tabs}
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          showFavorites={showFavorites}
          onToggleShowFavorites={() => setShowFavorites((v) => !v)}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          onOpenDish={setActiveDish}
        />
        <p className="bg-cf-sand pb-10 text-center text-xs text-cf-muted">
          Can&apos;t decide?{' '}
          <Link to="/surprise" className="font-semibold text-cf-orange hover:underline">
            Let us surprise you
          </Link>
        </p>
      </main>
      <Footer links={footerLinks} />
      {activeDish && (
        <RecipeModal
          dish={activeDish}
          isFavorite={favoriteIds.includes(activeDish.id)}
          onToggleFavorite={onToggleFavorite}
          onClose={() => setActiveDish(null)}
        />
      )}
    </div>
  )
}

export default DishesPage
