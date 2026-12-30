import { useEffect, useRef, useState } from 'react'

export function ScrollReveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Re-triggers smoothly when scrolling both down AND up
        setVisible(entry.isIntersecting)
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-variant={variant}
      data-visible={visible ? 'true' : 'false'}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={`scroll-reveal ${className}`}
    >
      {children}
    </div>
  )
}
