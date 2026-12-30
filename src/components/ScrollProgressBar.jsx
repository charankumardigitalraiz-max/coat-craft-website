import { useEffect, useRef } from 'react'

export function ScrollProgressBar() {
  const barRef = useRef(null)

  useEffect(() => {
    let rafId = 0

    const update = () => {
      rafId = 0
      const bar = barRef.current
      if (!bar) return
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.max(0, Math.min(1, scrollTop / docHeight)) : 0
      bar.style.transform = `scaleX(${ratio})`
    }

    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-50 h-[3px] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full lw-spectrum-bar origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}
