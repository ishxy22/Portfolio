import { useEffect, useRef, type RefObject } from 'react'
import type { Shockwave } from './HeroKineticCanvas'

interface RippleNameProps {
  lines: string[]
  heroRef: RefObject<HTMLElement | null>
  pointerRef: RefObject<{ x: number; y: number; active: boolean }>
  shockwavesRef: RefObject<Shockwave[]>
}

interface LetterState {
  cx: number
  cy: number
  scale: number
  tx: number
  ty: number
  shadow: number
}

const MAGNET_RADIUS = 155
const MAX_SCALE = 1.34
const MAX_LIFT_Y = -10
const MAX_PUSH_X = 8
const WAVE_SPEED = 640
const WAVE_MAX_LIFE = 1.65
const WAVE_TEXT_BAND = 55

export function RippleName({
  lines,
  heroRef,
  pointerRef,
  shockwavesRef,
}: RippleNameProps) {
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([])
  const statesRef = useRef<LetterState[]>([])

  // Pre-compute flat character map for indexing
  const flatChars = lines.flatMap((line, lineIdx) =>
    Array.from(line).map((char, charIdx) => ({
      char,
      lineIdx,
      charIdx,
    }))
  )

  useEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl) return

    const total = spanRefs.current.length
    statesRef.current = Array.from({ length: total }, () => ({
      cx: 0,
      cy: 0,
      scale: 1,
      tx: 0,
      ty: 0,
      shadow: 0,
    }))

    const measureCenters = () => {
      const heroRect = heroEl.getBoundingClientRect()
      if (heroRect.width === 0 || heroRect.height === 0) return

      for (let i = 0; i < total; i++) {
        const el = spanRefs.current[i]
        const st = statesRef.current[i]
        if (!el || !st) continue

        // Remove transform momentarily only during explicit resize/font measure
        const prev = el.style.transform
        el.style.transform = 'none'
        const r = el.getBoundingClientRect()
        st.cx = r.left - heroRect.left + r.width / 2
        st.cy = r.top - heroRect.top + r.height / 2
        el.style.transform = prev
      }
    }

    measureCenters()
    const ro = new ResizeObserver(() => measureCenters())
    ro.observe(heroEl)

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => measureCenters())
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId = 0
    let lastHeroW = heroEl.getBoundingClientRect().width

    const tick = (nowMs: number) => {
      if (!prefersReducedMotion) {
        const currHeroW = heroEl.getBoundingClientRect().width
        if (Math.abs(currHeroW - lastHeroW) > 1) {
          lastHeroW = currHeroW
          measureCenters()
        }

        const pointer = pointerRef.current
        const waves = shockwavesRef.current

        for (let i = 0; i < total; i++) {
          const el = spanRefs.current[i]
          const st = statesRef.current[i]
          if (!el || !st) continue

          let targetScale = 1
          let targetTx = 0
          let targetTy = 0
          let targetShadow = 0

          // 1. Cursor proximity cosine lens wave (radius: 155px)
          if (pointer.active) {
            const dx = st.cx - pointer.x
            const dy = st.cy - pointer.y
            const dist = Math.hypot(dx, dy)

            if (dist < MAGNET_RADIUS) {
              const t = 0.5 * (1 + Math.cos(Math.PI * (dist / MAGNET_RADIUS)))
              targetScale = Math.max(targetScale, 1 + t * (MAX_SCALE - 1))
              targetTy = Math.min(targetTy, t * MAX_LIFT_Y)
              // Horizontal breathing push away from cursor center
              const pushNorm = dist > 1 ? dx / Math.max(dist, 28) : 0
              targetTx += pushNorm * t * MAX_PUSH_X
              targetShadow = Math.max(targetShadow, t)
            }
          }

          // 2. Synced click shockwave rings passing through each letter
          for (let w = 0; w < waves.length; w++) {
            const wave = waves[w]
            const age = (nowMs - wave.startTime) / 1000
            if (age < 0 || age >= WAVE_MAX_LIFE) continue

            const waveRadius = age * WAVE_SPEED
            const fade = Math.max(0, 1 - age / WAVE_MAX_LIFE)
            const distW = Math.hypot(st.cx - wave.x, st.cy - wave.y)
            const bandDist = Math.abs(distW - waveRadius)

            if (bandDist < WAVE_TEXT_BAND) {
              const wt = Math.cos((bandDist / WAVE_TEXT_BAND) * (Math.PI / 2)) * fade
              targetScale = Math.max(targetScale, 1 + wt * 0.25)
              targetTy = Math.min(targetTy, -wt * 12)
              targetShadow = Math.max(targetShadow, wt)
            }
          }

          // Smooth lerp/spring easing per frame
          st.scale += (targetScale - st.scale) * 0.18
          st.tx += (targetTx - st.tx) * 0.16
          st.ty += (targetTy - st.ty) * 0.18
          st.shadow += (targetShadow - st.shadow) * 0.18

          // Snap tiny noise to exact rest state
          if (
            Math.abs(st.scale - 1) < 0.002 &&
            Math.abs(st.tx) < 0.05 &&
            Math.abs(st.ty) < 0.05 &&
            st.shadow < 0.01
          ) {
            st.scale = 1
            st.tx = 0
            st.ty = 0
            st.shadow = 0
            el.style.transform = ''
            el.style.textShadow = 'none'
          } else {
            el.style.transform = `translate3d(${st.tx.toFixed(2)}px, ${st.ty.toFixed(
              2
            )}px, 0) scale(${st.scale.toFixed(3)})`
            el.style.textShadow = `3px 3px 0px rgba(250, 244, 235, ${st.shadow.toFixed(
              3
            )})`
          }
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [heroRef, pointerRef, shockwavesRef, flatChars.length])

  let cursor = 0

  return (
    <h1
      aria-label={lines.join(' ')}
      className="overflow-visible text-[clamp(3.6rem,9.8vw,6.8rem)] leading-[0.9] font-extrabold tracking-[-0.025em] text-[#141414] uppercase"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {lines.map((line, lineIdx) => (
        <span
          key={`line-${lineIdx}`}
          aria-hidden="true"
          className="flex flex-nowrap overflow-visible"
        >
          {Array.from(line).map((char, charIdx) => {
            const flatIndex = cursor++
            return (
              <span
                key={`${lineIdx}-${charIdx}`}
                ref={(el) => {
                  spanRefs.current[flatIndex] = el
                }}
                className="inline-block origin-center will-change-transform select-none"
              >
                {char}
              </span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}
