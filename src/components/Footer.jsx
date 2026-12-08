import Logo from './Logo'
import Newsletter from './Newsletter'
import { Link } from './Router'

function Footer({ links }) {
  return (
    <footer className="bg-white px-5 pb-6 pt-14 text-center max-[500px]:px-4 max-[500px]:pt-11">
      <div className="flex justify-center">
        <Logo size="lg" />
      </div>
      <p className="mb-5 mt-3 text-[11px] text-cf-muted">
        Discover something delicious, one craving at a time.
      </p>

      <Newsletter />

      <div className="mb-8 flex flex-wrap justify-center gap-[30px] max-[500px]:gap-[18px]">
        {links.map((link) => (
          <Link key={link.label} to={link.to} className="text-[11px] text-cf-brown transition-colors hover:text-cf-orange">
            {link.label}
          </Link>
        ))}
      </div>

      <span className="block border-t border-[#eee8dc] pt-5 text-[10px] text-[#999087]">
        © 2026 CraveFinds. All rights reserved.
      </span>
    </footer>
  )
}

export default Footer
