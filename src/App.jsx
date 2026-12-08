import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SectionHeading from './components/SectionHeading'
import CategoryCard from './components/CategoryCard'
import DishExplorer from './components/DishExplorer'
import SurpriseMe from './components/SurpriseMe'
import RecipeModal from './components/RecipeModal'
import Footer from './components/Footer'
import { dishes } from './data/dishes'
import { categories, popularSearches, footerLinks } from './data/site'

function App() {
  // Shared state is kept here and passed down as props (lifting state up).
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [favoriteIds, setFavoriteIds] = useState([])
  const [showFavorites, setShowFavorites] = useState(false)
  const [activeDish, setActiveDish] = useState(null)

  const tabs = ['All', ...categories.map((c) => c.name)]

  const scrollToDishes = () =>
    // wait one tick so the filtered list is rendered before scrolling
    setTimeout(() => document.getElementById('dishes')?.scrollIntoView(), 0)

  const toggleFavorite = (id) =>
    setFavoriteIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))

  const selectCategory = (name) => {
    setCategory(name)
    setShowFavorites(false)
    scrollToDishes()
  }

  const showSavedDishes = () => {
    setShowFavorites(true)
    setCategory('All')
    setSearch('')
    scrollToDishes()
  }

  return (
    <div id="top">
      <Navbar favoritesCount={favoriteIds.length} onShowFavorites={showSavedDishes} />

      <main>
        <Hero
          search={search}
          onSearchChange={setSearch}
          onSearchSubmit={scrollToDishes}
          popularSearches={popularSearches}
        />

        <section className="px-5 pb-[70px] pt-24 text-center max-[500px]:pb-11 max-[500px]:pt-16">
          <div className="mx-auto max-w-[650px]">
            <span className="text-[10px] font-bold tracking-[2.5px] text-cf-orange">WELCOME TO CRAVEFINDS</span>
            <h2 className="my-4 font-display text-[clamp(32px,4vw,45px)] leading-tight">
              A little inspiration
              <br />
              for your next craving.
            </h2>
            <p className="mx-auto max-w-[570px] text-[13px] leading-loose text-[#777067] max-[500px]:text-[11px]">
              Whether you&apos;re craving something savory, sweet, or something new, there&apos;s always
              something delicious waiting to be discovered.
            </p>
          </div>
        </section>

        <section id="categories" className="px-[8%] pb-24 pt-10 max-[900px]:px-[5%] max-[500px]:px-5 max-[500px]:pb-16">
          <SectionHeading label="FIND YOUR CRAVING" title="Explore Categories" actionHref="#dishes" actionText="View All" />
          <div className="grid grid-cols-4 gap-5 max-[900px]:grid-cols-2 max-[500px]:gap-3">
            {categories.map((c) => (
              <CategoryCard
                key={c.name}
                {...c}
                count={dishes.filter((d) => d.category === c.name).length}
                active={category === c.name}
                onSelect={selectCategory}
              />
            ))}
          </div>
        </section>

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
          onToggleFavorite={toggleFavorite}
          onOpenDish={setActiveDish}
        />

        <SurpriseMe dishes={dishes} onOpenDish={setActiveDish} />
      </main>

      <Footer links={footerLinks} />

      {activeDish && (
        <RecipeModal
          dish={activeDish}
          isFavorite={favoriteIds.includes(activeDish.id)}
          onToggleFavorite={toggleFavorite}
          onClose={() => setActiveDish(null)}
        />
      )}
    </div>
  )
}

export default App
