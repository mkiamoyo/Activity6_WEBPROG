// Reusable heading block: small orange label, serif title, optional subtitle and right-hand action.
function SectionHeading({ label, title, subtitle, actionHref, actionText }) {
  return (
    <div className="mb-9 flex items-end justify-between gap-5 max-[500px]:mb-6 max-[500px]:flex-col max-[500px]:items-start max-[500px]:gap-3">
      <div>
        <span className="text-[10px] font-bold tracking-[2.5px] text-cf-orange">{label}</span>
        <h2 className="mt-2 font-display text-[35px] text-cf-brown max-[500px]:text-[29px]">{title}</h2>
        {subtitle && <p className="mt-2 text-xs text-cf-muted">{subtitle}</p>}
      </div>
      {actionHref && (
        <a href={actionHref} className="whitespace-nowrap text-xs font-semibold text-cf-orange transition-colors hover:text-cf-olive">
          {actionText} <i className="fa-solid fa-arrow-right ml-1.5" />
        </a>
      )}
    </div>
  )
}

export default SectionHeading
