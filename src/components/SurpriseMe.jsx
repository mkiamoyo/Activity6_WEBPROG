import { useEffect, useRef, useState } from 'react'

function SurpriseMe({ dishes, onOpenDish }) {
  const [result, setResult] = useState(null)
  const [rolling, setRolling] = useState(false)
  const timerRef = useRef(null)

  // Clear any pending timer if the component unmounts mid-roll.
  useEffect(() => () => clearTimeout(timerRef.current), [])

  const roll = () => {
    setRolling(true)
    timerRef.current = setTimeout(() => {
      // Pick a random dish that isn't the one we just showed.
      const pool = dishes.filter((d) => d.id !== result?.id)
      setResult(pool[Math.floor(Math.random() * pool.length)])
      setRolling(false)
    }, 1100)
  }

  return (
    <section
      id="surprise"
      className="relative mx-auto my-[100px] flex min-h-[330px] w-[84%] max-w-[1250px] items-center justify-between gap-8 overflow-hidden rounded-[20px] bg-cf-brown px-[65px] py-14 max-[900px]:w-[90%] max-[900px]:p-11 max-[500px]:my-16 max-[500px]:w-[calc(100%-40px)] max-[500px]:rounded-2xl max-[500px]:px-6 max-[500px]:py-9"
    >
      <div className="relative z-[2] max-w-[560px]">
        <span className="text-[10px] font-bold tracking-[2.5px] text-[#b7c984]">CAN&apos;T DECIDE WHAT TO EAT?</span>
        <h2 className="my-4 font-display text-[43px] leading-tight text-cf-cream max-[500px]:text-[34px]">
          Let us surprise
          <br />
          your taste buds!
        </h2>
        <p className="mb-6 max-w-[440px] text-xs leading-loose text-[#d0c6b7] max-[500px]:text-[10px]">
          Leave the decision to us. Discover a random dish and find your next food obsession.
        </p>
        <button
          type="button"
          onClick={roll}
          disabled={rolling}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-cf-olive px-6 py-3.5 text-xs font-semibold text-white transition hover:-translate-y-[3px] hover:bg-cf-orange disabled:cursor-wait disabled:opacity-70"
        >
          <i className={`fa-solid ${rolling ? 'fa-spinner fa-spin-pulse' : 'fa-wand-magic-sparkles'}`} />
          {rolling ? 'Rolling...' : result ? 'Try Again' : 'Surprise Me!'}
        </button>
      </div>

      {/* Result panel — three states: idle, rolling, result */}
      <div className="relative z-[2] flex h-[230px] w-[230px] shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-cf-cream/15 max-[900px]:h-[170px] max-[900px]:w-[170px] max-[500px]:hidden">
        {rolling ? (
          <span className="animate-pulse font-display text-7xl text-cf-cream/60">?</span>
        ) : result ? (
          <button
            type="button"
            onClick={() => onOpenDish(result)}
            aria-label={`View recipe for ${result.name}`}
            className="group relative h-full w-full cursor-pointer"
          >
            <img src={result.image} alt={result.name} className="h-full w-full object-cover" />
            <span className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/80 to-transparent pb-5 text-center">
              <span className="font-display text-base font-bold text-white">{result.name}</span>
              <span className="text-[10px] text-[#b7c984] group-hover:underline">View recipe ➜</span>
            </span>
          </button>
        ) : (
          <i className="fa-solid fa-utensils text-[100px] text-cf-cream/15 max-[900px]:text-[75px]" />
        )}
      </div>

      {/* On phones the circle is hidden, so show the result inline instead */}
      {result && !rolling && (
        <button
          type="button"
          onClick={() => onOpenDish(result)}
          className="hidden w-full cursor-pointer items-center gap-3 rounded-xl bg-white/10 p-3 text-left max-[500px]:flex"
        >
          <img src={result.image} alt="" className="h-14 w-14 rounded-lg object-cover" />
          <span>
            <span className="block text-[9px] font-bold tracking-[1.5px] text-[#b7c984]">YOUR SURPRISE!</span>
            <span className="block font-display text-lg text-white">{result.name}</span>
            <span className="text-[10px] text-cf-cream">View recipe ➜</span>
          </span>
        </button>
      )}
    </section>
  )
}

export default SurpriseMe
