import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SectionHeading from './components/SectionHeading'
import CategoryCard from './components/CategoryCard'
import Footer from './components/Footer'
import { dishes } from './data/dishes'
import { categories, popularSearches, footerLinks } from './data/site'

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const scrollToDishes = () => document.getElementById('dishes')?.scrollIntoView()

  return (
    <div id="top">
      <Navbar favoritesCount={0} onShowFavorites={() => {}} />
      <main>
        <Hero
          search={search}
          onSearchChange={setSearch}
          onSearchSubmit={scrollToDishes}
          popularSearches={popularSearches}
        />

        <section id="categories" className="px-[8%] pb-24 pt-10 max-[900px]:px-[5%] max-[500px]:px-5">
          <SectionHeading label="FIND YOUR CRAVING" title="Explore Categories" actionHref="#dishes" actionText="View All" />
          <div className="grid grid-cols-4 gap-5 max-[900px]:grid-cols-2 max-[500px]:gap-3">
            {categories.map((c) => (
              <CategoryCard
                key={c.name}
                {...c}
                count={dishes.filter((d) => d.category === c.name).length}
                active={category === c.name}
                onSelect={setCategory}
              />
            ))}
          </div>
        </section>
      </main>
      <Footer links={footerLinks} />
    </div>
  )
}

export default App
