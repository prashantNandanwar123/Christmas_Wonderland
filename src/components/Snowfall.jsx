import { useEffect, useRef } from 'react'
export default function Snowfall({ enabled }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!enabled) return
    const c = ref.current, x = c.getContext('2d'); let raf, w, h
    const resize = () => { w = c.width = innerWidth; h = c.height = innerHeight }
    resize(); addEventListener('resize', resize)
    const n = innerWidth < 640 ? 50 : 110
    const flakes = Array.from({ length: n }, () => ({ x: Math.random()*w, y: Math.random()*h, r: Math.random()*2.6+.8, v: Math.random()*.9+.4, p: Math.random()*6 }))
    const tick = () => {
      x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath()
      for (const f of flakes) { f.y += f.v; f.p += .01; f.x += Math.sin(f.p) * .6; if (f.y > h) { f.y = -5; f.x = Math.random()*w }
        x.moveTo(f.x, f.y); x.arc(f.x, f.y, f.r, 0, 6.3) }
      x.fill(); raf = requestAnimationFrame(tick)
    }
    tick()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
  }, [enabled])
  return enabled ? <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-20" /> : null
}
