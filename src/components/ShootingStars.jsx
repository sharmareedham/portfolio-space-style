
import { useEffect, useRef } from 'react'

function ShootingStars() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let animationId
    let spawnTimer
    let stars = []
    let lastTime = 0
    let stopped = false

    // Set canvas size
    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr

      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Create a random shooting star
    const createStar = () => {
      if (stars.length >= 4) return

      const width = window.innerWidth
      const height = window.innerHeight

      // Choose a random starting edge
      const edge = Math.floor(Math.random() * 4)

      let startX, startY

      if (edge === 0) {
        startX = Math.random() * width
        startY = -30
      } else if (edge === 1) {
        startX = width + 30
        startY = Math.random() * height
      } else if (edge === 2) {
        startX = Math.random() * width
        startY = height + 30
      } else {
        startX = -30
        startY = Math.random() * height
      }

      // Random destination
      const targetX = Math.random() * width
      const targetY = Math.random() * height

      const dx = targetX - startX
      const dy = targetY - startY

      const distance = Math.sqrt(dx * dx + dy * dy)

      // Travel duration: 4 to 6 seconds
      const duration = 1 + Math.random() * 0.5

      // Calculate speed based on distance
      const speed = distance / duration

      stars.push({
        x: startX,
        y: startY,
        vx: (dx / distance) * speed,
        vy: (dy / distance) * speed,
        length: 100 + Math.random() * 160,
        life: 0,
        duration: duration,
        width: 1 + Math.random() * 1.5
      })
    }

    // Animate shooting stars
    const animate = (time) => {
      if (stopped) return

      const deltaTime = lastTime
        ? Math.min((time - lastTime) / 1000, 0.05)
        : 0

      lastTime = time

      ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
      )

      // Remove finished stars
      stars = stars.filter(star => star.life < star.duration)

      stars.forEach(star => {
        star.life += deltaTime

        star.x += star.vx * deltaTime
        star.y += star.vy * deltaTime

        const progress = star.life / star.duration

        // Fade in and fade out
        const fade = Math.min(
          progress * 5,
          (1 - progress) * 4,
          1
        )

        const speed = Math.hypot(star.vx, star.vy)

        const tailX = star.x - (star.vx / speed) * star.length
        const tailY = star.y - (star.vy / speed) * star.length

        // Create glowing gradient
        const gradient = ctx.createLinearGradient(
          tailX,
          tailY,
          star.x,
          star.y
        )

        gradient.addColorStop(0, 'rgba(150,180,255,0)')
        gradient.addColorStop(0.7, `rgba(170,200,255,${fade * 0.5})`)
        gradient.addColorStop(1, `rgba(255,255,255,${fade})`)

        // Draw shooting-star tail
        ctx.beginPath()
        ctx.moveTo(tailX, tailY)
        ctx.lineTo(star.x, star.y)

        ctx.strokeStyle = gradient
        ctx.lineWidth = star.width
        ctx.lineCap = 'round'

        ctx.shadowBlur = 12
        ctx.shadowColor = '#a9c8ff'

        ctx.stroke()

        // Draw bright star head
        ctx.beginPath()
        ctx.arc(star.x, star.y, 2, 0, Math.PI * 2)

        ctx.fillStyle = `rgba(255,255,255,${fade})`
        ctx.shadowBlur = 15
        ctx.shadowColor = '#ffffff'

        ctx.fill()

        ctx.shadowBlur = 0
      })

      animationId = requestAnimationFrame(animate)
    }

    // Random appearance intervals
    const scheduleNextStar = () => {
      if (stopped) return

      spawnTimer = setTimeout(() => {
        createStar()
        scheduleNextStar()
      }, 450 + Math.random() * 900)
    }

    scheduleNextStar()
    animationId = requestAnimationFrame(animate)

    // Cleanup
    return () => {
      stopped = true
      clearTimeout(spawnTimer)
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="shooting-stars-canvas"
    />
  )
}

export default ShootingStars
