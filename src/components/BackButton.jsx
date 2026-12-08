import { goBack, Link } from './Router'

// Round back arrow shown at the bottom of the account pages.
function BackButton({ to }) {
  const cls =
    'flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-cf-cream text-cf-brown transition-colors hover:bg-cf-olive hover:text-white'
  return to ? (
    <Link to={to} className={cls} aria-label="Back">
      <i className="fa-solid fa-arrow-left" />
    </Link>
  ) : (
    <button type="button" onClick={goBack} className={cls} aria-label="Back">
      <i className="fa-solid fa-arrow-left" />
    </button>
  )
}

export default BackButton
