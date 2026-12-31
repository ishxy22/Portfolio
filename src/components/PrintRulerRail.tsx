import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

interface RulerStop {
  id: string
  num: string
  label: string
}

const RULER_STOPS: RulerStop[] = [
  { id: 'hero', num: '00', label: 'Hero' },
  { id: 'about', num: '01', label: 'About' },
  { id: 'building', num: '02', label: 'Building' },
  { id: 'experience', num: '03', label: 'Experience' },
  { id: 'projects', num: '04', label: 'Projects' },
  { id: 'papers', num: '05', label: 'Papers' },
  { id: 'achievements', num: '06', label: 'Achievements' },
  { id: 'github', num: '07', label: 'Activity' },
  { id: 'contact', num: '08', label: 'Contact' },
]

export function PrintRulerRail() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.25,
  })
  const needleTop = useTransform(smoothProgress, [0, 1], ['0%', '100%'])

  const [percent, setPercent] = useState(0)
  const [activeId, setActiveId] = useState('hero')

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      setPercent(Math.round(Math.max(0, Math.min(1, v)) * 100))
    })

    const handleScroll = () => {
      const probeY = window.innerHeight * 0.38
      let current = RULER_STOPS[0].id
      if (window.scrollY > window.innerHeight * 0.45) {
        for (const stop of RULER_STOPS) {
          if (stop.id === 'hero') continue
          const el = document.getElementById(stop.id)
          if (el && el.getBoundingClientRect().top <= probeY) {
            current = stop.id
          }
        }
      }
      setActiveId(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      unsub()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [scrollYProgress])

  const jumpTo = (id: string) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <aside
      aria-label="Section scroll ruler"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 lg:flex"
    >
      {/* Tiny Space Mono Percentage Readout */}
      <div
        className="rounded-md border-[1.5px] border-[#141414] bg-[#FAF4EB] px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-[#141414] shadow-[2px_2px_0px_#141414]"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        {String(percent).padStart(2, '0')}%
      </div>

      {/* Vertical Architectural Scale Spine */}
      <div className="relative flex h-[288px] w-7 flex-col items-center justify-between rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB]/92 py-3 shadow-[3px_3px_0px_#141414] backdrop-blur-sm">
        {/* Spine hairline + subtle architectural tick marks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-3 left-1/2 w-[1.5px] -translate-x-1/2 bg-[#141414]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-3 right-1 w-1.5 opacity-35"
          style={{
            backgroundImage:
              'repeating-linear-gradient(180deg, #141414 0px, #141414 1px, transparent 1px, transparent 11px)',
          }}
        />

        {/* Live Burnt Orange Sliding Needle */}
        <div className="pointer-events-none absolute inset-y-3 left-0 right-0">
          <motion.div
            style={{ top: needleTop }}
            className="absolute -left-[5px] h-[3px] w-4 -translate-y-1/2 rounded-full border border-[#141414] bg-[#D5360C]"
          />
        </div>

        {/* 9 Clickable Numbered Stops (00 -> 08) */}
        {RULER_STOPS.map((stop) => {
          const isActive = activeId === stop.id
          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => jumpTo(stop.id)}
              aria-label={`Jump to ${stop.num} ${stop.label}`}
              className="group relative z-10 flex h-4 w-4 items-center justify-center focus:outline-none"
            >
              <span
                className={`block rounded-full border border-[#141414] transition-all duration-150 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-[#D5360C]'
                    : 'h-1.5 w-1.5 bg-[#FAF4EB] group-hover:scale-125 group-hover:bg-[#2347F0]'
                }`}
              />

              {/* Crisp Ink-bordered tooltip on hover */}
              <span
                className="pointer-events-none absolute right-7 inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-[#141414] bg-[#FAF4EB] px-2 py-0.5 text-[10px] font-bold whitespace-nowrap text-[#141414] opacity-0 shadow-[2px_2px_0px_#141414] transition-opacity duration-150 group-hover:opacity-100"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span className="text-[#D5360C]">{stop.num}</span>
                <span>{stop.label}</span>
              </span>
            </button>
          )
        })}
      </div>
    </aside>
  )
}
