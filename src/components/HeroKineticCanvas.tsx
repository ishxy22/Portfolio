import { useEffect, useRef, type MutableRefObject } from 'react'

export interface Shockwave {
  x: number
  y: number
  startTime: number
}

interface HeroKineticCanvasProps {
  pointerRef: MutableRefObject<{ x: number; y: number; active: boolean }>
  shockwavesRef: MutableRefObject<Shockwave[]>
}

interface HalftoneDot {
  baseX: number
  baseY: number
  ox: number
  oy: number
  vx: number
  vy: number
  r: number
  vr: number
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function lerpColorRgb(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): [number, number, number] {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ]
}

const CREAM: [number, number, number] = [250, 244, 235] // #FAF4EB
const MARIGOLD: [number, number, number] = [244, 185, 66] // #F4B942
const COBALT: [number, number, number] = [35, 71, 240] // #2347F0

const SPACING = 30
const BASE_RADIUS = 1.8
const MAX_RADIUS = 6.5
const MAGNET_RADIUS = 150
const WAVE_SPEED = 640 // px/sec
const WAVE_BAND = 74 // px thickness
const WAVE_MAX_LIFE = 1.65 // sec

export function HeroKineticCanvas({
  pointerRef,
  shockwavesRef,
}: HeroKineticCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dots: HalftoneDot[] = []
    let rafId = 0

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      dots = []
      const cols = Math.floor(width / SPACING) + 2
      const rows = Math.floor(height / SPACING) + 2
      const offsetX = (width - (cols - 1) * SPACING) / 2
      const offsetY = (height - (rows - 1) * SPACING) / 2

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({
            baseX: offsetX + c * SPACING,
            baseY: offsetY + r * SPACING,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            r: BASE_RADIUS,
            vr: 0,
          })
        }
      }
    }

    buildGrid()
    const resizeObserver = new ResizeObserver(() => buildGrid())
    resizeObserver.observe(canvas)

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderFrame = (nowMs: number) => {
      ctx.clearRect(0, 0, width, height)

      // Prune expired shockwaves
      const activeWaves = shockwavesRef.current.filter(
        (w) => (nowMs - w.startTime) / 1000 < WAVE_MAX_LIFE
      )
      shockwavesRef.current = activeWaves

      // Subtle expanding crisp shockwave ring strokes
      for (let w = 0; w < activeWaves.length; w++) {
        const wave = activeWaves[w]
        const age = (nowMs - wave.startTime) / 1000
        const ringRadius = age * WAVE_SPEED
        const fade = Math.max(0, 1 - age / WAVE_MAX_LIFE)

        ctx.beginPath()
        ctx.arc(wave.x, wave.y, ringRadius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(250, 244, 235, ${(fade * 0.28).toFixed(3)})`
        ctx.lineWidth = 2 * fade + 0.5
        ctx.stroke()
      }

      const pointer = pointerRef.current

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i]
        let targetOx = 0
        let targetOy = 0
        let targetR = BASE_RADIUS
        let colorT = 0 // 0 = cream, 0.5 = marigold, 1 = cobalt
        let alpha = 0.22
        let waveBoost = 0

        // Magnetic repulsion & swelling near cursor
        if (!prefersReducedMotion && pointer.active) {
          const dx = dot.baseX - pointer.x
          const dy = dot.baseY - pointer.y
          const dist = Math.hypot(dx, dy)

          if (dist < MAGNET_RADIUS) {
            const strength = 1 - dist / MAGNET_RADIUS
            const eased = strength * strength * (3 - 2 * strength)
            const invDist = dist > 0.001 ? 1 / dist : 0
            const push = eased * 18

            targetOx += dx * invDist * push
            targetOy += dy * invDist * push
            targetR = Math.max(targetR, lerp(BASE_RADIUS, MAX_RADIUS, eased))
            colorT = Math.max(colorT, eased)
            alpha = Math.max(alpha, lerp(0.22, 0.94, eased))
          }
        }

        // Click radial shockwave ripple across the dot grid
        if (!prefersReducedMotion) {
          for (let w = 0; w < activeWaves.length; w++) {
            const wave = activeWaves[w]
            const age = (nowMs - wave.startTime) / 1000
            const ringRadius = age * WAVE_SPEED
            const fade = Math.max(0, 1 - age / WAVE_MAX_LIFE)

            const dx = dot.baseX - wave.x
            const dy = dot.baseY - wave.y
            const dist = Math.hypot(dx, dy)
            const bandDist = Math.abs(dist - ringRadius)

            if (bandDist < WAVE_BAND) {
              const bandT = (1 - bandDist / WAVE_BAND) * fade
              const invDist = dist > 0.001 ? 1 / dist : 0
              targetOx += dx * invDist * bandT * 14
              targetOy += dy * invDist * bandT * 14
              waveBoost = Math.max(waveBoost, bandT)
              targetR = Math.max(targetR, BASE_RADIUS + bandT * 4.4)
              alpha = Math.max(alpha, lerp(0.22, 0.95, bandT))
            }
          }
        }

        // Smooth elastic spring interpolation back to resting grid
        const springK = 0.12
        const damp = 0.72
        dot.vx = (dot.vx + (targetOx - dot.ox) * springK) * damp
        dot.vy = (dot.vy + (targetOy - dot.oy) * springK) * damp
        dot.ox += dot.vx
        dot.oy += dot.vy

        dot.vr = (dot.vr + (targetR - dot.r) * 0.16) * 0.7
        dot.r = Math.max(0.8, dot.r + dot.vr)

        // Color blend: Cream -> Marigold (mid) -> Cobalt (peak)
        let rgb = CREAM
        if (waveBoost > 0.05 && waveBoost >= colorT) {
          rgb = lerpColorRgb(CREAM, COBALT, Math.min(1, waveBoost * 1.15))
        } else if (colorT > 0.02) {
          if (colorT < 0.58) {
            rgb = lerpColorRgb(CREAM, MARIGOLD, colorT / 0.58)
          } else {
            rgb = lerpColorRgb(MARIGOLD, COBALT, (colorT - 0.58) / 0.42)
          }
        }

        ctx.beginPath()
        ctx.arc(dot.baseX + dot.ox, dot.baseY + dot.oy, dot.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`
        ctx.fill()
      }

      rafId = requestAnimationFrame(renderFrame)
    }

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
    }
  }, [pointerRef, shockwavesRef])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
