import { useState } from 'react'
import { Icon } from './Icons'
import { ScrollReveal } from './ScrollReveal'

const PRICING_TABS = [
  { id: 'home', label: 'By Home Size' },
  { id: 'sqft', label: 'Per Sq Ft Rates' },
]

const HOME_SIZE_ROWS = [
  {
    service: '1 BHK Apartment',
    included: 'Interior repaint · ~600–800 sq ft · 2 coats',
    amount: '₹12k+',
    unit: 'Est. Total',
    icon: 'roller',
    tint: '#e31e24',
  },
  {
    service: '2 BHK Apartment',
    included: 'Interior repaint · ~900–1,200 sq ft · 2 coats',
    amount: '₹18.5k+',
    unit: 'Est. Total',
    icon: 'sparkles',
    tint: '#f7941d',
  },
  {
    service: '3 BHK Apartment',
    included: 'Interior repaint · ~1,300–1,700 sq ft · 2 coats',
    amount: '₹25k+',
    unit: 'Est. Total',
    icon: 'building',
    tint: '#00aeef',
  },
  {
    service: '4 BHK / Villa',
    included: 'Full interior & exterior · Putty, primer & 2 coats',
    amount: '₹38k+',
    unit: 'Est. Total',
    icon: 'shield',
    tint: '#662d91',
  },
  {
    service: 'Single Room / Wall',
    included: 'Quick refresh or accent feature wall in 1 day',
    amount: '₹3.5k+',
    unit: 'Est. Total',
    icon: 'palette',
    tint: '#00a651',
  },
]

const SQFT_ROWS = [
  {
    service: 'Interior Repainting',
    included: 'Wall prep, masking & 2 finish coats',
    amount: '₹14',
    unit: 'per sq ft',
    icon: 'roller',
    tint: '#e31e24',
  },
  {
    service: 'Fresh Interior Painting',
    included: '2-coat putty, primer & 2 finish coats',
    amount: '₹22',
    unit: 'per sq ft',
    icon: 'sparkles',
    tint: '#f7941d',
  },
  {
    service: 'Exterior Painting',
    included: 'Surface wash, crack seal & 2 UV coats',
    amount: '₹18',
    unit: 'per sq ft',
    icon: 'building',
    tint: '#00aeef',
  },
  {
    service: 'Texture / Limewash Wall',
    included: 'Skim coat & hand-troweled feature wall',
    amount: '₹45',
    unit: 'per sq ft',
    icon: 'layers',
    tint: '#662d91',
  },
  {
    service: 'Door & Frame Enamel',
    included: 'Wood sanding, primer & satin enamel',
    amount: '₹350',
    unit: 'per door',
    icon: 'palette',
    tint: '#00a651',
  },
]

export function PricingSection() {
  const [activeTab, setActiveTab] = useState('home')
  const rows = activeTab === 'home' ? HOME_SIZE_ROWS : SQFT_ROWS
  return (
    <section
      id="pricing"
      className="relative overflow-hidden pt-10 sm:pt-12 pb-0 theme-surface"
      style={{
        backgroundColor: 'color-mix(in oklab, var(--accent) 7%, var(--surface-subtle))',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          {/* Left Transparent Painter Cutout */}
          <ScrollReveal
            variant="left"
            className="hidden lg:flex lg:col-span-3 justify-center items-end self-end"
          >
            <img
              src="/images/painter-left.png"
              alt="House painter holding a paint roller"
              className="max-h-[440px] xl:max-h-[480px] w-auto h-auto object-contain object-bottom select-none pointer-events-none drop-shadow-[0_14px_24px_rgba(15,23,42,0.12)]"
            />
          </ScrollReveal>

          {/* Center Editorial Rate-Sheet Card */}
          <div className="lg:col-span-6 space-y-5 pb-10 sm:pb-12">
            <ScrollReveal variant="up" className="text-center space-y-3">
              <div className="space-y-1.5">
                <p
                  className="text-3xl sm:text-4xl text-accent leading-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Simple &amp; transparent
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em] text-ink">
                  Starting Prices
                </h2>
              </div>

              <div
                className="inline-flex items-center p-1 rounded-full bg-surface shadow-xs theme-surface"
                role="tablist"
                aria-label="Pricing view"
              >
                {PRICING_TABS.map((tab) => {
                  const active = tab.id === activeTab
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.03em] transition cursor-pointer ${active
                        ? 'bg-accent text-accent-contrast shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                        }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </ScrollReveal>

            <ScrollReveal variant="scale" delay={60}>
              <div className="rounded-3xl bg-surface shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)] overflow-hidden theme-surface">
                <ul className="divide-y divide-border/60">
                  {rows.map((row) => (
                    <li
                      key={`${activeTab}-${row.service}`}
                      className="group flex items-center justify-between gap-4 px-5 sm:px-7 py-4 transition-colors hover:bg-surface-subtle/60"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                          style={{
                            color: row.tint,
                            backgroundColor: `color-mix(in oklab, ${row.tint} 12%, transparent)`,
                          }}
                        >
                          <Icon name={row.icon} className="w-[18px] h-[18px]" />
                        </span>
                        <div>
                          <p className="text-[15px] font-semibold text-ink leading-snug">
                            {row.service}
                          </p>
                          <p className="text-xs font-medium text-ink-muted leading-snug mt-0.5">
                            {row.included}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right tabular-nums whitespace-nowrap pl-4 border-l border-border/60 min-w-[96px]">
                        <span
                          className="block text-2xl sm:text-[26px] font-extrabold leading-none tracking-tight"
                          style={{ color: row.tint }}
                        >
                          {row.amount}
                        </span>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.08em] text-ink-subtle mt-1">
                          {row.unit}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Transparent Painter Cutout */}
          <ScrollReveal
            variant="right"
            className="hidden lg:flex lg:col-span-3 justify-center items-end self-end"
          >
            <img
              src="/images/painter-right.png"
              alt="Interior painter holding an angled paintbrush"
              className="max-h-[440px] xl:max-h-[480px] w-auto h-auto object-contain object-bottom select-none pointer-events-none drop-shadow-[0_14px_24px_rgba(15,23,42,0.12)]"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
