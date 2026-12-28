import { useEffect, useRef } from 'react'

function NetworkBackground({ themeColor = '#22D3EE' }) {
  const canvasRef = useRef(null)
  const colorRef = useRef(themeColor)
  const redrawRef = useRef(null)

  // Actualizar el color sin reiniciar la animación
  useEffect(() => {
    colorRef.current = themeColor
    redrawRef.current?.()
  }, [themeColor])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    if (!ctx) return

    let animationId
    let width = 0
    let height = 0

    const motion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    // Configuración de conexiones
    const maxConnections = 2
    const fadeDuration = 800

    let connections = []
    let nextConnectionTime = 0

    // Generar nodos
    function generateNodes() {
      const isMobile = canvas.clientWidth < 768
      const totalNodes = isMobile ? 18 : 40

      const nodes = []

      for (let i = 0; i < totalNodes; i++) {
        const isLeft = i % 2 === 0

        const lateralSpace = isMobile ? 0.10 : 0.20

        const distanceFromEdge =
          0.025 + Math.random() * (lateralSpace - 0.025)

        const x = isLeft
          ? distanceFromEdge
          : 1 - distanceFromEdge

        const y = 0.12 + Math.random() * 0.86

        nodes.push({
          x,
          y,
          radius: 1 + Math.random() * 1.8,
          speedX: 0.3 + Math.random() * 0.4,
          speedY: 0.2 + Math.random() * 0.4,
          phaseX: Math.random() * Math.PI * 2,
          phaseY: Math.random() * Math.PI * 2,
          currentX: 0,
          currentY: 0,
          availableAt: 0,
        })
      }

      return nodes
    }

    let nodes = generateNodes()

    // Ajustar resolución del Canvas
    function resizeCanvas() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)

      width = canvas.clientWidth
      height = canvas.clientHeight

      canvas.width = width * ratio
      canvas.height = height * ratio

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    // Actualizar posiciones de los nodos
    function updateNodes(time) {
      const seconds = time / 1000

      const movement = motion.matches
        ? 0
        : width < 768 ? 5 : 18

      nodes.forEach(node => {
        const offsetX =
          Math.sin(seconds * node.speedX + node.phaseX)
          * movement

        const offsetY =
          Math.cos(seconds * node.speedY + node.phaseY)
          * movement

        node.currentX = node.x * width + offsetX
        node.currentY = node.y * height + offsetY
      })
    }

    // Calcular distancia entre dos nodos
    function getDistance(a, b) {
      return Math.hypot(
        a.currentX - b.currentX,
        a.currentY - b.currentY
      )
    }

    // Contar conexiones activas de un nodo
    function countConnections(node) {
      return connections.filter(connection =>
        connection.a === node || connection.b === node
      ).length
    }

    // Crear una conexión aleatoria
    function createConnection(time) {
      const maxDistance = width < 768 ? 130 : 220

      const candidates = []

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]

        if (a.availableAt > time) continue
        if (countConnections(a) >= maxConnections) continue

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]

          if (b.availableAt > time) continue
          if (countConnections(b) >= maxConnections) continue

          const distance = getDistance(a, b)

          if (distance > maxDistance) continue

          const alreadyConnected = connections.some(
            connection =>
              connection.a === a && connection.b === b
          )

          if (alreadyConnected) continue

          candidates.push({ a, b })
        }
      }

      if (candidates.length === 0) return

      const selected = candidates[
        Math.floor(Math.random() * candidates.length)
      ]

      connections.push({
        a: selected.a,
        b: selected.b,
        startTime: time,
        duration: 2000 + Math.random() * 3000,
      })
    }

    // Actualizar conexiones y eliminar las expiradas
    function updateConnections(time) {
      connections = connections.filter(connection => {
        const age = time - connection.startTime

        if (age >= connection.duration) {
          connection.a.availableAt =
            time + 500 + Math.random() * 1500

          connection.b.availableAt =
            time + 500 + Math.random() * 1500

          return false
        }

        return true
      })

      if (time >= nextConnectionTime) {
        createConnection(time)

        nextConnectionTime =
          time + 150 + Math.random() * 250
      }
    }

    // Dibujar las conexiones
    function drawConnections(time) {
      const maxDistance = width < 768 ? 130 : 220

      ctx.shadowBlur = 0

      connections.forEach(connection => {
        const { a, b, startTime, duration } = connection

        const age = time - startTime
        const distance = getDistance(a, b)

        const fadeIn = Math.min(age / fadeDuration, 1)

        const fadeOut = Math.min(
          (duration - age) / fadeDuration,
          1
        )

        const visibility = motion.matches
          ? 1
          : Math.max(0, Math.min(fadeIn, fadeOut))

        const proximity = Math.max(
          0,
          1 - distance / maxDistance
        )

        const opacity = visibility * proximity * 0.55

        ctx.beginPath()

        ctx.moveTo(a.currentX, a.currentY)
        ctx.lineTo(b.currentX, b.currentY)

        ctx.strokeStyle = colorRef.current
        ctx.globalAlpha = opacity
        ctx.lineWidth = 1

        ctx.stroke()

        ctx.globalAlpha = 1
      })
    }

    // Dibujar los nodos
    function drawNodes() {
      ctx.fillStyle = colorRef.current
      ctx.shadowColor = colorRef.current
      ctx.shadowBlur = 10

      nodes.forEach(node => {
        ctx.beginPath()

        ctx.arc(
          node.currentX,
          node.currentY,
          node.radius,
          0,
          Math.PI * 2
        )

        ctx.fill()
      })

      ctx.shadowBlur = 0
    }

    // Dibujar toda la escena
    function drawNetwork(time) {
      ctx.clearRect(0, 0, width, height)

      updateNodes(time)

      if (!motion.matches) {
        updateConnections(time)
      }

      drawConnections(time)
      drawNodes()
    }

    // Bucle de animación
    function animate(time) {
      drawNetwork(time)
      animationId = requestAnimationFrame(animate)
    }

    // Inicializar la red
    function startAnimation() {
      cancelAnimationFrame(animationId)

      const time = performance.now()

      connections = []

      nodes.forEach(node => {
        node.availableAt = 0
      })

      updateNodes(time)

      // Conexiones iniciales
      const initialConnections = width < 768 ? 4 : 10

      for (let i = 0; i < initialConnections; i++) {
        createConnection(time)
      }

      connections.forEach(connection => {
        connection.startTime -= Math.random() * 1500
      })

      nextConnectionTime = time + 300

      if (motion.matches) {
        drawNetwork(time)
      } else {
        animationId = requestAnimationFrame(animate)
      }
    }

    // Detectar cambios de resolución
    let wasMobile = canvas.clientWidth < 768

    const observer = new ResizeObserver(() => {
      resizeCanvas()

      const isMobile = width < 768

      if (isMobile !== wasMobile) {
        nodes = generateNodes()
        wasMobile = isMobile

        startAnimation()
      } else if (motion.matches) {
        drawNetwork(performance.now())
      }
    })

    resizeCanvas()
    observer.observe(canvas)

    motion.addEventListener('change', startAnimation)

    startAnimation()
    redrawRef.current = () => {
      if (motion.matches) {
        drawNetwork(performance.now())
      }
    }

    // Limpieza de recursos
    return () => {
      cancelAnimationFrame(animationId)
      observer.disconnect()
      motion.removeEventListener('change', startAnimation)
      redrawRef.current = null
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  )
}

export default NetworkBackground