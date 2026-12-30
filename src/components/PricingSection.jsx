import { useState } from 'react'
import { PHONE_DISPLAY, PHONE_HREF } from '../data/content'
import { Icon } from './Icons'
import { ScrollReveal } from './ScrollReveal'

const PRICING_DATA = {
  interior: [
    {
      id: 'essential',
      name: 'Essential Repaint',
      tagline: 'Fresh uniform refresh for rental or maintained walls.',
      rate: '₹14',
      unit: '/ sq ft',
      accent: '#0077b6',
      warranty: '3-Yr Warranty',
      featured: false,
      features: [
        'Basic floor & switch masking',
        'Spot putty & light sanding',
        '1 coat interior primer',
        '2 coats matte emulsion',
        'Post-job sweep & cleanup',
      ],
    },
    {
      id: 'premium',
      name: 'Premium Finish',
      tagline: 'Our most booked package for homes & modern apartments.',
      rate: '₹22',
      unit: '/ sq ft',
      accent: '#e31e24',
      warranty: '7-Yr Warranty',
      featured: true,
      features: [
        'Full floor, door & fixture masking',
        'Moisture check & crack filling',
        '2-coat putty leveling & sanding',
        '1 coat primer + 2 low-VOC silk coats',
        'Dedicated site supervisor & zero-mess handover',
      ],
    },
    {
      id: 'luxury',
      name: 'Complete Makeover',
      tagline: 'Designer finish with accent wall or subtle texture work.',
      rate: '₹32',
      unit: '/ sq ft',
      accent: '#662d91',
      warranty: '7-Yr Warranty',
      featured: false,
      features: [
        'Everything in Premium Finish',
        'Ceiling repainting included',
        '1 accent wall / limewash feature',
        'Door & trim touch-up coat',
        'Free daylight shade consultation',
      ],
    },
  ],
  exterior: [
    {
      id: 'ext-standard',
      name: 'Standard Weather Coat',
      tagline: 'Reliable exterior refresh for clean stucco walls.',
      rate: '₹18',
      unit: '/ sq ft',
      accent: '#0077b6',
      warranty: '5-Yr Warranty',
      featured: false,
      features: [
        'Surface brushing & dust wash',
        'Minor hairline crack filling',
        '1 coat exterior wall primer',
        '2 coats weather-resistant acrylic',
        'Clean site handover',
      ],
    },
    {
      id: 'ext-shield',
      name: 'Monsoon Shield Pro',
      tagline: 'Built for harsh summer sun and heavy monsoon rains.',
      rate: '₹28',
      unit: '/ sq ft',
      accent: '#00a651',
      warranty: '7-Yr Warranty',
      featured: true,
      features: [
        'High-pressure water jet wash',
        'Anti-algal & damp-proof sealing',
        'Elastic crack-bridging primer',
        '2 coats elastomeric weather shield',
        'Safety scaffold & supervised crew',
      ],
    },
    {
      id: 'ext-villa',
      name: 'Villa Facade System',
      tagline: 'Complete exterior walls, compound, grilles & gate enamel.',
      rate: '₹38',
      unit: '/ sq ft',
      accent: '#c46800',
      warranty: '7-Yr Warranty',
      featured: false,
      features: [
        'Everything in Monsoon Shield Pro',
        'Metal gate & grille rust primer',
        'Satin enamel coating on railings',
        'Parapet & terrace waterproofing',
        'Priority warranty inspection visit',
      ],
    },
  ],
}

export function PricingSection() {
  const [tab, setTab] = useState('interior')
  const plans = PRICING_DATA[tab] ?? PRICING_DATA.interior

  return (
    <section
      id="pricing"
      className="py-20 theme-surface"
      style={{
        backgroundColor: 'color-mix(in oklab, var(--accent) 8%, var(--surface-subtle))',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header + Interior / Exterior Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <ScrollReveal variant="left">
            <p
              className="text-3xl text-accent leading-none mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Transparent per sq ft rates
            </p>
            <h2 className="ashion-section-title text-2xl sm:text-3xl text-ink">
              Service Pricing
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="right">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-full bg-surface border border-border shadow-xs"
              role="tablist"
              aria-label="Choose painting category"
            >
              {[
                { id: 'interior', label: 'Interior Packages' },
                { id: 'exterior', label: 'Exterior Packages' },
              ].map((item) => {
                const active = tab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(item.id)}
                    className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.06em] transition cursor-pointer ${
                      active
                        ? 'bg-accent text-accent-contrast shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* 3 Crisp Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, idx) => (
            <ScrollReveal
              key={`${tab}-${plan.id}`}
              variant={plan.featured ? 'scale' : 'up'}
              delay={idx * 75}
              className="h-full"
            >
              <article
                className={`relative h-full rounded-3xl bg-surface p-7 sm:p-8 flex flex-col justify-between gap-8 card-lift theme-surface ${
                  plan.featured
                    ? 'border-2 shadow-xl'
                    : 'border border-border shadow-sm'
                }`}
                style={plan.featured ? { borderColor: plan.accent } : undefined}
              >
                {plan.featured && (
                  <span
                    className="absolute -top-3.5 left-7 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-sm"
                    style={{ backgroundColor: plan.accent }}
                  >
                    Most Popular
                  </span>
                )}

                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-ink tracking-tight">
                        {plan.name}
                      </h3>
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0"
                        style={{
                          backgroundColor: `color-mix(in oklab, ${plan.accent} 12%, transparent)`,
                          color: plan.accent,
                        }}
                      >
                        {plan.warranty}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Per sq ft Rate */}
                  <div className="pb-6 border-b border-border flex items-baseline gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle mr-1">
                      From
                    </span>
                    <span
                      className="text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums leading-none"
                      style={{ color: plan.accent }}
                    >
                      {plan.rate}
                    </span>
                    <span className="text-sm font-semibold text-ink-muted">
                      {plan.unit}
                    </span>
                  </div>

                  {/* Deliverables Checklist */}
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center text-white shrink-0 mt-0.5"
                          style={{ backgroundColor: plan.accent }}
                        >
                          <Icon name="check" className="w-3 h-3" />
                        </span>
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct Call CTA */}
                <a
                  href={PHONE_HREF}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full text-xs font-bold uppercase tracking-[0.08em] transition tabular-nums ${
                    plan.featured
                      ? 'text-white shadow-md hover:opacity-92'
                      : 'border border-border bg-surface-subtle text-ink hover:border-accent hover:text-accent'
                  }`}
                  style={plan.featured ? { backgroundColor: plan.accent } : undefined}
                >
                  <Icon name="phone" className="w-3.5 h-3.5" />
                  <span>Book Visit · {PHONE_DISPLAY}</span>
                </a>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Helpful Footnote */}
        <p className="text-center text-xs text-ink-muted">
          Final work plan is confirmed after our free on-site wall &amp; moisture inspection.
          No hidden prep fees.
        </p>
      </div>
    </section>
  )
}
