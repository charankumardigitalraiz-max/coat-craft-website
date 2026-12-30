import { useEffect, useRef, useState } from 'react'
import { TESTIMONIALS } from '../data/content'
import { ScrollReveal } from './ScrollReveal'

function StarRow() {
  return (
    <div className="inline-flex items-center gap-1 text-[#f59e0b]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="w-4.5 h-4.5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 0 0-.364 1.118l1.286 3.957c.3.922-.755 1.688-1.539 1.118l-3.367-2.446a1 1 0 0 0-1.176 0l-3.367 2.446c-.784.57-1.838-.196-1.539-1.118l1.286-3.957a1 1 0 0 0-.364-1.118L2.063 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.958Z" />
        </svg>
      ))}
    </div>
  )
}

export function ReviewsSection() {
  const [active, setActive] = useState(0)
  const [offset, setOffset] = useState(0)
  const sectionRef = useRef(null)
  const current = TESTIMONIALS[active] ?? TESTIMONIALS[0]

  useEffect(() => {
    let rafId = 0

    const updateParallax = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const viewportCenter = window.innerHeight / 2
      const sectionCenter = rect.top + rect.height / 2
      // Normalized distance from viewport center (-1 to +1)
      const normalized = Math.max(-1, Math.min(1, (sectionCenter - viewportCenter) / window.innerHeight))
      setOffset(normalized)
    }

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateParallax)
    }

    updateParallax()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const focusScale = 1 - Math.abs(offset) * 0.06
  const quoteLift = offset * 38
  const markDrift = offset * -70
  const glowDrift = offset * 55

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative overflow-hidden bg-bg py-16 sm:py-20 theme-surface"
    >
      {/* Scroll-linked ambient color glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full opacity-14 blur-3xl transition-transform duration-150 ease-out"
        style={{
          backgroundColor: 'var(--accent)',
          transform: `translate3d(-50%, calc(-50% + ${glowDrift}px), 0) scale(${1.05 - Math.abs(offset) * 0.2})`,
        }}
      />

      {/* Scroll-linked oversized decorative Cookie quote mark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 text-[150px] sm:text-[190px] leading-none text-accent/10 select-none transition-transform duration-150 ease-out"
        style={{
          fontFamily: 'var(--font-display)',
          transform: `translate3d(-50%, ${markDrift}px, 0)`,
        }}
      >
        “
      </span>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <ScrollReveal variant="scale" delay={0} className="space-y-2">
          <p
            className="text-3xl sm:text-4xl text-accent leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Client words
          </p>
          <div className="pt-0.5 flex flex-col items-center gap-1.5">
            <StarRow />
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
              5.0 Rated Painting Service
            </span>
          </div>
        </ScrollReveal>

        {/* Scroll-linked scale & vertical glide on the live quote */}
        <div
          style={{
            transform: `translate3d(0, ${quoteLift}px, 0) scale(${focusScale})`,
            opacity: 1 - Math.abs(offset) * 0.28,
            transition: 'transform 160ms ease-out, opacity 160ms ease-out',
          }}
        >
          <blockquote
            key={current.name}
            className="hero-enter text-lg sm:text-xl lg:text-[24px] font-medium leading-[1.45] tracking-[-0.01em] text-ink min-h-[84px] flex items-center justify-center"
          >
            “{current.quote}”
          </blockquote>
        </div>

        {/* Minimal hairline tab selector with pronounced staggered scroll reveals */}
        <div
          className="grid grid-cols-3 gap-4 sm:gap-8 pt-4 max-w-xl mx-auto"
          role="tablist"
          aria-label="Client testimonials"
        >
          {TESTIMONIALS.map((item, idx) => {
            const isSelected = idx === active
            return (
              <ScrollReveal key={item.name} variant="up" delay={140 + idx * 100}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(idx)}
                  className={`w-full text-left sm:text-center pt-3 border-t-2 transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-accent opacity-100 -translate-y-0.5'
                      : 'border-border opacity-50 hover:opacity-90'
                  }`}
                >
                  <p className="text-xs sm:text-sm font-bold text-ink truncate">{item.name}</p>
                  <p className="text-[11px] text-ink-muted truncate mt-0.5">{item.role}</p>
                </button>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
