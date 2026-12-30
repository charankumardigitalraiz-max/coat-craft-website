import { useState } from 'react'
import { PHONE_DISPLAY, PHONE_HREF, SERVICES } from '../data/content'
import { Icon } from './Icons'
import { ScrollReveal } from './ScrollReveal'

const PANEL_STYLES = [
  {
    color: '#e31e24',
    image: '/images/services/service-interior.jpg',
    short: 'Interior',
    duration: '2–3 Days',
    warranty: '7-Yr Warranty',
    points: ['Dust-free prep', 'Full masking', '2 low-VOC coats'],
  },
  {
    color: '#0077b6',
    image: '/images/services/service-exterior.jpg',
    short: 'Exterior',
    duration: '4–5 Days',
    warranty: '7-Yr Weather',
    points: ['Pressure wash', 'Damp sealing', 'UV shield'],
  },
  {
    color: '#008541',
    image: '/images/services/service-millwork.jpg',
    short: 'Millwork',
    duration: '1–2 Days',
    warranty: '5-Yr Finish',
    points: ['Wood sanding', 'Hardware cover', 'HVLP spray'],
  },
  {
    color: '#c46800',
    image: '/images/services/service-texture.jpg',
    short: 'Texture',
    duration: '3–4 Days',
    warranty: '5-Yr Finish',
    points: ['Skim-coat base', 'Sample check', 'Hand troweled'],
  },
  {
    color: '#662d91',
    image: '/images/services/service-consultation.jpg',
    short: 'Consultation',
    duration: '1 Visit',
    warranty: 'On-Site Free',
    points: ['Daylight check', 'Shade pairing', 'Written plan'],
  },
  {
    color: '#b5006b',
    image: '/images/services/service-commercial.jpg',
    short: 'Commercial',
    duration: '3–5 Days',
    warranty: '7-Yr Warranty',
    points: ['Night crews', 'Rapid-dry low odor', 'Zero downtime'],
  },
]

export function ServicesSection({ onRequestQuote }) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="services" className="bg-bg py-20 theme-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p
              className="text-3xl text-accent leading-none mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="hidden lg:inline">Hover or tap to expand</span>
              <span className="lg:hidden">What we do</span>
            </p>
            <h2 className="ashion-section-title text-2xl sm:text-3xl text-ink">
              Our Painting Services
            </h2>
          </div>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-accent hover:text-accent-hover transition tabular-nums"
          >
            <Icon name="phone" className="w-4 h-4" />
            <span>Direct: {PHONE_DISPLAY}</span>
          </a>
        </div>

        {/* Desktop: Unique Horizontal Expanding Accordion Strips */}
        <ScrollReveal variant="up" className="hidden lg:block">
          <div className="flex gap-3 h-[470px] w-full">
            {SERVICES.map((service, idx) => {
              const panel = PANEL_STYLES[idx % PANEL_STYLES.length]
              const isActive = idx === activeIndex

              return (
                <article
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    flex: isActive ? 4.4 : 0.72,
                    backgroundColor: panel.color,
                    transition: 'flex 650ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className="relative rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl"
                >
                  {/* Full-bleed background photo */}
                  <img
                    src={panel.image}
                    alt={service.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                      isActive ? 'scale-100 opacity-100' : 'scale-110 opacity-45'
                    }`}
                  />

                  {/* Dynamic color overlay */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{
                      background: isActive
                        ? `linear-gradient(180deg, rgba(12,24,42,0.12) 0%, rgba(12,24,42,0.34) 40%, color-mix(in oklab, ${panel.color} 72%, rgba(12,24,42,0.88)) 100%)`
                        : `linear-gradient(180deg, color-mix(in oklab, ${panel.color} 72%, transparent) 0%, color-mix(in oklab, ${panel.color} 88%, rgba(12,24,42,0.45)) 100%)`,
                    }}
                    aria-hidden="true"
                  />

                  {/* Collapsed vertical label */}
                  <div
                    className={`absolute inset-0 flex flex-col items-center justify-between py-6 px-2 text-white transition-opacity duration-300 ${
                      isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'
                    }`}
                  >
                    <span className="text-sm font-extrabold tracking-widest opacity-90">
                      0{idx + 1}
                    </span>
                    <span
                      className="text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {panel.short}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                      <Icon name={service.icon} className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Expanded rich service view */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-between p-8 text-white transition-all duration-500 ${
                      isActive
                        ? 'opacity-100 translate-y-0 delay-150'
                        : 'opacity-0 translate-y-4 pointer-events-none'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/18 backdrop-blur-xs border border-white/25 text-[11px] font-bold uppercase tracking-[0.1em]">
                        <span>0{idx + 1}</span>
                        <span>·</span>
                        <span>{panel.duration}</span>
                        <span>·</span>
                        <span>{panel.warranty}</span>
                      </span>
                      <span className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center">
                        <Icon name={service.icon} className="w-5 h-5" />
                      </span>
                    </div>

                    <div className="space-y-4 max-w-lg">
                      <h3 className="text-3xl xl:text-4xl font-bold tracking-tight leading-tight">
                        {service.title}
                      </h3>
                      <p className="text-sm text-white/90 leading-relaxed">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {panel.points.map((point) => (
                          <span
                            key={point}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/18 backdrop-blur-xs text-xs font-medium"
                          >
                            <Icon name="check" className="w-3 h-3" />
                            {point}
                          </span>
                        ))}
                      </div>

                      <div className="pt-3 flex items-center gap-4">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            onRequestQuote?.(service.title)
                          }}
                          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#111111] text-xs font-bold uppercase tracking-[0.08em] shadow-md hover:scale-[1.03] active:scale-95 transition cursor-pointer"
                        >
                          <span>Book This Service</span>
                          <Icon name="arrow-right" className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </ScrollReveal>

        {/* Mobile / Tablet: Smooth Horizontal Swipe Carousel */}
        <div className="lg:hidden">
          <div className="flex items-center justify-end gap-1.5 mb-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-subtle">
            <span>Swipe to explore</span>
            <Icon name="arrow-right" className="w-3.5 h-3.5 text-accent" />
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 sm:-mx-6 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SERVICES.map((service, idx) => {
              const panel = PANEL_STYLES[idx % PANEL_STYLES.length]
              return (
                <article
                  key={service.id}
                  className="w-[82vw] max-w-[330px] sm:w-[320px] shrink-0 snap-center flex flex-col rounded-3xl overflow-hidden bg-surface shadow-[0_12px_32px_-16px_rgba(15,23,42,0.16)] border border-border/60 theme-surface"
                >
                  {/* Photo Header with Color Gradient */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={panel.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(180deg, rgba(12,24,42,0.12) 0%, color-mix(in oklab, ${panel.color} 68%, rgba(12,24,42,0.78)) 100%)`,
                      }}
                      aria-hidden="true"
                    />
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 text-white">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs border border-white/25 text-[10px] font-bold uppercase tracking-[0.08em]">
                        <span>0{idx + 1}</span>
                        <span>·</span>
                        <span>{panel.duration}</span>
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center">
                        <Icon name={service.icon} className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-white/85">
                        {panel.warranty}
                      </p>
                      <h3 className="text-xl font-bold leading-tight tracking-tight">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 flex flex-col justify-between p-4 gap-4">
                    <div className="space-y-3">
                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {panel.points.map((point) => (
                          <span
                            key={point}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold"
                            style={{
                              color: panel.color,
                              backgroundColor: `color-mix(in oklab, ${panel.color} 10%, transparent)`,
                            }}
                          >
                            <Icon name="check" className="w-3 h-3" />
                            {point}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRequestQuote?.(service.title)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-white text-xs font-bold uppercase tracking-[0.08em] shadow-xs active:scale-[0.98] transition cursor-pointer"
                      style={{ backgroundColor: panel.color }}
                    >
                      <span>Book This Service</span>
                      <Icon name="arrow-right" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
