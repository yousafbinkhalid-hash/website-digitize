import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../data/navLinks'

// Final navbar: deep slate/teal base (professional) with a greenish-blue
// (emerald -> teal -> sky) accent gradient reserved for the logo mark,
// active/hover state and the CTA button (catchy, not overwhelming).
// Typography: Poppins (bold, geometric) for the logo, Inter (clean,
// professional) for nav links and the button — a common "catchy but
// credible" pairing for modern SaaS/product sites.
// Fully responsive: horizontal links on desktop, animated hamburger +
// slide-down panel on mobile.
export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-navbar-gradient shadow-lg shadow-black/30">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo — white version of the mark, sits directly on the dark
            navbar background with no card needed. */}
        <Link to="/" className="flex items-center transition-transform duration-300 hover:scale-105">
          <img src="/logo.png" alt="digitizepk" className="h-8 w-auto object-contain sm:h-9" />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex md:items-center md:gap-1.5">
          {navLinks.map((link) =>
            link.label === 'Contact' ? (
              <NavLink
                key={link.path}
                to={link.path}
                className="group relative ml-3 inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent-gradient px-6 py-3 text-xs font-extrabold uppercase tracking-wide text-white shadow-accent-glow transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-teal-400/50"
              >
                {/* Animated shine sweep on hover */}
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 transition-transform duration-700 ease-out group-hover:translate-x-[420%]" />
                <span className="relative">Start a Project</span>
                <span className="relative transition-transform duration-200 group-hover:translate-x-1">→</span>
              </NavLink>
            ) : (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `group relative rounded-full px-4 py-2 text-sm font-medium tracking-wide text-slate-200 transition-all duration-200 hover:bg-white/10 hover:text-white ${
                    isActive ? 'bg-white/10 font-semibold text-white' : ''
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`pointer-events-none absolute inset-x-4 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-accent-gradient transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                        isActive ? 'scale-x-100' : ''
                      }`}
                    />
                  </>
                )}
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
            className={`absolute h-0.5 w-6 rounded-full bg-white transition duration-300 ${
              open ? 'rotate-45' : '-translate-y-2'
            }`}
          />
          <span className={`absolute h-0.5 w-6 rounded-full bg-white transition duration-300 ${open ? 'opacity-0' : 'opacity-100'}`} />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-white transition duration-300 ${
              open ? '-rotate-45' : 'translate-y-2'
            }`}
          />
        </button>
      </div>

      {/* Accent underline strip for a polished, finished look */}
      <div className="h-[3px] w-full bg-accent-gradient opacity-80" />

      {/* Mobile panel */}
      <div
        className={`overflow-hidden bg-ink-900/95 backdrop-blur transition-[max-height] duration-300 ease-in-out md:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-4 pb-4 pt-3">
          {navLinks.map((link) =>
            link.label === 'Contact' ? (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className="group relative mt-2 flex items-center justify-center gap-2 overflow-hidden rounded-full bg-accent-gradient px-4 py-3.5 text-center text-xs font-extrabold uppercase tracking-wide text-white shadow-accent-glow active:scale-95"
              >
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 transition-transform duration-700 ease-out group-active:translate-x-[420%]" />
                <span className="relative">Start a Project</span>
                <span className="relative">→</span>
              </NavLink>
            ) : (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-sm font-medium tracking-wide text-slate-200 transition hover:bg-white/10 hover:text-white ${
                    isActive ? 'bg-white/10 font-semibold text-white' : ''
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
