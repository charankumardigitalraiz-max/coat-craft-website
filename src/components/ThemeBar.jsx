import { ACCENT_THEMES } from '../data/themes'

export function ThemeBar({ accent, onAccentChange, mode, currentTheme }) {
  return (
    <section className="border-b border-border bg-surface-subtle theme-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink">
            Highlight Accent Theme:{' '}
            <span className="text-accent">{currentTheme.name}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {ACCENT_THEMES.map((theme) => {
            const active = theme.id === accent
            const color = mode === 'dark' ? theme.swatchDark : theme.swatchLight
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onAccentChange(theme.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition cursor-pointer ${
                  active
                    ? 'border-accent bg-accent-soft text-ink'
                    : 'border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink'
                }`}
              >
                <span
                  className="swatch-chip w-3.5 h-3.5 rounded-full ring-1 ring-black/15"
                  style={{ backgroundColor: color }}
                  aria-hidden="true"
                />
                <span>{theme.name.split(' ')[1]}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
