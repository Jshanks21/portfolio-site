import { useEffect, useRef, useState, type ReactNode } from 'react'

type Props = { className: string; children: ReactNode }

// A picture that is fetched only when it comes within about one screen of the viewport. The browser's own
// loading="lazy" fetched every project image at load on a phone (even one 2,900 px down), and they competed
// with the first screenshot, the page's largest paint (Dec 8). The box keeps its size before the image arrives,
// so nothing moves; without JavaScript the picture is in <noscript>.
export function NearPicture({ className, children }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = box.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { setNear(true); return }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setNear(true); io.disconnect() }
    }, { rootMargin: '600px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={box} className={className}>
      {near ? children : <noscript>{children}</noscript>}
    </div>
  )
}
