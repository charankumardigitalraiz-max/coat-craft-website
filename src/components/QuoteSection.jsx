import { PHONE_DISPLAY, PHONE_HREF } from '../data/content'
import { Icon } from './Icons'
import { ScrollReveal } from './ScrollReveal'

const WHATSAPP_HREF =
  'https://wa.me/919494613601?text=Hi%2C%20I%20would%20like%20to%20book%20a%20free%20painting%20site%20visit.'

const QUICK_POINTS = [
  { icon: 'palette', label: 'Free Site Inspection' },
  { icon: 'shield', label: '7-Year Service Warranty' },
  { icon: 'roller', label: 'Zero-Mess Handover' },
]

export function QuoteSection() {
  return (
    <section
      id="quote"
      className="relative overflow-hidden py-12 sm:py-16 theme-surface"
      style={{
        backgroundColor: 'color-mix(in oklab, var(--accent) 8%, var(--surface-subtle))',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Animated Paint Roller GIF */}
          <ScrollReveal
            variant="left"
            className="hidden lg:flex lg:col-span-3 justify-center"
          >
            <img
              src="/images/roller.gif"
              alt=""
              aria-hidden="true"
              className="gif-blend w-[320px] xl:w-[420px] max-w-none scale-125 h-auto object-contain select-none pointer-events-none"
            />
          </ScrollReveal>

          {/* Center Compact Direct Contact CTA */}
          <div className="lg:col-span-6 text-center space-y-5">
            <ScrollReveal variant="up" className="space-y-2">
              <p
                className="text-3xl sm:text-4xl text-accent leading-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Ready to refresh your walls?
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] text-ink">
                Book Your Free Site Visit
              </h2>
              <p className="text-sm text-ink-muted max-w-lg mx-auto leading-relaxed">
                Call or message our supervisor directly to schedule a free wall
                inspection and clear execution plan.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="scale" delay={80}>
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2.5 pl-2.5 pr-6 py-3 rounded-full bg-accent text-accent-contrast text-sm sm:text-base font-bold shadow-md hover:bg-accent-hover hover:-translate-y-0.5 active:scale-95 transition tabular-nums"
                >
                  <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <Icon name="phone" className="w-4 h-4" />
                  </span>
                  <span>Call {PHONE_DISPLAY}</span>
                </a>

                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16a34a] text-white text-sm sm:text-base font-bold shadow-md hover:bg-[#15803d] hover:-translate-y-0.5 active:scale-95 transition"
                >
                  <Icon name="arrow-right" className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="up" delay={140}>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs font-semibold text-ink-muted">
                {QUICK_POINTS.map((item) => (
                  <span key={item.label} className="inline-flex items-center gap-1.5">
                    <span className="text-accent">
                      <Icon name={item.icon} className="w-3.5 h-3.5" />
                    </span>
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-ink-subtle mt-2.5">
                Monday – Saturday · 9:00 AM to 7:00 PM
              </p>
            </ScrollReveal>
          </div>

          {/* Right Animated Paintbrush GIF */}
          <ScrollReveal
            variant="right"
            className="hidden lg:flex lg:col-span-3 justify-center"
          >
            <img
              src="/images/brush.gif"
              alt=""
              aria-hidden="true"
              className="gif-blend w-[320px] xl:w-[420px] max-w-none scale-125 h-auto object-contain select-none pointer-events-none"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
