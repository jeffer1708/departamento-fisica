import { useEffect, useRef } from 'react'

const CONFIG = {
  areaPerParticle: 9000, // px² por partícula (menor = más densidad)
  maxParticles: 150,
  speed: 0.28,
  linkDistance: 130,
  mouseRadius: 170,
  rgb: '196, 186, 255',
}

export default function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mouse = { x: null, y: null }
    let particles = []
    let width = 0
    let height = 0
    let frame = 0

    const createParticles = () => {
      const count = Math.min(
        CONFIG.maxParticles,
        Math.round((width * height) / CONFIG.areaPerParticle),
      )
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * CONFIG.speed * 2,
        vy: (Math.random() - 0.5) * CONFIG.speed * 2,
        r: Math.random() * 1.4 + 0.8,
      }))
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createParticles()
      draw()
    }

    const step = () => {
      for (const p of particles) {
        if (mouse.x !== null) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < CONFIG.mouseRadius && dist > 0) {
            const force = (1 - dist / CONFIG.mouseRadius) * 0.6
            p.x += (dx / dist) * force
            p.y += (dy / dist) * force
          }
        }
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.lineWidth = 1

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < CONFIG.linkDistance) {
            ctx.strokeStyle = `rgba(${CONFIG.rgb}, ${(1 - dist / CONFIG.linkDistance) * 0.45})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }

        if (mouse.x !== null) {
          const dist = Math.hypot(a.x - mouse.x, a.y - mouse.y)
          if (dist < CONFIG.mouseRadius) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / CONFIG.mouseRadius) * 0.6})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }

        ctx.fillStyle = `rgba(${CONFIG.rgb}, 0.9)`
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      step()
      draw()
      frame = requestAnimationFrame(loop)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      if (!motion.matches && !document.hidden) frame = requestAnimationFrame(loop)
    }

    const onPointerMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onPointerLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    resize()
    start()

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove)
    document.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', start)
    motion.addEventListener('change', start)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', start)
      motion.removeEventListener('change', start)
    }
  }, [])

  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />
}
