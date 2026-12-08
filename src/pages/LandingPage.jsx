import { useState } from 'react'
import Logo from '../components/Logo'
import { Link, navigate } from '../components/Router'
import { cravingOptions } from '../data/site'

function LandingPage() {
  const [craving, setCraving] = useState('')
  const [showHint, setShowHint] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!craving) return setShowHint(true)
    // like the original prototype, picking a craving leads to the log in page
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-[#252525] p-1.5">
      <div className="min-h-[calc(100vh-12px)] overflow-hidden border border-[#333]">
        <header className="flex h-[78px] items-center justify-between bg-white px-5 max-[500px]:h-[70px] max-[500px]:px-3">
          <Logo />
          <nav className="flex items-center gap-4 max-[500px]:gap-2.5">
            <Link to="/login" className="text-base text-cf-brown max-[500px]:text-[13px]">
              Log In
            </Link>
            <Link
              to="/signup"
              className="rounded-full bg-cf-olive px-5 py-1.5 text-base text-white max-[500px]:px-3 max-[500px]:text-[13px]"
            >
              Sign Up
            </Link>
          </nav>
        </header>

        <main
          className="flex min-h-[calc(100vh-90px)] items-center justify-center bg-cover bg-center px-5 py-10 text-center"
          style={{ backgroundImage: "linear-gradient(rgba(20,18,16,.68),rgba(20,18,16,.68)),url('/img/choice-1.webp')" }}
        >
          <div className="-mt-4 w-full max-w-[850px]">
            <h2 className="-mb-1 font-display text-[34px] font-bold text-[#f1f2d5] max-md:text-[27px] max-[500px]:text-[23px]">
              Good day, Craver!
            </h2>
            <h1 className="mb-3 font-display text-[68px] font-extrabold leading-[1.15] text-[#f1f2d5] max-md:text-5xl max-[500px]:text-[38px]">
              <span className="text-cf-orange">Your food,</span> your way.
            </h1>
            <p className="mb-3 text-base font-light leading-normal text-cf-cream max-md:text-sm max-[500px]:text-xs">
              Can&apos;t decide what to eat today? Discover local dishes, generate random cravings based on your
              budget, or find recipes in seconds.
            </p>

            <section className="mx-auto w-full max-w-[610px] rounded-[19px] bg-white px-7 pb-4 pt-4 text-left max-[500px]:p-4">
              <p className="mb-2 text-base text-cf-brown max-[500px]:text-sm">What are you craving today?</p>
              <form onSubmit={handleSubmit}>
                <div className="flex items-center gap-1.5 max-[500px]:flex-wrap">
                  {cravingOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={craving === option}
                      onClick={() => {
                        setCraving(option)
                        setShowHint(false)
                      }}
                      className={`flex h-[33px] flex-1 cursor-pointer items-center justify-center rounded-xl border px-3.5 text-sm max-[500px]:min-w-[30%] max-[500px]:text-xs ${
                        craving === option
                          ? 'border-cf-orange bg-cf-orange text-white'
                          : 'border-[#777] bg-white text-cf-orange hover:bg-[#fff2eb]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                  <button
                    type="submit"
                    className="h-[33px] cursor-pointer whitespace-nowrap rounded-xl bg-cf-olive px-[17px] text-[15px] text-white hover:bg-[#91a753] max-[500px]:mt-1 max-[500px]:w-full"
                  >
                    <i className="fa-solid fa-magnifying-glass mr-1.5 text-xs" />
                    Find Craving
                  </button>
                </div>
                {showHint && <p className="mt-2 text-xs text-cf-orange-dark">Pick something you&apos;re craving first!</p>}
              </form>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}

export default LandingPage
