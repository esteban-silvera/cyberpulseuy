import { useEffect, useRef } from 'react'

function PulseLine({
  reverse = false,
  themeColor = '#22D3EE'
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    if (!ctx) return

    let animationId
    let width = 0
    let height = 0

    const duration = 4000
    const motion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    // Configurar el tamaño del Canvas
    function resizeCanvas() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)

      width = canvas.clientWidth
      height = canvas.clientHeight

      canvas.width = width * ratio
      canvas.height = height * ratio

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    // Generar la forma del electrocardiograma
    function heartbeat(x) {
      function wave(center, spread, amplitude) {
        const distance = (x - center) / spread
        return amplitude * Math.exp(-(distance ** 2))
      }

      return (
        wave(0.34, 0.035, 0.12) -
        wave(0.44, 0.018, 0.25) +
        wave(0.48, 0.016, 1) -
        wave(0.53, 0.020, 0.72) +
        wave(0.59, 0.025, 0.28) +
        wave(0.70, 0.045, 0.12)
      )
    }

    // Dibujar cada fotograma
    function draw(time) {
      if (!width || !height) return

      ctx.clearRect(0, 0, width, height)

      const centerY = height / 2
      const amplitude = height * 0.40

      const reduced = motion.matches
      const progress = (time % duration) / duration

      // El impulso comienza y termina fuera del Canvas
      const head = progress * 1.45 - 0.05

      // Variación suave entre latidos
      const cycle = Math.floor(time / duration)
      const variation = 0.94 + Math.sin(cycle * 2.3) * 0.06

      // Calcular la altura de cada punto
      function getY(x) {
        if (reduced) {
          return centerY - heartbeat(x) * amplitude
        }

        const age = head - x

        // La señal aún no llegó a este punto
        if (age < 0) return centerY

        // El latido vuelve suavemente al reposo
        const decay = Math.max(0, 1 - age / 0.38)

        return centerY -
          heartbeat(x) * amplitude * variation * decay
      }

      // Línea base permanente
      ctx.beginPath()
      ctx.moveTo(0, centerY)
      ctx.lineTo(width, centerY)
      ctx.strokeStyle = `${themeColor}33`
      ctx.lineWidth = 1.5
      ctx.stroke()

      // Determinar el recorrido visible
      const start = reduced ? 0 : Math.max(0, head - 0.38)
      const end = reduced ? 1 : Math.min(1, head)

      if (end > start) {
        const gradient = ctx.createLinearGradient(
          (head - 0.38) * width,
          0,
          head * width,
          0
        )

        gradient.addColorStop(0, `${themeColor}00`)
        gradient.addColorStop(0.45, `${themeColor}8C`)
        gradient.addColorStop(1, themeColor)

        ctx.beginPath()
        ctx.moveTo(start * width, getY(start))

        for (let px = start * width; px < end * width; px++) {
          const x = px / width
          ctx.lineTo(px, getY(x))
        }

        ctx.lineTo(end * width, getY(end))

        ctx.strokeStyle = reduced ? themeColor : gradient
        ctx.lineWidth = width < 150 ? 1.5 : 2.5
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'

        ctx.shadowColor = themeColor
        ctx.shadowBlur = 8
        ctx.stroke()
        ctx.shadowBlur = 0
      }

      // Punto luminoso que dibuja la señal
      if (!reduced && head >= 0 && head <= 1) {
        const x = head * width
        const y = getY(head)

        ctx.beginPath()
        ctx.arc(x, y, width < 150 ? 1.8 : 3, 0, Math.PI * 2)

        ctx.fillStyle = '#FFFFFF'
        ctx.shadowColor = themeColor
        ctx.shadowBlur = 14

        ctx.fill()
        ctx.shadowBlur = 0
      }
    }

    // Bucle de animación
    function animate(time) {
      draw(time)
      animationId = requestAnimationFrame(animate)
    }

    function startAnimation() {
      cancelAnimationFrame(animationId)

      if (motion.matches) {
        draw(0)
      } else {
        animationId = requestAnimationFrame(animate)
      }
    }

    // Adaptar el Canvas a cambios de tamaño
    const observer = new ResizeObserver(() => {
      resizeCanvas()

      if (motion.matches) {
        draw(0)
      }
    })

    resizeCanvas()
    observer.observe(canvas)
    motion.addEventListener('change', startAnimation)

    startAnimation()

    // Limpieza del componente
    return () => {
      cancelAnimationFrame(animationId)
      observer.disconnect()
      motion.removeEventListener('change', startAnimation)
    }
  }, [themeColor])

  return (
    <canvas
      ref={canvasRef}
      className={`pulse-canvas ${reverse ? 'pulse-reverse' : ''}`}
      aria-hidden="true"
    />
  )
}

export default PulseLine