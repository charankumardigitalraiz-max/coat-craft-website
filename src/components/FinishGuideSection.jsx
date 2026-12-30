import { useState } from 'react'
import { FINISH_GUIDE } from '../data/content'

export function FinishGuideSection() {
  const [activeFinish, setActiveFinish] = useState(FINISH_GUIDE[1].id)
  const currentFinish = FINISH_GUIDE.find((f) => f.id === activeFinish) ?? FINISH_GUIDE[1]

  return (
    <section id="finishes" className="bg-bg border-b border-border py-16 theme-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-border bg-surface-subtle overflow-hidden theme-surface">
          <div className="lg:col-span-5 p-10 sm:p-12 flex flex-col items-center justify-center text-center relative">
            <div className="relative z-10 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Finish &amp; Sheen Guide
              </span>
              <h2
                className="text-6xl leading-none text-accent font-normal"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {currentFinish.name}
              </h2>
              <p className="text-sm font-bold text-ink pt-1">
                {currentFinish.sheen} · {currentFinish.washability} Washability
              </p>
            </div>
            <p className="text-xs text-ink-muted mt-5 max-w-xs leading-relaxed">
              {currentFinish.summary}
            </p>
            <a href="#quote" className="ashion-link text-ink mt-6">
              Request swatch kit
            </a>
          </div>

          <div className="lg:col-span-7 bg-surface p-8 sm:p-10 flex flex-col justify-center gap-6 border-t lg:border-t-0 lg:border-l border-border theme-surface">
            <div>
              <h3 className="ashion-section-title text-lg text-ink">Compare Finishes</h3>
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5" role="tablist">
                {FINISH_GUIDE.map((finish) => {
                  const active = finish.id === activeFinish
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFinish(finish.id)}
                      className={`px-3 py-2.5 border text-xs font-semibold uppercase tracking-wide transition cursor-pointer ${
                        active
                          ? 'border-accent bg-accent text-accent-contrast'
                          : 'border-border bg-bg text-ink-muted hover:text-ink hover:border-border-strong'
                      }`}
                    >
                      {finish.name.split(' ')[0]}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-ink-muted">
                <span>Sheen &amp; Scrub Resistance</span>
                <span className="font-bold text-ink">{currentFinish.sheen}</span>
              </div>
              <div className="h-2 bg-surface-subtle overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-300"
                  style={{ width: currentFinish.barWidth }}
                />
              </div>
            </div>

            <p className="text-sm text-ink-muted border-t border-border pt-4">
              <strong className="text-ink font-semibold uppercase text-xs tracking-wider mr-2">
                Best For:
              </strong>
              {currentFinish.bestFor}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
