"use client"

import { useEffect, useRef, useState } from "react"

interface Bubble {
  id: number
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  shimmer: number
  shimmerSpeed: number
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const bubblesRef = useRef<Bubble[]>([])
  const animationFrameRef = useRef<number>()
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Create bubbles - bigger and more realistic
    const bubbleCount = 15
    bubblesRef.current = Array.from({ length: bubbleCount }, (_, i) => ({
      id: i,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 40 + 20, // Bigger bubbles: 20-60px
      speedX: (Math.random() - 0.5) * 0.8,
      speedY: (Math.random() - 0.5) * 0.8,
      opacity: Math.random() * 0.3 + 0.1,
      shimmer: Math.random() * Math.PI * 2,
      shimmerSpeed: Math.random() * 0.02 + 0.01,
    }))

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener("mousemove", handleMouseMove)
    }

    // Draw realistic bubble
    const drawBubble = (
      ctx: CanvasRenderingContext2D,
      bubble: Bubble,
      time: number
    ) => {
      const { x, y, size, opacity, shimmer } = bubble

      ctx.save()

      // Outer glow
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size)
      gradient.addColorStop(0, `rgba(59, 130, 246, ${opacity * 0.3})`)
      gradient.addColorStop(0.7, `rgba(147, 197, 253, ${opacity * 0.2})`)
      gradient.addColorStop(1, `rgba(59, 130, 246, 0)`)

      // Main bubble circle
      ctx.beginPath()
      ctx.arc(x, y, size, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.fill()

      // Bubble border (thin, semi-transparent)
      ctx.strokeStyle = `rgba(59, 130, 246, ${opacity * 0.4})`
      ctx.lineWidth = 1
      ctx.stroke()

      // Shimmer effect (moving highlight)
      const shimmerX = x + Math.cos(shimmer + time) * (size * 0.3)
      const shimmerY = y - size * 0.4 + Math.sin(shimmer + time) * (size * 0.2)

      const highlightGradient = ctx.createRadialGradient(
        shimmerX,
        shimmerY,
        0,
        shimmerX,
        shimmerY,
        size * 0.6
      )
      highlightGradient.addColorStop(0, `rgba(255, 255, 255, ${opacity * 0.6})`)
      highlightGradient.addColorStop(0.3, `rgba(255, 255, 255, ${opacity * 0.3})`)
      highlightGradient.addColorStop(1, "rgba(255, 255, 255, 0)")

      ctx.beginPath()
      ctx.arc(shimmerX, shimmerY, size * 0.4, 0, Math.PI * 2)
      ctx.fillStyle = highlightGradient
      ctx.fill()

      // Top highlight (small bright spot)
      const topHighlightX = x - size * 0.3
      const topHighlightY = y - size * 0.3
      const topHighlightGradient = ctx.createRadialGradient(
        topHighlightX,
        topHighlightY,
        0,
        topHighlightX,
        topHighlightY,
        size * 0.2
      )
      topHighlightGradient.addColorStop(0, `rgba(255, 255, 255, ${opacity * 0.8})`)
      topHighlightGradient.addColorStop(1, "rgba(255, 255, 255, 0)")

      ctx.beginPath()
      ctx.arc(topHighlightX, topHighlightY, size * 0.15, 0, Math.PI * 2)
      ctx.fillStyle = topHighlightGradient
      ctx.fill()

      // Bottom reflection
      const bottomReflectionGradient = ctx.createRadialGradient(
        x,
        y + size * 0.5,
        0,
        x,
        y + size * 0.5,
        size * 0.3
      )
      bottomReflectionGradient.addColorStop(
        0,
        `rgba(59, 130, 246, ${opacity * 0.2})`
      )
      bottomReflectionGradient.addColorStop(1, "rgba(59, 130, 246, 0)")

      ctx.beginPath()
      ctx.arc(x, y + size * 0.4, size * 0.25, 0, Math.PI * 2)
      ctx.fillStyle = bottomReflectionGradient
      ctx.fill()

      ctx.restore()
    }

    // Animation loop
    const animate = () => {
      timeRef.current += 0.01
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      bubblesRef.current.forEach((bubble) => {
        // Update position
        bubble.x += bubble.speedX
        bubble.y += bubble.speedY

        // Update shimmer
        bubble.shimmer += bubble.shimmerSpeed

        // Mouse interaction - bubbles move away from mouse
        const dx = mousePos.x - bubble.x
        const dy = mousePos.y - bubble.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        const maxDistance = 150

        if (distance < maxDistance && distance > 0) {
          const force = (maxDistance - distance) / maxDistance
          bubble.x -= (dx / distance) * force * 3
          bubble.y -= (dy / distance) * force * 3
        }

        // Wrap around edges
        if (bubble.x < -bubble.size) bubble.x = canvas.width + bubble.size
        if (bubble.x > canvas.width + bubble.size) bubble.x = -bubble.size
        if (bubble.y < -bubble.size) bubble.y = canvas.height + bubble.size
        if (bubble.y > canvas.height + bubble.size) bubble.y = -bubble.size

        // Draw bubble
        drawBubble(ctx, bubble, timeRef.current)
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove)
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [mousePos])

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />
    </div>
  )
}

