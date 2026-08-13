import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../data/navLinks'
import styles from './NavbarCSSModules.module.css'

// Variant 2: CSS Modules
// Plain, hand-written CSS scoped to this component via *.module.css.
export default function NavbarCSSModules() {
  const [open, setOpen] = useState(false)

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoBadge}>✦</span>
          YourBrand
        </Link>

        <div className={styles.desktopLinks}>
          {navLinks.map((link) =>
            link.label === 'Contact' ? (
              <NavLink key={link.path} to={link.path} className={styles.cta}>
                {link.label}
              </NavLink>
            ) : (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`}
              >
                {link.label}
              </NavLink>
            ),
          )}
        </div>

        <button
          type="button"
          className={`${styles.burger} ${styles.burgerBtn}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <span className={`${styles.burgerLine} ${open ? styles.burgerOpen : ''}`} />
          <span className={`${styles.burgerLine} ${open ? styles.burgerOpen : ''}`} />
          <span className={`${styles.burgerLine} ${open ? styles.burgerOpen : ''}`} />
        </button>
      </div>

      <div className={`${styles.mobilePanel} ${open ? styles.mobilePanelOpen : ''}`}>
        <div className={styles.mobileLinks}>
          {navLinks.map((link) =>
            link.label === 'Contact' ? (
              <NavLink key={link.path} to={link.path} onClick={() => setOpen(false)} className={styles.mobileCta}>
                {link.label}
              </NavLink>
            ) : (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.linkActive : ''}`}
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
