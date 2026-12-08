import Logo from '../components/Logo'
import { Link } from '../components/Router'

function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-5 text-center">
      <Logo />
      <h1 className="font-display text-5xl font-extrabold">404</h1>
      <p className="text-sm text-cf-muted">We couldn&apos;t find that page.</p>
      <Link to="/home" className="rounded-full bg-cf-orange px-6 py-2.5 text-xs font-semibold text-white hover:bg-cf-orange-dark">
        Back to Home
      </Link>
    </div>
  )
}

export default NotFoundPage
