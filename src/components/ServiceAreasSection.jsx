import { useState } from 'react'
import { SERVICE_AREAS } from '../data/content'
import { Icon } from './Icons'
import { ScrollReveal } from './ScrollReveal'

const CITIES = [
  {
    name: 'Hyderabad',
    state: 'Telangana',
    color: '#e31e24',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hyderabad,+Telangana',
  },
  {
    name: 'Bengaluru',
    state: 'Karnataka',
    color: '#0077b6',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bengaluru,+Karnataka',
  },
]

const DOT_COLORS = ['#e31e24', '#f7941d', '#00a651', '#00aeef', '#662d91', '#ec008c']

export function ServiceAreasSection() {
  const [activeCity, setActiveCity] = useState(CITIES[0].name)
  const current = CITIES.find((c) => c.name === activeCity) ?? CITIES[0]
  const cityAreas = SERVICE_AREAS.filter((a) => a.city === activeCity)
  const marqueeAreas = [...cityAreas, ...cityAreas]

  return (
    <section
      id="areas"
      className="relative overflow-hidden bg-bg py-16 sm:py-7 theme-surface"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Centered Header + Giant Editorial City Switcher */}
        <ScrollReveal variant="up" className="text-center space-y-6">
          <div className="space-y-1.5">
            <p
              className="text-3xl sm:text-4xl text-accent leading-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Where we paint
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em] text-ink">
              Service Areas
            </h2>
            <p className="text-sm text-ink-muted">
              Available across 40+ localities in Hyderabad &amp; Bengaluru
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center justify-center gap-8 sm:gap-14"
            role="tablist"
            aria-label="Select service city"
          >
            {CITIES.map((city) => {
              const isActive = city.name === activeCity
              const count = SERVICE_AREAS.filter((a) => a.city === city.name).length
              return (
                <button
                  key={city.name}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCity(city.name)}
                  className={`group relative pb-3 transition-all duration-300 cursor-pointer ${isActive ? 'opacity-100' : 'opacity-40 hover:opacity-75'
                    }`}
                >
                  <span className="inline-flex items-baseline gap-2.5">
                    <span className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
                      {city.name}
                    </span>
                    <span
                      className="text-xs font-bold tabular-nums px-2 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: city.color }}
                    >
                      {count}
                    </span>
                  </span>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[3px] rounded-full transition-transform duration-300 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                      }`}
                    style={{ backgroundColor: city.color }}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </div>
        </ScrollReveal>
      </div>

      {/* Smooth Infinite Flowing Marquee of Active City Neighborhoods */}
      {/* <div className="marquee-wrap relative my-10 py-2 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10"
          style={{
            background: 'linear-gradient(90deg, var(--bg) 0%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10"
          style={{
            background: 'linear-gradient(270deg, var(--bg) 0%, transparent 100%)',
          }}
        />
        <div key={activeCity} className="anim-marquee-left">
          {marqueeAreas.map((area, idx) => (
            <span
              key={`${area.name}-${idx}`}
              className="mx-2 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-border bg-surface-subtle text-sm font-semibold text-ink whitespace-nowrap theme-surface"
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: DOT_COLORS[idx % DOT_COLORS.length] }}
                aria-hidden="true"
              />
              <span>{area.name}</span>
            </span>
          ))}
        </div>
      </div> */}

      {/* Clean Open Borderless 4-Column Directory + Inline Action Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4">
        <div
          key={`grid-${activeCity}`}
          className="hero-enter grid grid-cols-2 sm:grid-cols-4 gap-x-8"
        >
          {cityAreas.map((area) => (
            <div
              key={area.name}
              className="group flex items-center justify-between gap-2 py-3.5 border-b border-border/60 text-sm transition-colors duration-200 cursor-default"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-110"
                  style={{
                    color: current.color,
                    backgroundColor: `color-mix(in oklab, ${current.color} 10%, transparent)`,
                  }}
                >
                  <Icon name="map-pin" className="w-3.5 h-3.5" />
                </span>
                <span className="truncate font-semibold text-ink/80 group-hover:text-ink transition-colors duration-200">
                  {area.name}
                </span>
              </div>
              <span
                className="text-xs font-bold opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0"
                style={{ color: current.color }}
                aria-hidden="true"
              >
                →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
