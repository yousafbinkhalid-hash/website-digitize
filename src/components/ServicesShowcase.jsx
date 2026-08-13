import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiCode,
  FiPenTool,
  FiBox,
  FiCloud,
  FiCompass,
  FiHeadphones,
  FiArrowRight,
} from 'react-icons/fi'

// How often the spotlight auto-advances to the next service while the
// showcase isn't being hovered/focused.
const ROTATE_INTERVAL = 4000
const RING_CIRCUMFERENCE = 106.8 // 2 * PI * r(17), matches the SVG ring below

const services = [
  {
    Icon: FiCode,
    title: 'Web & App Development',
    description:
      'We design and build fast, accessible products on modern frameworks — engineered to scale with you from day one.',
    highlights: ['React & Next.js', 'Performance-first', 'SEO-ready'],
  },
  {
    Icon: FiPenTool,
    title: 'UI/UX Design',
    description:
      'Every screen is designed around real user behavior — intuitive flows, on-brand visuals, and interfaces people enjoy using.',
    highlights: ['User research', 'Design systems', 'Prototyping'],
  },
  {
    Icon: FiBox,
    title: 'Custom Software',
    description:
      "Off-the-shelf tools don't always fit. We engineer tailored solutions built around how your business actually works.",
    highlights: ['Tailored builds', 'Scalable architecture', 'Clean handoff'],
  },
  {
    Icon: FiCloud,
    title: 'Cloud & DevOps',
    description:
      'Reliable infrastructure and automated pipelines mean your product ships faster and stays up when it matters.',
    highlights: ['CI/CD pipelines', 'Cloud architecture', '24/7 monitoring'],
  },
  {
    Icon: FiCompass,
    title: 'Digital Strategy',
    description:
      'We turn ambiguous ideas into a concrete roadmap — so every sprint moves you closer to a product people want.',
    highlights: ['Product roadmaps', 'Tech consulting', 'Market fit'],
  },
  {
    Icon: FiHeadphones,
    title: 'Ongoing Support',
    description:
      'Launch day is day one. We stay on as a partner — maintaining, monitoring, and improving your product long after.',
    highlights: ['Proactive maintenance', 'Fast response', 'Continuous iteration'],
  },
]

export default function ServicesShowcase({ id }) {
  const [active, setActive] = useState(0)
  const hoverRef = useRef(false)

  useEffect(() => {
    const timer = setInterval(() => {
      if (!hoverRef.current) {
        setActive((prev) => (prev + 1) % services.length)
      }
    }, ROTATE_INTERVAL)
    return () => clearInterval(timer)
  }, [])

  const current = services[active]

  return (
    <section id={id} className="relative overflow-hidden bg-ink-900 px-4 py-20 sm:px-6 lg:px-8">
      {/* Ambient color blobs, matching the hero's atmosphere */}
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-accent-emerald/20 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-accent-sky/20 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white/80 backdrop-blur">
            What We Do
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Solutions Built Around Your Goals
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            From first sketch to production support, we cover every stage of building a digital
            product — so you get one accountable team instead of a patchwork of vendors.
          </p>
        </div>

        <div
          className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,320px)_1fr] lg:items-center lg:gap-10"
          onMouseEnter={() => {
            hoverRef.current = true
          }}
          onMouseLeave={() => {
            hoverRef.current = false
          }}
        >
          {/* Tab list with per-tab progress ring */}
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {services.map((service, i) => {
              const isActive = i === active
              return (
                <button
                  key={service.title}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-label={service.title}
                  aria-current={isActive}
                  className={`group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-xl px-4 py-3 text-left transition-colors duration-300 lg:shrink ${
                    isActive ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-y-0 left-0 hidden w-1 bg-accent-gradient lg:block" />
                  )}
                  <span className="relative grid h-10 w-10 shrink-0 place-items-center">
                    <svg className="absolute inset-0 -rotate-90" viewBox="0 0 40 40">
                      <circle cx="20" cy="20" r="17" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="3" />
                      {isActive && (
                        <circle
                          key={active}
                          cx="20"
                          cy="20"
                          r="17"
                          fill="none"
                          stroke="url(#svc-ring-gradient)"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray={RING_CIRCUMFERENCE}
                          strokeDashoffset={RING_CIRCUMFERENCE}
                          className="animate-ring-fill"
                        />
                      )}
                    </svg>
                    <service.Icon className={`relative text-base ${isActive ? 'text-white' : 'text-white/50'}`} />
                  </span>
                  <span className={`whitespace-nowrap text-sm font-semibold ${isActive ? 'text-white' : 'text-white/60'}`}>
                    {service.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Animated detail panel */}
          <div
            key={active}
            className="animate-fade-in-up rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur sm:p-10"
          >
            <div className="grid h-14 w-14 animate-pop-in place-items-center rounded-2xl bg-accent-gradient text-2xl text-white shadow-accent-glow">
              <current.Icon />
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold text-white">{current.title}</h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">{current.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {current.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80"
                >
                  {highlight}
                </span>
              ))}
            </div>
            <Link
              to="/services"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-accent-teal transition-colors hover:text-white"
            >
              Explore This Service
              <FiArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Shared gradient definition for every tab's progress ring */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="svc-ring-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="50%" stopColor="#14b8a6" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
        </defs>
      </svg>
    </section>
  )
}
