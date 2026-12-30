import { useState } from 'react'
import { Icon } from '../components/Icons'
import { QuoteSection } from '../components/QuoteSection'
import { ScrollReveal } from '../components/ScrollReveal'

const WITH_PAINT_PACKAGES = [
  {
    id: 'economy',
    name: 'Economy with Paint',
    badge: 'Budget',
    description: 'Basic matte finish for a clean and affordable refresh.',
    color: '#00a651',
    bg: 'var(--band-mint)',
    swatches: ['#d1fae5', '#6ee7b7', '#00a651'],
    prices: [
      { size: '1 BHK', amount: '₹12k+', paint: '₹5.5k', labour: '₹6.5k' },
      { size: '2 BHK', amount: '₹18k+', paint: '₹8.5k', labour: '₹9.5k' },
      { size: '3 BHK', amount: '₹24k+', paint: '₹10.5k', labour: '₹13.5k' },
    ],
  },
  {
    id: 'standard',
    name: 'Standard with Paint',
    badge: 'Everyday',
    description: 'Washable everyday finish for occupied family homes.',
    color: '#0077b6',
    bg: 'var(--band-sky)',
    swatches: ['#e0f2fe', '#7dd3fc', '#0077b6'],
    prices: [
      { size: '1 BHK', amount: '₹16k+', paint: '₹8.5k', labour: '₹7.5k' },
      { size: '2 BHK', amount: '₹23k+', paint: '₹12k', labour: '₹11k' },
      { size: '3 BHK', amount: '₹31k+', paint: '₹15.5k', labour: '₹15.5k' },
    ],
  },
  {
    id: 'premium',
    name: 'Premium with Paint',
    badge: 'Most Popular',
    description: 'Silky soft sheen with richer color and better stain resistance.',
    color: '#e31e24',
    bg: 'var(--band-peach)',
    swatches: ['#fee2e2', '#fca5a5', '#e31e24'],
    popular: true,
    prices: [
      { size: '1 BHK', amount: '₹22k+', paint: '₹13.5k', labour: '₹8.5k' },
      { size: '2 BHK', amount: '₹31k+', paint: '₹18.5k', labour: '₹12.5k' },
      { size: '3 BHK', amount: '₹42k+', paint: '₹24.5k', labour: '₹17.5k' },
    ],
  },
  {
    id: 'luxury',
    name: 'Luxury Royale with Paint',
    badge: 'Best Finish',
    description: 'Ultra-smooth pearl finish for luxury homes and signature interiors.',
    color: '#662d91',
    bg: 'var(--band-lavender)',
    swatches: ['#f3e8ff', '#d8b4fe', '#662d91'],
    prices: [
      { size: '1 BHK', amount: '₹28k+', paint: '₹18k', labour: '₹10k' },
      { size: '2 BHK', amount: '₹40k+', paint: '₹25.5k', labour: '₹14.5k' },
      { size: '3 BHK', amount: '₹54k+', paint: '₹34k', labour: '₹20k' },
    ],
  },
]

const WITHOUT_PAINT_SERVICES = [
  {
    id: 'economy',
    name: 'Economy without Paint',
    badge: 'Essential',
    description: 'Basic repaint service with simple preparation and careful application.',
    color: '#475569',
    bg: 'var(--surface)',
    prices: [
      { size: '1 BHK', amount: '₹6.5k+' },
      { size: '2 BHK', amount: '₹9.5k+' },
      { size: '3 BHK', amount: '₹13.5k+' },
    ],
  },
  {
    id: 'standard',
    name: 'Standard without Paint',
    badge: 'Balanced',
    description: 'Regular preparation, protection, application, and quality inspection.',
    color: '#0077b6',
    bg: 'color-mix(in oklab, var(--band-sky) 55%, var(--surface))',
    prices: [
      { size: '1 BHK', amount: '₹7.5k+' },
      { size: '2 BHK', amount: '₹11k+' },
      { size: '3 BHK', amount: '₹15.5k+' },
    ],
  },
  {
    id: 'premium',
    name: 'Premium without Paint',
    badge: 'Recommended',
    description: 'Detailed wall preparation, smoother finish, careful edging, and final walkthrough.',
    color: '#008541',
    bg: 'color-mix(in oklab, var(--band-mint) 60%, var(--surface))',
    popular: true,
    prices: [
      { size: '1 BHK', amount: '₹8.5k+' },
      { size: '2 BHK', amount: '₹12.5k+' },
      { size: '3 BHK', amount: '₹17.5k+' },
    ],
  },
  {
    id: 'luxury',
    name: 'Luxury without Paint',
    badge: 'Complete',
    description: 'Extensive preparation, detailed protection, refined application, and neat handover.',
    color: '#334155',
    bg: 'color-mix(in oklab, var(--text) 6%, var(--surface))',
    prices: [
      { size: '1 BHK', amount: '₹10k+' },
      { size: '2 BHK', amount: '₹14.5k+' },
      { size: '3 BHK', amount: '₹20k+' },
    ],
  },
]

const OTHER_SERVICES = [
  {
    title: 'Exterior Weatherproof Painting',
    scope: 'Pressure wash, crack sealing, damp primer & 2 UV rain-shield coats',
    price: '₹25k+',
    unit: 'Full home est.',
    icon: 'building',
    color: '#0077b6',
  },
  {
    title: 'Feature / Texture Accent Wall',
    scope: 'Hand-troweled limewash, metallic, or royal play single accent wall',
    price: '₹6.5k+',
    unit: 'Per wall',
    icon: 'layers',
    color: '#f7941d',
  },
  {
    title: 'Door & Frame Enamel',
    scope: 'Wood sanding, primer coat & smooth satin enamel finish',
    price: '₹350',
    unit: 'Per door',
    icon: 'palette',
    color: '#00a651',
  },
  {
    title: 'Single Room Quick Repaint',
    scope: 'Fast 1-day bedroom or hall refresh with masking & cleanup',
    price: '₹3.5k+',
    unit: 'With paint',
    icon: 'roller',
    color: '#e31e24',
  },
]

export function PricingPage() {
  const [activeTab, setActiveTab] = useState('withPaint')
  const isWithPaint = activeTab === 'withPaint'

  return (
    <div className="bg-bg text-ink theme-surface">
      {/* Seamless Single-Background Pricing Section */}
      <section className="bg-bg pt-12 sm:pt-16 pb-16 sm:pb-20 theme-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <ScrollReveal variant="up" className="space-y-3">
              <p
                className="text-3xl sm:text-4xl text-accent leading-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                CoatCraft Painting Service
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-tight">
                Painting Packages
              </h1>
              <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed max-w-3xl mx-auto">
                Every CoatCraft package includes trained painters, surface protection, proper preparation, professional application, cleanup, final inspection, and neat handover. Package differences are based on paint grade, finish, material selection, preparation scope, and durability.
              </p>
            </ScrollReveal>

            {/* With Paint / Without Paint Toggle */}
            <div className="pt-1">
              <div
                className="inline-flex items-center p-1.5 rounded-full bg-surface-subtle border border-border shadow-xs theme-surface"
                role="tablist"
                aria-label="Pricing mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isWithPaint}
                  onClick={() => setActiveTab('withPaint')}
                  className={`px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${isWithPaint
                    ? 'bg-accent text-accent-contrast shadow-sm'
                    : 'text-ink-muted hover:text-ink'
                    }`}
                >
                  With Paint
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isWithPaint}
                  onClick={() => setActiveTab('withoutPaint')}
                  className={`px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${!isWithPaint
                    ? 'bg-ink text-bg shadow-sm'
                    : 'text-ink-muted hover:text-ink'
                    }`}
                >
                  Without Paint
                </button>
              </div>
            </div>
          </div>

          <div key={activeTab} className="hero-enter space-y-10">

            {isWithPaint ? (
              /* WITH PAINT — Clean Comparison Table with Paint + Labour = Total */
              <div className="max-w-6xl mx-auto rounded-3xl bg-surface border border-border shadow-[0_14px_40px_-20px_rgba(30,58,95,0.14)] overflow-hidden theme-surface">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-subtle/90 border-b border-border text-sm font-bold text-ink">
                        <th className="py-4 px-6 w-[34%]">Package</th>
                        <th className="py-4 px-5 text-center">
                          <span className="block">1 BHK</span>
                          <span className="block text-[11px] font-medium text-ink-muted mt-0.5">
                            Paint + Labour
                          </span>
                        </th>
                        <th className="py-4 px-5 text-center">
                          <span className="block">2 BHK</span>
                          <span className="block text-[11px] font-medium text-ink-muted mt-0.5">
                            Paint + Labour
                          </span>
                        </th>
                        <th className="py-4 px-6 text-center">
                          <span className="block">3 BHK</span>
                          <span className="block text-[11px] font-medium text-ink-muted mt-0.5">
                            Paint + Labour
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {WITH_PAINT_PACKAGES.map((pkg) => (
                        <tr
                          key={pkg.id}
                          style={
                            pkg.popular
                              ? { backgroundColor: `color-mix(in oklab, ${pkg.color} 5%, var(--surface))` }
                              : undefined
                          }
                          className="transition-colors hover:bg-surface-subtle/50"
                        >
                          <td className="py-6 px-6 align-middle">
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <span className="text-[17px] font-extrabold tracking-tight text-ink leading-tight">
                                  {pkg.name}
                                </span>
                                <span
                                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.06em]"
                                  style={{
                                    color: pkg.popular ? '#ffffff' : pkg.color,
                                    backgroundColor: pkg.popular
                                      ? pkg.color
                                      : `color-mix(in oklab, ${pkg.color} 12%, transparent)`,
                                  }}
                                >
                                  {pkg.badge}
                                </span>
                              </div>
                              <p className="text-[13px] text-ink-muted leading-relaxed max-w-sm">
                                {pkg.description}
                              </p>
                            </div>
                          </td>
                          {pkg.prices.map((row, idx) => (
                            <td
                              key={row.size}
                              className={`py-6 align-middle text-center tabular-nums whitespace-nowrap ${idx === 2 ? 'px-6' : 'px-5'
                                }`}
                            >
                              <span
                                className="block text-xl font-extrabold tracking-tight leading-none"
                                style={{ color: pkg.color }}
                              >
                                {row.amount}
                              </span>
                              <span className="block text-[11px] font-medium text-ink-subtle mt-1">
                                {row.paint} + {row.labour}
                              </span>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              /* WITHOUT PAINT — Clean Labour-Only Comparison Table */
              <div className="max-w-6xl mx-auto rounded-3xl bg-surface border border-border-strong/70 shadow-[0_14px_40px_-20px_rgba(30,58,95,0.12)] overflow-hidden theme-surface">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-subtle/90 border-b border-border text-sm font-bold text-ink">
                        <th className="py-4 px-6 w-[40%]">Service Tier</th>
                        <th className="py-4 px-5 text-center">1 BHK</th>
                        <th className="py-4 px-5 text-center">2 BHK</th>
                        <th className="py-4 px-6 text-center">3 BHK</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {WITHOUT_PAINT_SERVICES.map((svc) => (
                        <tr
                          key={svc.id}
                          style={
                            svc.popular
                              ? { backgroundColor: `color-mix(in oklab, ${svc.color} 5%, var(--surface))` }
                              : undefined
                          }
                          className="transition-colors hover:bg-surface-subtle/50"
                        >
                          <td className="py-6 px-6 align-middle">
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <span className="text-[17px] font-extrabold tracking-tight text-ink leading-tight">
                                  {svc.name}
                                </span>
                                <span
                                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.06em] text-white"
                                  style={{ backgroundColor: svc.color }}
                                >
                                  {svc.badge}
                                </span>
                              </div>
                              <p className="text-[13px] text-ink-muted leading-relaxed max-w-sm">
                                {svc.description}
                              </p>
                            </div>
                          </td>
                          {svc.prices.map((row, idx) => (
                            <td
                              key={row.size}
                              className={`py-6 align-middle text-center tabular-nums whitespace-nowrap ${idx === 2 ? 'px-6' : 'px-5'
                                }`}
                            >
                              <span className="block text-xl font-extrabold text-ink tracking-tight leading-none">
                                {row.amount}
                              </span>
                              <span className="block text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-subtle mt-1">
                                Labour Only
                              </span>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Clarification & Transparent Quotation Notes */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
              <div className="rounded-3xl bg-surface-subtle/80 border border-border p-6 space-y-2 theme-surface">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-accent">
                  <Icon name="shield" className="w-4 h-4 shrink-0" />
                  <span>Same Professional Service</span>
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">
                  The same professional CoatCraft service is provided with every package. With Paint means CoatCraft supplies the materials. Without Paint means the customer supplies the paint, while CoatCraft provides the professional painting service.
                </p>
              </div>

              <div className="rounded-3xl bg-surface-subtle/80 border border-border p-6 space-y-2 theme-surface">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-ink">
                  <Icon name="check" className="w-4 h-4 text-accent shrink-0" />
                  <span>Transparent Quotation</span>
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Final pricing is confirmed after a free site inspection. Prices may vary depending on wall condition, preparation required, number of coats, access, ceiling height, repairs, and project scope.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Painting Services */}
      <section className="py-12 sm:py-7 bg-bg theme-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center space-y-1">
            <p
              className="text-3xl text-accent leading-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Add-on services
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
              Other Painting Services
            </h2>
          </div>

          <div className="max-w-4xl mx-auto rounded-3xl bg-surface border border-border shadow-[0_14px_40px_-20px_rgba(30,58,95,0.12)] overflow-hidden theme-surface">
            <ul className="divide-y divide-border/70">
              {OTHER_SERVICES.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-5 transition-colors hover:bg-surface-subtle/50"
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        color: item.color,
                        backgroundColor: `color-mix(in oklab, ${item.color} 12%, transparent)`,
                      }}
                    >
                      <Icon name={item.icon} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-extrabold text-ink leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[13px] text-ink-muted leading-snug mt-0.5">
                        {item.scope}
                      </p>
                    </div>
                  </div>
                  <div className="sm:text-right shrink-0 pl-14 sm:pl-4 tabular-nums">
                    <span
                      className="block text-xl font-extrabold tracking-tight leading-none"
                      style={{ color: item.color }}
                    >
                      {item.price}
                    </span>
                    <span className="block text-[11px] font-medium text-ink-subtle mt-1">
                      {item.unit}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Direct Call / WhatsApp CTA */}
      <QuoteSection />
    </div>
  )
}
