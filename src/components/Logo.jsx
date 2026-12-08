// homeLabel: shows a tiny superscript "Home" after the wordmark (used on every header logo that links home).
function Logo({ size = 'md', homeLabel = false }) {
  const text = size === 'lg' ? 'text-[27px] font-extrabold' : 'text-[22px] font-bold'
  return (
    <span className="flex items-center">
      <img src="/img/logo.png" alt="CraveFinds logo" className="h-[65px] w-[75px] -mr-2.5 object-contain max-[500px]:h-12 max-[500px]:w-12" />
      <span className={`font-display ${text} text-cf-brown max-[500px]:text-lg`}>
        Crave<span className="text-cf-orange">Finds</span>
        {homeLabel && <sup className="ml-0.5 align-super font-sans text-[8px] font-normal text-cf-muted">Home</sup>}
      </span>
    </span>
  )
}

export default Logo
