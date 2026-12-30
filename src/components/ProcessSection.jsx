import { PROCESS_STEPS } from '../data/content'
import { Icon } from './Icons'
import { ScrollReveal } from './ScrollReveal'

const STEP_META = [
  { color: '#e31e24', icon: 'palette', label: 'Inspection', timing: 'Day 1' },
  { color: '#f7941d', icon: 'layers', label: 'Preparation', timing: 'Surface Prep' },
  { color: '#00a651', icon: 'roller', label: 'Application', timing: '2 Finish Coats' },
  { color: '#00aeef', icon: 'shield', label: 'Handover', timing: '7-Yr Warranty' },
]

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-20 theme-surface"
      style={{
        backgroundColor: 'color-mix(in oklab, var(--accent) 8%, var(--surface-subtle))',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p
              className="text-3xl text-accent leading-none mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              From first check to final coat
            </p>
            <h2 className="ashion-section-title text-2xl sm:text-3xl text-ink">
              Our 4-Step Process
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            Every project follows a transparent, supervised workflow — neat prep,
            crisp lines, and zero mess left behind.
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-surface overflow-hidden shadow-xs divide-y divide-border theme-surface">
          {PROCESS_STEPS.map((item, idx) => {
            const meta = STEP_META[idx % STEP_META.length]
            return (
              <ScrollReveal key={item.step} variant="up" delay={idx * 65}>
                <div className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center px-6 sm:px-10 py-7 sm:py-8 transition-all duration-300 hover:bg-surface-subtle/80">
                  <span
                    className="absolute inset-y-0 left-0 w-1 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center"
                    style={{ backgroundColor: meta.color }}
                    aria-hidden="true"
                  />

                  <div className="md:col-span-2 flex items-center gap-4">
                    <span
                      className="text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums leading-none transition-transform duration-300 group-hover:translate-x-1"
                      style={{ color: meta.color }}
                    >
                      {item.step}
                    </span>
                    <span
                      className="md:hidden px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: `color-mix(in oklab, ${meta.color} 14%, transparent)`,
                        color: meta.color,
                      }}
                    >
                      {meta.timing}
                    </span>
                  </div>

                  <div className="md:col-span-4 space-y-1">
                    <div
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em]"
                      style={{ color: meta.color }}
                    >
                      <Icon name={meta.icon} className="w-3.5 h-3.5" />
                      <span>{meta.label}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-ink tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="md:col-span-4 text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>

                  <div className="hidden md:flex md:col-span-2 justify-end">
                    <span
                      className="px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider whitespace-nowrap"
                      style={{
                        backgroundColor: `color-mix(in oklab, ${meta.color} 12%, transparent)`,
                        color: meta.color,
                      }}
                    >
                      {meta.timing}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
