import { useEffect, useRef } from 'react'

const StarField = ({ count = 280, speed = 0.3, color = '#ffffff', shootingStars = true }) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // ── Generate stars
    const stars = Array.from({ length: count }, () => ({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      r:     Math.random() * 1.8 + 0.2,
      twinkleSpeed: Math.random() * 0.04 + 0.01,
      twinklePhase:  Math.random() * Math.PI * 2,
      opacity:       Math.random() * 0.7 + 0.3,
      baseOpacity:   0,
      vx: (Math.random() - 0.5) * speed * 0.3,
      vy: (Math.random() - 0.5) * speed * 0.1,
    }))
    stars.forEach(s => { s.baseOpacity = s.opacity })

    // ── Shooting stars pool
    const shooters = []
    const spawnShooter = () => {
      if (!shootingStars) return
      shooters.push({
        x:     Math.random() * canvas.width,
        y:     Math.random() * canvas.height * 0.5,
        len:   Math.random() * 150 + 80,
        speed: Math.random() * 8 + 5,
        angle: Math.PI / 5 + Math.random() * 0.3,
        life:  1,
        decay: Math.random() * 0.015 + 0.01,
      })
    }
    setInterval(spawnShooter, 2400)

    let t = 0
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      t += 0.016

      // Draw stars
      stars.forEach(s => {
        s.twinklePhase += s.twinkleSpeed
        const twinkle = (Math.sin(s.twinklePhase) + 1) / 2
        const alpha = s.baseOpacity * (0.4 + 0.6 * twinkle)

        // Parallax drift
        s.x += s.vx
        s.y += s.vy
        if (s.x < 0) s.x = canvas.width
        if (s.x > canvas.width) s.x = 0
        if (s.y < 0) s.y = canvas.height
        if (s.y > canvas.height) s.y = 0

        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)

        // Glow for larger stars
        if (s.r > 1.2) {
          const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3)
          grad.addColorStop(0, `rgba(180,230,255,${alpha})`)
          grad.addColorStop(0.5, `rgba(100,200,255,${alpha * 0.3})`)
          grad.addColorStop(1, 'transparent')
          ctx.fillStyle = grad
          ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2)
        } else {
          ctx.fillStyle = `rgba(255,255,255,${alpha})`
        }
        ctx.fill()
      })

      // Draw shooting stars
      for (let i = shooters.length - 1; i >= 0; i--) {
        const sh = shooters[i]
        sh.x += Math.cos(sh.angle) * sh.speed
        sh.y += Math.sin(sh.angle) * sh.speed
        sh.life -= sh.decay

        if (sh.life <= 0) { shooters.splice(i, 1); continue }

        const tailX = sh.x - Math.cos(sh.angle) * sh.len * sh.life
        const tailY = sh.y - Math.sin(sh.angle) * sh.len * sh.life
        const grad = ctx.createLinearGradient(tailX, tailY, sh.x, sh.y)
        grad.addColorStop(0, 'transparent')
        grad.addColorStop(0.7, `rgba(0,245,255,${sh.life * 0.4})`)
        grad.addColorStop(1, `rgba(255,255,255,${sh.life * 0.9})`)

        ctx.beginPath()
        ctx.moveTo(tailX, tailY)
        ctx.lineTo(sh.x, sh.y)
        ctx.strokeStyle = grad
        ctx.lineWidth = sh.life * 2
        ctx.stroke()

        // Head glow
        ctx.beginPath()
        ctx.arc(sh.x, sh.y, sh.life * 2.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${sh.life * 0.8})`
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [count, speed, color, shootingStars])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}

export default StarField
