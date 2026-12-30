import { useEffect, useState } from 'react'
import { PHONE_DISPLAY, PHONE_HREF } from '../data/content'
import { Icon } from './Icons'

export function FloatingCallButton() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const footer = document.querySelector('footer')
    if (!footer) return

    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.05 }
    )

    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  return (
    <a
      href={PHONE_HREF}
      aria-label={`Call CoatCraft Painting Service at ${PHONE_DISPLAY}`}
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 pl-3 pr-5 py-3 rounded-full bg-accent text-accent-contrast shadow-[0_12px_32px_rgba(0,0,0,0.22)] hover:bg-accent-hover hover:-translate-y-0.5 active:scale-95 transition-all duration-300 group ${
        hidden ? 'opacity-0 translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
        <Icon name="phone" className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" />
      </span>
      <span className="leading-tight">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] opacity-90">
          Call Now
        </span>
        <span className="block text-sm font-bold tracking-wide tabular-nums">
          {PHONE_DISPLAY}
        </span>
      </span>
    </a>
  )
}
