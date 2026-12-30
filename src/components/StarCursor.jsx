import { createPortal } from 'react-dom'
import { useEffect, useRef } from 'react'

function StarCursor() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    const finePointer = window.matchMedia('(pointer: fine)')
    if (!finePointer.matches) return

    document.body.classList.add('star-cursor-enabled')

    let width = window.innerWidth
    let height = window.innerHeight
    let animationId
    let particles = []
    let mouse = { x: -100, y: -100 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      width = window.innerWidth
      height = window.innerHeight

      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const moveCursor = (event) => {
      mouse.x = event.clientX
      mouse.y = event.clientY

      // Leave tiny sparkling stars behind
      for (let i = 0; i < 2; i++) {
        particles.push({
          x: mouse.x + (Math.random() - 0.5) * 12,
          y: mouse.y + (Math.random() - 0.5) * 12,
          size: Math.random() * 2 + 1,
          opacity: 1,
          life: 1,
          color: Math.random() > 0.5 ? '#a9eaff' : '#c8b5ff',
        })
      }
    }

    const drawStar = (x, y, size, opacity, color) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.globalAlpha = opacity
      ctx.fillStyle = color
      ctx.shadowColor = color
      ctx.shadowBlur = 12

      ctx.beginPath()
      ctx.moveTo(0, -size * 2)
      ctx.quadraticCurveTo(size * 0.3, -size * 0.3, size * 2, 0)
      ctx.quadraticCurveTo(size * 0.3, size * 0.3, 0, size * 2)
      ctx.quadraticCurveTo(-size * 0.3, size * 0.3, -size * 2, 0)
      ctx.quadraticCurveTo(-size * 0.3, -size * 0.3, 0, -size * 2)
      ctx.fill()

      ctx.restore()
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height)

      particles = particles.filter((p) => p.life > 0)

      particles.forEach((p) => {
        p.life -= 0.018
        p.y += 0.25
        drawStar(p.x, p.y, p.size, p.life, p.color)
      })

      // Main glowing cursor star
      drawStar(mouse.x, mouse.y, 3.5, 1, '#ffffff')

      animationId = requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', moveCursor)

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', moveCursor)
      document.body.classList.remove('star-cursor-enabled')
    }
  }, [])

  return createPortal(
  <canvas ref={canvasRef} className="star-cursor-canvas" />,
  document.body
 )
}

export default StarCursor
