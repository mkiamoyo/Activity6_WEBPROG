import Logo from './Logo'
import { Link } from './Router'

// Shared frame for Log in / Sign up / Forgot password: white header + photo background + centred card.
function AuthLayout({ image, overlay = 0.48, children }) {
  return (
    <div className="min-h-screen bg-[#1e1e1e] p-1.5">
      <div className="flex min-h-[calc(100vh-12px)] flex-col overflow-hidden border border-[#333] bg-cf-cream">
        <header className="flex h-[78px] items-center bg-white px-5 max-[500px]:px-3">
          <Link to="/" className="flex items-center gap-2">
            <Logo />
            <span className="ml-2 text-sm text-cf-brown">Home</span>
          </Link>
        </header>
        <main className="relative flex flex-1 items-center justify-center px-4 py-10">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(20,18,16,${overlay}),rgba(20,18,16,${overlay})),url('${image}')`,
            }}
          />
          <div className="relative z-10 w-full max-w-[430px]">{children}</div>
        </main>
      </div>
    </div>
  )
}

export default AuthLayout
