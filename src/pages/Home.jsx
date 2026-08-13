import { useEffect } from 'react'
import Hero, { NAVBAR_OFFSET_PX } from '../components/Hero'
import ServicesShowcase from '../components/ServicesShowcase'

const SERVICES_SECTION_ID = 'services-showcase'

export default function Home() {
  // While the user is still parked at the very top of the page (inside the
  // full-height Hero), a single downward scroll/wheel notch carries the
  // page all the way to the next section instead of just nudging it a
  // little — closer to a native scroll-snap "nearest point" behavior would
  // sometimes snap back to the top on a small scroll, so this is driven
  // explicitly instead. Once the user has scrolled past the hero (by this
  // or a manual scroll), everything below scrolls completely normally.
  useEffect(() => {
    let isSnapping = false

    function handleWheel(e) {
      if (isSnapping) return
      if (window.scrollY > 40) return // already past the hero — scroll normally
      if (e.deltaY <= 0) return // only intercept scrolling down

      const target = document.getElementById(SERVICES_SECTION_ID)
      if (!target) return

      e.preventDefault()
      isSnapping = true
      const top = target.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET_PX
      window.scrollTo({ top, behavior: 'smooth' })
      window.setTimeout(() => {
        isSnapping = false
      }, 900)
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    return () => window.removeEventListener('wheel', handleWheel)
  }, [])

  return (
    <>
      <Hero />
      <ServicesShowcase id={SERVICES_SECTION_ID} />
    </>
  )
}
