import { useEffect, useRef, useState } from 'react'

const STEPS = 15 // how many dishes flash by before landing on the winner

// Pick a random dish that is not `exclude`.
const randomDish = (dishes, exclude) => {
  const pool = dishes.filter((d) => d.id !== exclude?.id)
  return pool[Math.floor(Math.random() * pool.length)]
}

function SurpriseMe({ dishes, onOpenDish }) {
  const [result, setResult] = useState(null)
  const [flash, setFlash] = useState(null) // the dish currently flashing by while rolling
  const [rolling, setRolling] = useState(false)
  const timerRef = useRef(null)

  // Clear any pending timer if the component unmounts mid-roll.
  useEffect(() => () => clearTimeout(timerRef.current), [])

  const roll = () => {
    if (rolling) return
    const winner = randomDish(dishes, result)
    let step = 0
    let shown = result
    setRolling(true)
    setResult(null)

    // Slot-machine style: dishes flash by quickly, then slow down and land on the winner.
    const tick = () => {
      step += 1
      if (step >= STEPS) {
        setFlash(null)
        setResult(winner)
        setRolling(false)
        return
      }
      shown = randomDish(dishes.filter((d) => d.id !== winner.id || step > STEPS - 3), shown)
      setFlash(step === STEPS - 1 ? winner : shown)
      timerRef.current = setTimeout(tick, 60 + step * step * 2.2)
    }
    tick()
  }

  const display = rolling ? flash : result

  return (
    <section
      id="surprise"
      className="relative mx-auto my-[100px] flex min-h-[330px] w-[84%] max-w-[1250px] items-center justify-between gap-8 overflow-hidden rounded-[20px] bg-cf-brown px-[65px] py-14 max-[900px]:w-[90%] max-[900px]:p-11 max-md:flex-col md:text-left max-md:text-center max-[500px]:my-16 max-[500px]:w-[calc(100%-40px)] max-[500px]:rounded-2xl max-[500px]:px-6 max-[500px]:py-9"
    >
      <div className="relative z-[2] max-w-[560px]">
        <span className="text-[10px] font-bold tracking-[2.5px] text-[#b7c984]">CAN&apos;T DECIDE WHAT TO EAT?</span>
        <h2 className="my-4 font-display text-[43px] leading-tight text-cf-cream max-[500px]:text-[34px]">
          Let us surprise
          <br />
          your taste buds!
        </h2>
        <p className="mb-6 max-w-[440px] text-xs leading-loose text-[#d0c6b7] max-md:mx-auto max-[500px]:text-[10px]">
          Leave the decision to us. Discover a random dish and find your next food obsession.
        </p>
        <button
          type="button"
          onClick={roll}
          disabled={rolling}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-cf-olive px-6 py-3.5 text-xs font-semibold text-white transition hover:-translate-y-[3px] hover:bg-cf-orange disabled:cursor-wait disabled:opacity-70"
        >
          <i className={`fa-solid ${rolling ? 'fa-spinner fa-spin-pulse' : 'fa-wand-magic-sparkles'}`} />
          {rolling ? 'Shuffling...' : result ? 'Try Again' : 'Surprise Me!'}
        </button>
      </div>

      {/* Result circle: idle -> shuffling (images flash by) -> result (pops in) */}
      <div className="relative z-[2] shrink-0">
        {/* spinning dashed ring while shuffling */}
        <div
          className={`absolute -inset-3 rounded-full border-2 border-dashed border-cf-olive/70 ${
            rolling ? 'animate-spin [animation-duration:2.5s] motion-reduce:animate-none' : 'opacity-0'
          } transition-opacity`}
        />
        <div className="relative flex h-[230px] w-[230px] items-center justify-center overflow-hidden rounded-full border-2 border-cf-cream/15 bg-black/20 max-[900px]:h-[190px] max-[900px]:w-[190px]">
          {display ? (
            <button
              key={`${display.id}-${rolling ? flash?.id : 'final'}`}
              type="button"
              disabled={rolling}
              onClick={() => onOpenDish(display)}
              aria-label={rolling ? 'Shuffling' : `View recipe for ${display.name}`}
              className={`group relative h-full w-full cursor-pointer disabled:cursor-wait ${
                rolling ? 'animate-slot motion-reduce:animate-none' : 'animate-pop motion-reduce:animate-none'
              }`}
            >
              <img src={display.image} alt={rolling ? '' : display.name} className={`h-full w-full object-cover ${rolling ? 'blur-[1.5px]' : ''}`} />
              {!rolling && (
                <span className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/80 to-transparent pb-5 text-center">
                  <span className="px-3 font-display text-base font-bold text-white">{display.name}</span>
                  <span className="text-[10px] text-[#b7c984] group-hover:underline">View recipe ➜</span>
                </span>
              )}
            </button>
          ) : (
            <i className="fa-solid fa-utensils text-[100px] text-cf-cream/15 max-[900px]:text-[75px]" />
          )}
        </div>
      </div>
    </section>
  )
}

export default SurpriseMe
