import { useEffect, useRef, useState } from 'react'
import { ACCENT_THEMES } from '../data/themes'
import { Icon } from './Icons'

export function ThemeSwitcher({ accent, onAccentChange, mode, onModeToggle }) {
  const [open, setOpen] = useState(false)
  const panelRef = useRef(null)
  const current = ACCENT_THEMES.find((t) => t.id === accent) ?? ACCENT_THEMES[0]

  useEffect(() => {
    if (!open) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', handleKey)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [open])

  return (
    <div className="relative" ref={panelRef}>
      {/* Unified high-contrast pill dock (clearly visible in both light & dark modes) */}
      <div
        className={`inline-flex items-center gap-0.5 p-1 rounded-full border shadow-xs transition-colors ${
          mode === 'dark'
            ? 'bg-[#2a3140] border-[#4b566b]'
            : 'bg-[#eef3f9] border-[#c4d1e3]'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="true"
          aria-label="Choose highlight color theme"
          title={`Theme: ${current.name}`}
          className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition cursor-pointer ${
            mode === 'dark' ? 'hover:bg-[#3a4356]' : 'hover:bg-white'
          }`}
        >
          <span
            className="swatch-chip w-4 h-4 rounded-full bg-accent ring-2 ring-white dark:ring-[#181818] shadow-xs transition-transform duration-200 hover:scale-110"
            aria-hidden="true"
          />
        </button>

        <span
          className={`w-px h-4 ${mode === 'dark' ? 'bg-[#56637a]' : 'bg-[#b6c4d8]'}`}
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={onModeToggle}
          aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={mode === 'dark' ? 'Light mode' : 'Dark mode'}
          className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition cursor-pointer ${
            mode === 'dark'
              ? 'text-[#fbbf24] hover:bg-[#3a4356]'
              : 'text-[#1e3a5f] hover:bg-white'
          }`}
        >
          <Icon name={mode === 'dark' ? 'sun' : 'moon'} className="w-4 h-4" />
        </button>
      </div>

      {/* Compact horizontal swatch popover */}
      {open && (
        <div
          role="dialog"
          aria-label="Highlight color swatches"
          className="absolute right-0 top-12 rounded-2xl bg-surface/95 backdrop-blur-lg shadow-[0_14px_34px_rgba(30,58,95,0.16)] border border-border/70 p-3 z-50 theme-surface"
        >
          <div className="flex items-center gap-2">
            {ACCENT_THEMES.map((theme) => {
              const isActive = theme.id === accent
              const swatchColor = mode === 'dark' ? theme.swatchDark : theme.swatchLight
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => {
                    onAccentChange(theme.id)
                    setOpen(false)
                  }}
                  aria-pressed={isActive}
                  aria-label={theme.name}
                  title={`${theme.name} (${theme.code})`}
                  className={`swatch-chip w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer ${
                    isActive ? 'ring-2 ring-offset-2 ring-offset-surface ring-accent scale-105' : 'ring-1 ring-black/15'
                  }`}
                  style={{ backgroundColor: swatchColor }}
                >
                  {isActive && (
                    <Icon name="check" className="w-3.5 h-3.5 text-accent-contrast" />
                  )}
                </button>
              )
            })}
          </div>
          <p className="mt-2.5 text-center text-[11px] font-semibold tracking-wide text-ink-muted">
            {current.name} <span className="text-ink-subtle font-normal">· {current.code}</span>
          </p>
        </div>
      )}
    </div>
  )
}
