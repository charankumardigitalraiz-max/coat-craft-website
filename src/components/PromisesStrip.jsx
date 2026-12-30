import { PROMISES } from '../data/content'
import { Icon } from './Icons'

const LW_COLORS = ['#00a651', '#00aeef', '#f7941d', '#e31e24']

export function PromisesStrip() {
  return (
    <section className="bg-bg border-b border-border theme-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROMISES.map((item, idx) => {
            const color = LW_COLORS[idx % LW_COLORS.length]
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 bg-surface/95 p-4 rounded-xl border border-border shadow-xs theme-surface"
                style={{ borderLeft: `4px solid ${color}` }}
              >
                <span className="shrink-0 mt-0.5" style={{ color }}>
                  <Icon name={item.icon} className="w-6 h-6" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                  <p className="text-xs text-ink-muted mt-1">{item.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
