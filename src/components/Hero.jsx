import { useState } from 'react'

function Hero({ search, onSearchChange, onSearchSubmit, popularSearches }) {
  // Only show the "popular searches" dropdown while the input is focused.
  const [focused, setFocused] = useState(false)

  return (
    <section
      className="relative flex min-h-[650px] items-center justify-center bg-cover bg-center px-5 py-20 max-[500px]:min-h-[570px] max-[500px]:py-16"
      style={{ backgroundImage: "url('/img/hero.jpg')" }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(25,22,19,0.85),rgba(25,22,19,0.55),rgba(25,22,19,0.25))] max-[500px]:bg-[rgba(25,22,19,0.68)]" />

      <div className="relative z-10 flex w-full max-w-[850px] flex-col items-center gap-5 text-center">
        <span className="text-[11px] font-semibold tracking-[3px] text-[#d9e3b4] max-[500px]:text-[8px] max-[500px]:tracking-[1.8px]">
          <i className="fa-solid fa-utensils mr-2" />
          YOUR FOOD DISCOVERY STARTS HERE
        </span>

        <h1 className="font-display text-[clamp(43px,7vw,78px)] font-extrabold leading-[1.08] text-white">
          Good day, Craver!
          <br />
          <span className="text-[#d5b18d]">Your food, your way.</span>
        </h1>

        <p className="max-w-[540px] text-sm font-light leading-[1.9] text-cf-cream max-[500px]:max-w-[310px] max-[500px]:text-[11px]">
          Can&apos;t decide what to eat today? Discover local dishes, generate random cravings
          based on your budget, or find recipes in seconds.
        </p>

        {/* Controlled search bar */}
        <div className="relative w-[470px] max-w-full">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setFocused(false)
              onSearchSubmit()
            }}
            className="relative z-[3] flex h-[58px] items-center rounded-full bg-white px-[22px] shadow-[0_8px_25px_rgba(0,0,0,0.18)] max-[500px]:h-[49px] max-[500px]:px-[15px]"
          >
            <button type="submit" aria-label="Search" className="mr-3.5 shrink-0 cursor-pointer text-[17px] text-cf-orange">
              <i className="fa-solid fa-magnifying-glass" />
            </button>
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="What are you craving today?"
              autoComplete="off"
              className="w-full min-w-0 bg-transparent text-[13px] text-cf-brown outline-none placeholder:text-[#999] max-[500px]:text-[11px]"
            />
          </form>

          {focused && (
            <div className="absolute left-0 top-[65px] z-10 w-full rounded-2xl bg-white p-5 shadow-[0_8px_25px_rgba(0,0,0,0.18)] max-[500px]:top-[55px] max-[500px]:p-[15px]">
              <p className="mb-3 text-left text-[10px] font-bold tracking-[1.5px] text-cf-olive">POPULAR SEARCHES</p>
              <div className="grid grid-cols-2 gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    // onMouseDown fires before the input loses focus, so the click isn't lost.
                    onMouseDown={(e) => {
                      e.preventDefault()
                      onSearchChange(term)
                      setFocused(false)
                      onSearchSubmit()
                    }}
                    className="cursor-pointer rounded-lg bg-cf-cream p-2.5 text-center text-xs text-cf-brown transition-colors hover:bg-cf-olive hover:text-white max-[500px]:text-[10px]"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#dishes"
            className="inline-flex min-w-[180px] items-center justify-center gap-3 rounded-full bg-cf-orange px-7 py-3.5 text-[13px] font-semibold text-white transition hover:-translate-y-[3px] hover:bg-cf-orange-dark"
          >
            Explore Dishes <i className="fa-solid fa-arrow-right" />
          </a>
          <a
            href="#surprise"
            className="inline-flex min-w-[180px] items-center justify-center gap-2.5 rounded-full border border-cf-cream px-7 py-3.5 text-[13px] font-semibold text-cf-cream transition hover:-translate-y-[3px] hover:bg-cf-cream hover:text-cf-brown"
          >
            <i className="fa-solid fa-wand-magic-sparkles" /> Surprise Me!
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 hidden items-center gap-3 text-[9px] tracking-[2px] text-cf-cream opacity-80 sm:flex">
        <span>GOOD FOOD. GOOD MOOD.</span>
        <i className="fa-solid fa-chevron-down" />
        <span>SCROLL TO EXPLORE</span>
      </div>
    </section>
  )
}

export default Hero
