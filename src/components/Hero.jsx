import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiChevronLeft,
  FiChevronRight,
  FiCode,
  FiZap,
  FiTrendingUp,
  FiCloud,
  FiLayers,
  FiCpu,
  FiServer,
  FiDatabase,
  FiTerminal,
  FiGitBranch,
  FiBox,
  FiUsers,
  FiHeart,
  FiTarget,
  FiAward,
  FiThumbsUp,
  FiStar,
} from 'react-icons/fi'

const SLIDE_DURATION = 7000

// Navbar row (4.5rem) + its 3px accent strip, so the hero fills exactly
// the remaining viewport on load instead of overshooting by that amount.
// Exported (string for CSS, number for scroll math) so the Home page can
// use the same offset when snapping the scroll position.
export const NAVBAR_OFFSET = '75px'
export const NAVBAR_OFFSET_PX = 75

const slides = [
  {
    kicker: 'Digital Product Studio',
    title: 'We Build Digital Experiences That Matter',
    description:
      'From concept to launch, we design and engineer products that help ambitious teams move faster and stand out.',
    primaryCta: { label: 'Start a Project', to: '/contact' },
    secondaryCta: { label: 'View Our Work', to: '/projects' },
  },
  {
    kicker: 'Custom Software',
    title: 'Custom Software, Built to Scale',
    description:
      'We partner with startups and enterprises alike to build reliable, scalable software tailored to real business needs.',
    primaryCta: { label: 'Start a Project', to: '/contact' },
    secondaryCta: { label: 'Explore Services', to: '/services' },
  },
  {
    kicker: 'Partnership & Delivery',
    title: 'Your Vision, Engineered to Perfection',
    description:
      'A dedicated team that treats your product like its own — transparent, collaborative, and committed to results.',
    primaryCta: { label: 'Start a Project', to: '/contact' },
    secondaryCta: { label: 'Meet Our Team', to: '/partners' },
  },
]

// Fixed screen positions/depths for the 6 floating icons. Which icon
// glyph sits in each slot changes per slide (see slideIconSets below) so
// every slide feels visually distinct without the layout jumping around.
const iconPositions = [
  { depth: 26, duration: 5.5, className: 'left-[8%] top-[18%] text-3xl' },
  { depth: -22, duration: 6.2, className: 'right-[10%] top-[14%] text-2xl' },
  { depth: 32, duration: 7, className: 'left-[14%] bottom-[20%] text-3xl' },
  { depth: -30, duration: 5.8, className: 'right-[16%] bottom-[26%] text-4xl' },
  { depth: 18, duration: 6.6, className: 'left-[45%] top-[8%] text-xl' },
  { depth: -20, duration: 6.9, className: 'right-[38%] bottom-[10%] text-2xl' },
]

// A different icon "cast" per slide — general build/product icons for the
// studio intro, engineering icons for the software slide, and people-first
// icons for the partnership slide.
const slideIconSets = [
  [FiCode, FiZap, FiTrendingUp, FiCloud, FiLayers, FiCpu],
  [FiServer, FiDatabase, FiTerminal, FiGitBranch, FiCpu, FiBox],
  [FiUsers, FiHeart, FiTarget, FiAward, FiThumbsUp, FiStar],
]

// Each slide gets its own subtle 3-color blob theme so the atmosphere
// shifts slightly slide to slide, instead of looking identical throughout.
const slideThemes = [
  ['#10b981', '#0ea5e9', '#14b8a6'], // studio intro: emerald / sky / teal
  ['#0ea5e9', '#06b6d4', '#14b8a6'], // software: cooler sky / cyan / teal
  ['#10b981', '#14b8a6', '#8b5cf6'], // partnership: emerald / teal + a touch of violet
]

function hexToRgba(hex, alpha) {
  const value = hex.replace('#', '')
  const r = parseInt(value.substring(0, 2), 16)
  const g = parseInt(value.substring(2, 4), 16)
  const b = parseInt(value.substring(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const heroRef = useRef(null)
  const iconRefs = useRef([])

  // Auto-advance every 7s — keeps sliding continuously, including while
  // the mouse is hovering the hero (only the icon parallax reacts to
  // hover, not the slide timer). Re-runs (and resets the timer) whenever
  // `current` changes, so a manual click doesn't get cut short by an
  // advance that was already half-elapsed.
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length)
    }, SLIDE_DURATION)
    return () => clearInterval(timer)
  }, [current])

  const goTo = (index) => setCurrent((index + slides.length) % slides.length)
  const next = () => goTo(current + 1)
  const prev = () => goTo(current - 1)

  function handleMouseMove(e) {
    const rect = heroRef.current.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width
    const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height
    iconRefs.current.forEach((el, i) => {
      if (!el) return
      const depth = iconPositions[i].depth
      el.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`
    })
  }

  function handleMouseLeave() {
    iconRefs.current.forEach((el) => {
      if (el) el.style.transform = 'translate(0px, 0px)'
    })
  }

  const theme = slideThemes[current]
  const icons = slideIconSets[current]

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative isolate flex items-center overflow-hidden bg-navbar-gradient"
      style={{ minHeight: `calc(100vh - ${NAVBAR_OFFSET})` }}
    >
      {/* Ambient color blobs — tinted per slide, crossfading smoothly */}
      <div
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full blur-[100px] transition-colors duration-700 ease-out"
        style={{ backgroundColor: hexToRgba(theme[0], 0.3) }}
      />
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full blur-[110px] transition-colors duration-700 ease-out"
        style={{ backgroundColor: hexToRgba(theme[1], 0.25) }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full blur-[100px] transition-colors duration-700 ease-out"
        style={{ backgroundColor: hexToRgba(theme[2], 0.25) }}
      />

      {/* Floating decorative icons with mouse parallax — the icon set
          changes per slide and fades in when the slide changes. */}
      <div key={current} className="pointer-events-none absolute inset-0 animate-fade-in">
        {iconPositions.map((pos, i) => {
          const Icon = icons[i]
          return (
            <div
              key={i}
              ref={(el) => (iconRefs.current[i] = el)}
              className={`pointer-events-none absolute hidden text-white/25 transition-transform duration-200 ease-out sm:block ${pos.className}`}
            >
              <div className="animate-float" style={{ animationDuration: `${pos.duration}s` }}>
                <Icon />
              </div>
            </div>
          )
        })}
      </div>

      {/* Slides */}
      {/* Side padding is wide enough to clear the prev/next arrow buttons
          on narrow viewports, where the slide text would otherwise run
          underneath them (arrows sit ~52-64px from the edge on mobile). */}
      <div className="relative mx-auto w-full max-w-3xl px-14 py-20 text-center sm:px-20 lg:px-8">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`transition-all duration-700 ease-out ${
              i === current
                ? 'relative opacity-100'
                : 'pointer-events-none absolute inset-0 opacity-0'
            }`}
            aria-hidden={i !== current}
          >
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white/80 backdrop-blur">
              {slide.kicker}
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {slide.title}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {slide.description}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to={slide.primaryCta.to}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent-gradient px-7 py-3.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-accent-glow transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-teal-400/50"
              >
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 transition-transform duration-700 ease-out group-hover:translate-x-[420%]" />
                <span className="relative">{slide.primaryCta.label}</span>
                <span className="relative transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to={slide.secondaryCta.to}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition-all duration-200 hover:border-white/60 hover:bg-white/10"
              >
                {slide.secondaryCta.label}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Prev / next arrows */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:scale-110 hover:bg-white/20 sm:left-6"
      >
        <FiChevronLeft size={20} />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:scale-110 hover:bg-white/20 sm:right-6"
      >
        <FiChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === current ? 'w-7 bg-accent-gradient' : 'w-2.5 bg-white/35 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
