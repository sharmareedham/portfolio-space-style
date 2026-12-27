import { useRef } from 'react'
import { useAnimationFrame, useReducedMotion } from 'framer-motion'

const clamp = (v) => Math.min(1, Math.max(0, v))
const stars = Array.from({ length: 350 }, () => ({
  x: Math.random() * 2 - 1,
  y: Math.random() * 2 - 1,
  z: Math.random(),
}))

function Warp() {
  const canvas = useRef(null)
  const lastScroll = useRef(0)
  const speed = useRef(0)
  const reduce = useReducedMotion()

  useAnimationFrame(() => {
    if (reduce) return
    const c = canvas.current
    const W = window.innerWidth
    const H = window.innerHeight
    if (c.width !== W || c.height !== H) {
      c.width = W
      c.height = H
    }
    const ctx = c.getContext('2d')
    ctx.clearRect(0, 0, W, H)

    const scroll = window.scrollY
    speed.current = speed.current * 0.9 + Math.abs(scroll - lastScroll.current) * 0.1
    lastScroll.current = scroll
    const streak = Math.min(0.12, 0.004 + speed.current / 600)

    stars.forEach((s) => {
      const z = ((((s.z - (scroll / H) * 0.35) % 1) + 1) % 1) + 0.05
      ctx.strokeStyle = `rgba(190, 215, 255, ${clamp(1 - z)})`
      ctx.lineWidth = clamp(1 - z) * 2
      ctx.beginPath()
      ctx.moveTo(W / 2 + (s.x / z) * W * 0.2, H / 2 + (s.y / z) * H * 0.2)
      ctx.lineTo(W / 2 + (s.x / (z + streak)) * W * 0.2, H / 2 + (s.y / (z + streak)) * H * 0.2)
      ctx.stroke()
    })

    // sections come forward from deep space
    document.querySelectorAll('.about-container, .depth').forEach((el) => {
      const top = el.parentElement.getBoundingClientRect().top
      const t = clamp((H - top) / (H * 0.8))
      el.style.transform = `scale(${0.6 + 0.4 * t})`
      el.style.opacity = t
    })
  })

  return <canvas ref={canvas} className="warp" />
}

export default Warp