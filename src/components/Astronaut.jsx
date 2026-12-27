import { useRef } from 'react'
import { useAnimationFrame, useReducedMotion } from 'framer-motion'

const mix = (a, b, t) => a + (b - a) * t
const clamp = (v) => Math.min(1, Math.max(0, v))

function Astronaut() {
  const ref = useRef(null)
  const last = useRef(null)
  const reduce = useReducedMotion()

  useAnimationFrame((time) => {
       const el = ref.current
    const slot = document.getElementById('astro-start')
    const earth = document.getElementById('earth')
    if (!el || !slot || !earth) return

    el.style.width = `${slot.offsetWidth}px`
    slot.style.minHeight = `${el.offsetHeight}px`

    const s = slot.getBoundingClientRect()
    const W = window.innerWidth
    const H = window.innerHeight
    const scroll = window.scrollY
    const mobile = W < 768

    if (reduce) {
      el.style.transform = `translate(${s.left}px, ${s.top}px)`
      return
    }

    const p = clamp(scroll / (document.documentElement.scrollHeight - H || 1))
    const t = clamp(scroll / (H * 0.8))
    const lane = Math.min(1, (mobile ? 110 : W * 0.18) / el.offsetWidth)

    let x = mix(s.left + s.width / 2, W * (mobile ? 0.82 : 0.89), t)
    let y = mix(s.top + scroll + s.height / 2, H * (0.5 + 0.12 * Math.sin(scroll / 450)), t)
    let size = mix(1, lane * (1 - 0.3 * p), t)
    let tilt = mix(0, 30 + 15 * Math.sin(scroll / 300), t)

    const e = earth.getBoundingClientRect()
    const land = clamp((H - e.top) / (H * 0.6))
    size = mix(size, (e.width * 0.7) / el.offsetHeight, land)
    x = mix(x, e.left + e.width / 2, land)
    y = mix(y, e.top - el.offsetHeight * size * 0.45, land)
    tilt = mix(tilt, 0, land)

    const goal = [x, y, size, tilt]
    const ease = 0.15 + land * 0.5
    last.current = last.current
      ? last.current.map((v, n) => mix(v, goal[n], ease))
      : goal

    const [cx, cy, cs, cr] = last.current
    const float = Math.sin(time / 700) * 8 * (1 - land)
    el.style.transform = `translate(${cx - el.offsetWidth / 2}px, ${cy - el.offsetHeight / 2 + float}px) scale(${cs}) rotate(${cr}deg)`
    el.style.opacity = mobile ? mix(1, 0.45, t * (1 - land)) : 1
  })

  return <img ref={ref} src="/images/astronaut-realistic.png" alt="" className="astro" />
}

export default Astronaut