import { useState } from 'react'
import Navbar from '../components/Navbar'
import SurpriseMe from '../components/SurpriseMe'
import RecipeModal from '../components/RecipeModal'
import Footer from '../components/Footer'
import { Link, navigate } from '../components/Router'
import { dishes } from '../data/dishes'
import { footerLinks } from '../data/site'

function SurprisePage({ favoriteIds, onToggleFavorite }) {
  const [activeDish, setActiveDish] = useState(null)

  return (
    <div id="top">
      <Navbar current="/surprise" favoritesCount={favoriteIds.length} onShowFavorites={() => navigate('/dishes')} />
      <main className="px-5 pt-16 text-center">
        <h1 className="font-display text-[40px] font-extrabold max-[500px]:text-[30px]">Ready for a surprise?</h1>
        <p className="mt-2 text-sm text-cf-muted">Your next favorite meal might be one click away.</p>
        <SurpriseMe dishes={dishes} onOpenDish={setActiveDish} />
        <Link to="/home" className="mb-16 inline-block text-xs font-semibold text-cf-orange hover:underline">
          ← Back to Home
        </Link>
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

export default SurprisePage
