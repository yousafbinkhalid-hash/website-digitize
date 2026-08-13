import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../data/navLinks'

// Variant 1: Tailwind CSS
// Utility classes do all the styling work directly in the markup.
export default function NavbarTailwind() {
  const [open, setOpen] = useState(false)

  const linkBase =
    'rounded-full px-4 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/15 hover:text-white'
  const linkActive = 'bg-white/20 text-white'

  return (
    <nav className="sticky top-0 z-50 bg-brand-gradient shadow-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/20 text-lg">✦</span>
          YourBrand
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex md:items-center md:gap-1">
          {navLinks.map((link) =>
            link.label === 'Contact' ? (
              <NavLink
                key={link.path}
                to={link.path}
                className="ml-2 rounded-full bg-white px-5 py-2 text-sm font-bold text-brand-violet shadow transition hover:bg-brand-amber hover:text-white"
              >
                {link.label}
              </NavLink>
            ) : (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`}
              >
                {link.label}
              </NavLink>
            ),
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="relative flex h-10 w-10 items-center justify-center rounded-lg text-white md:hidden"
        >
          <span
            className={`absolute h-0.5 w-6 bg-white transition duration-300 ${open ? 'rotate-45' : '-translate-y-2'}`}
          />
          <span className={`absolute h-0.5 w-6 bg-white transition duration-300 ${open ? 'opacity-0' : 'opacity-100'}`} />
          <span
            className={`absolute h-0.5 w-6 bg-white transition duration-300 ${open ? '-rotate-45' : 'translate-y-2'}`}
          />
        </button>
      </div>

      {/* Mobile panel */}
      <div
        className={`overflow-hidden transition-[max-height] duration-300 ease-in-out md:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-4 pb-4 pt-1">
          {navLinks.map((link) =>
            link.label === 'Contact' ? (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-white px-4 py-2 text-center text-sm font-bold text-brand-violet"
              >
                {link.label}
              </NavLink>
            ) : (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/15 ${
                    isActive ? 'bg-white/20 text-white' : ''
                  }`
                }
              >
                {link.label}
              </NavLink>
            ),
          )}
        </div>
      </div>
    </nav>
  )
}
