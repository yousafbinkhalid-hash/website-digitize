import { Link } from 'react-router-dom'
import { FiCode, FiPenTool, FiBox, FiCloud, FiCompass, FiHeadphones } from 'react-icons/fi'

const services = [
  {
    Icon: FiCode,
    title: 'Web & App Development',
    description:
      'Custom websites and applications built with modern frameworks — fast, accessible, and built to scale.',
  },
  {
    Icon: FiPenTool,
    title: 'UI/UX Design',
    description:
      'Intuitive, on-brand interfaces designed around real user behavior, not just aesthetics.',
  },
  {
    Icon: FiBox,
    title: 'Custom Software',
    description:
      'Tailored solutions engineered from the ground up to solve your specific business problems.',
  },
  {
    Icon: FiCloud,
    title: 'Cloud & DevOps',
    description:
      'Reliable infrastructure, CI/CD pipelines, and cloud architecture that scales as you grow.',
  },
  {
    Icon: FiCompass,
    title: 'Digital Strategy',
    description:
      'Roadmaps and technical consulting that turn your product vision into an actionable plan.',
  },
  {
    Icon: FiHeadphones,
    title: 'Ongoing Support',
    description:
      "Continuous maintenance, monitoring, and iteration after launch — we don't disappear.",
  },
]

export default function WhatWeDo() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-accent-emerald/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent-teal">
            What We Do
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Solutions Built Around Your Goals
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            From first sketch to production support, we cover every stage of building a digital
            product — so you get one accountable team instead of a patchwork of vendors.
          </p>
        </div>

        {/* Service cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ Icon, title, description }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-teal-900/10"
            >
              {/* Top accent line that grows in on hover */}
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent-gradient transition-transform duration-300 ease-out group-hover:scale-x-100" />

              <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent-gradient text-xl text-white shadow-accent-glow transition-transform duration-300 group-hover:scale-110">
                <Icon />
              </div>

              <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{description}</p>
            </div>
          ))}
        </div>

        {/* Link to full Services page */}
        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-7 py-3 text-xs font-bold uppercase tracking-wide text-ink-900 transition-all duration-200 hover:border-transparent hover:bg-accent-gradient hover:text-white hover:shadow-accent-glow"
          >
            View All Services
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
