import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { RotateCcw, TrainFront } from 'lucide-react'
import { EXPERIENCE_STATIONS, type MetroStation } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

const STATION_POSITIONS_PCT = [12.5, 37.5, 62.5, 87.5] as const

const HEADER_COLORS: Record<
  MetroStation['accent'],
  { bg: string; text: string; hex: string }
> = {
  marigold: { bg: 'bg-[#F4B942]', text: 'text-[#141414]', hex: '#F4B942' },
  mint: { bg: 'bg-[#1F9D8B]', text: 'text-[#FAF4EB]', hex: '#1F9D8B' },
  cobalt: { bg: 'bg-[#2347F0]', text: 'text-[#FAF4EB]', hex: '#2347F0' },
  orange: { bg: 'bg-[#D5360C]', text: 'text-[#FAF4EB]', hex: '#D5360C' },
}

function MumbaiMetroTrainSvg({ isParked }: { isParked: boolean }) {
  return (
    <div className="relative flex items-end select-none">
      <svg
        viewBox="0 0 180 60"
        className="h-12 w-36 overflow-visible drop-shadow-[0_4px_0_rgba(20,20,20,0.28)] lg:h-13 lg:w-40"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="metro-coach" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FAF4EB" />
            <stop offset="55%" stopColor="#E6E1D6" />
            <stop offset="100%" stopColor="#CBC5B8" />
          </linearGradient>
          <linearGradient id="headlight-beam" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#F4B942" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#F4B942" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Breathing Headlight Beam Cone */}
        <motion.polygon
          points="146,31 206,12 206,54 146,43"
          fill="url(#headlight-beam)"
          animate={
            isParked
              ? { opacity: [0.45, 0.92, 0.45] }
              : { opacity: 0.78 }
          }
          transition={
            isParked
              ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.3 }
          }
        />

        {/* Roof Pantograph */}
        <path
          d="M52 16 L60 7 L70 16 M55 7 H66"
          fill="none"
          stroke="#141414"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Aerodynamic Main Coach Body */}
        <path
          d="M14 22 C14 18, 17 16, 22 16 H124 C138 16, 148 25, 150 38 C150 42, 147 45, 142 45 H18 C15 45, 14 43, 14 40 Z"
          fill="url(#metro-coach)"
          stroke="#141414"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Mumbai Metro Livery Stripes (Electric Cobalt Blue + Burnt Orange) */}
        <path
          d="M15 33 H148.5"
          stroke="#2347F0"
          strokeWidth="4.2"
        />
        <path
          d="M15 38.5 H148.5"
          stroke="#D5360C"
          strokeWidth="3.2"
        />

        {/* Dark Tinted Passenger Windows */}
        <rect x="24" y="21" width="22" height="10" rx="2" fill="#141414" />
        <rect x="52" y="21" width="22" height="10" rx="2" fill="#141414" />
        <rect x="80" y="21" width="22" height="10" rx="2" fill="#141414" />
        <path
          d="M108 21 H124 C131 21, 136 25, 138 31 H108 Z"
          fill="#141414"
        />
        {/* Window Sheen Highlights */}
        <path d="M27 23 L32 29" stroke="#FAF4EB" strokeWidth="1.2" strokeOpacity="0.45" />
        <path d="M55 23 L60 29" stroke="#FAF4EB" strokeWidth="1.2" strokeOpacity="0.45" />
        <path d="M83 23 L88 29" stroke="#FAF4EB" strokeWidth="1.2" strokeOpacity="0.45" />
        <path d="M112 23 L117 29" stroke="#FAF4EB" strokeWidth="1.2" strokeOpacity="0.45" />

        {/* Glowing Front Headlight */}
        <circle cx="144" cy="36.5" r="3" fill="#F4B942" stroke="#141414" strokeWidth="1" />

        {/* Tiny Bogie Wheels */}
        <g>
          <circle cx="38" cy="48" r="5" fill="#141414" />
          <circle cx="38" cy="48" r="2" fill="#FAF4EB" />
          <circle cx="56" cy="48" r="5" fill="#141414" />
          <circle cx="56" cy="48" r="2" fill="#FAF4EB" />
          <circle cx="110" cy="48" r="5" fill="#141414" />
          <circle cx="110" cy="48" r="2" fill="#FAF4EB" />
          <circle cx="128" cy="48" r="5" fill="#141414" />
          <circle cx="128" cy="48" r="2" fill="#FAF4EB" />
        </g>
      </svg>
    </div>
  )
}

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 })

  const [trainPct, setTrainPct] = useState<number>(-12)
  const [activeStationIdx, setActiveStationIdx] = useState<number>(-1)
  const [litStations, setLitStations] = useState<number[]>([])
  const [isArrived, setIsArrived] = useState(false)
  const [isMoving, setIsMoving] = useState(false)

  const timersRef = useRef<number[]>([])
  const hasAutoPlayedRef = useRef(false)

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t))
    timersRef.current = []
  }, [])

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timersRef.current.push(id)
  }, [])

  const runJourney = useCallback(() => {
    clearTimers()
    setIsArrived(false)
    setIsMoving(true)
    setLitStations([])
    setActiveStationIdx(-1)
    setTrainPct(-12)

    // Sequentially glide across STN 01 -> STN 02 -> STN 03 -> STN 04
    const stops = [
      { idx: 0, startAt: 120, arriveAfter: 720 },
      { idx: 1, startAt: 1360, arriveAfter: 1960 },
      { idx: 2, startAt: 2600, arriveAfter: 3200 },
      { idx: 3, startAt: 3840, arriveAfter: 4520 },
    ]

    stops.forEach(({ idx, startAt, arriveAfter }) => {
      schedule(() => {
        setIsMoving(true)
        setTrainPct(STATION_POSITIONS_PCT[idx])
      }, startAt)

      schedule(() => {
        setActiveStationIdx(idx)
        setLitStations((prev) => (prev.includes(idx) ? prev : [...prev, idx]))
        setIsMoving(false)
        if (idx === EXPERIENCE_STATIONS.length - 1) {
          setIsArrived(true)
        }
      }, arriveAfter)
    })
  }, [clearTimers, schedule])

  useEffect(() => {
    if (isInView && !hasAutoPlayedRef.current) {
      hasAutoPlayedRef.current = true
      const startTimer = window.setTimeout(() => runJourney(), 180)
      return () => window.clearTimeout(startTimer)
    }
    return undefined
  }, [isInView, runJourney])

  useEffect(() => {
    return () => clearTimers()
  }, [clearTimers])

  const handleStationClick = (idx: number) => {
    clearTimers()
    setIsMoving(true)
    setTrainPct(STATION_POSITIONS_PCT[idx])
    setActiveStationIdx(idx)
    setLitStations(Array.from({ length: idx + 1 }, (_, i) => i))
    setIsArrived(idx === EXPERIENCE_STATIONS.length - 1)
    schedule(() => setIsMoving(false), 620)
  }

  const progressWidthPct = Math.max(0, Math.min(100, trainPct))

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-x-clip py-20 pb-28 sm:py-28 sm:pb-36"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeader
          index="03"
          eyebrow="EXPERIENCE"
          title="Mumbai Metro"
          accentWord="career express"
          accentColorClass="text-[#D5360C]"
        />

        {/* Unified Mumbai Metro Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border-[2px] border-[#141414] bg-[#FAF4EB] p-5 shadow-[6px_6px_0px_#141414] sm:p-8"
        >
          {/* Top Header Bar: Badge + Vibe Indicator + Replay Button */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-[#141414]/15 pb-5">
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#2347F0] px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-[#FAF4EB] uppercase shadow-[2px_2px_0px_#141414]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <TrainFront className="h-3.5 w-3.5 text-[#F4B942]" aria-hidden="true" />
                <span>MUMBAI METRO · LINE 01</span>
              </div>

              <span
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#F3E8D8] px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#141414]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span className="h-2 w-2 rounded-full bg-[#D5360C]" />
                CAREER EXPRESS · 4 STATIONS
              </span>
            </div>

            <button
              type="button"
              onClick={runJourney}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#F4B942] px-4 py-1.5 text-xs font-bold text-[#141414] shadow-[2px_2px_0px_#141414] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#D5360C] hover:text-[#FAF4EB] active:translate-y-0"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Replay Metro Ride</span>
            </button>
          </div>

          {/* Arrival Status Strip */}
          <div
            className="mt-4 flex min-h-[28px] flex-wrap items-center justify-between gap-2 text-[11px] font-bold"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <span className="text-[#4A453F]">
              CLICK ANY STATION CHECKPOINT TO MOVE THE TRAIN
            </span>

            {isArrived ? (
              <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#D5360C] px-3 py-0.5 text-[10px] tracking-wider text-[#FAF4EB] uppercase shadow-[2px_2px_0px_#141414]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F4B942]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F4B942]" />
                </span>
                NOW BOARDING / CURRENT ROLE
              </span>
            ) : activeStationIdx >= 0 ? (
              <span className="rounded-full border border-[#141414] bg-[#EDF2FF] px-3 py-0.5 text-[10px] tracking-wider text-[#2347F0] uppercase">
                ARRIVED: {EXPERIENCE_STATIONS[activeStationIdx].stationCode} ·{' '}
                {EXPERIENCE_STATIONS[activeStationIdx].organization}
              </span>
            ) : (
              <span className="text-[#2347F0]">DEPARTING DEPOT...</span>
            )}
          </div>

          {/* DESKTOP: Single Continuous Horizontal Elevated Metro Track */}
          <div className="mt-6 hidden md:block">
            <div className="relative pt-14">
              {/* Animated Mumbai Metro Train Layer */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 overflow-hidden">
                <motion.div
                  animate={{ left: `${trainPct}%` }}
                  transition={{
                    duration: isMoving ? 0.62 : 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ x: '-50%' }}
                  className="absolute top-2"
                >
                  <MumbaiMetroTrainSvg isParked={isArrived && !isMoving} />
                </motion.div>
              </div>

              {/* Dual-Rail Elevated Track with Sleeper Ties */}
              <div className="relative h-6 w-full rounded-full border-[2px] border-[#141414] bg-[#E3DCD0] shadow-[inset_0_2px_0_rgba(255,255,255,0.5)]">
                {/* Repeating Sleeper Ties */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-2 inset-y-0.5 opacity-45"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, #141414 0px, #141414 3px, transparent 3px, transparent 16px)',
                  }}
                />

                {/* Dual Metallic Rail Lines */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1 h-[2px] bg-[#141414]/65"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-[2px] bg-[#141414]/65"
                />

                {/* Dynamic Progress Fill Line Behind Train */}
                <motion.div
                  animate={{ width: `${progressWidthPct}%` }}
                  transition={{
                    duration: isMoving ? 0.62 : 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#2347F0] via-[#1F9D8B] to-[#D5360C] opacity-88"
                />

                {/* 4 Circular Checkpoints Positioned at Exact 12.5%, 37.5%, 62.5%, 87.5% */}
                {EXPERIENCE_STATIONS.map((station, idx) => {
                  const isLit = litStations.includes(idx)
                  const isFocused = activeStationIdx === idx
                  const header = HEADER_COLORS[station.accent]

                  return (
                    <button
                      key={`dot-${station.id}`}
                      type="button"
                      onClick={() => handleStationClick(idx)}
                      aria-label={`Jump metro train to ${station.stationCode}: ${station.role} at ${station.organization}`}
                      style={{ left: `${STATION_POSITIONS_PCT[idx]}%` }}
                      className="absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                    >
                      <span className="relative flex h-7 w-7 items-center justify-center">
                        {(isFocused || (station.isCurrent && isArrived)) && (
                          <span
                            className="absolute inline-flex h-10 w-10 animate-ping rounded-full opacity-55"
                            style={{ backgroundColor: header.hex }}
                          />
                        )}
                        <span
                          className={`relative h-6 w-6 rounded-full border-[4px] bg-[#FAF4EB] shadow-[0_0_0_2px_#141414] transition-transform duration-200 ${
                            isFocused ? 'scale-125' : isLit ? 'scale-110' : 'scale-95'
                          }`}
                          style={{
                            borderColor: isLit || station.isCurrent ? header.hex : '#9B9488',
                          }}
                        />
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* 4 Mumbai Metro Signboard Cards Directly Below Stations (NO descriptions) */}
              <div className="mt-7 grid grid-cols-4 gap-4">
                {EXPERIENCE_STATIONS.map((station, idx) => {
                  const header = HEADER_COLORS[station.accent]
                  const isLit = litStations.includes(idx)
                  const isFocused = activeStationIdx === idx

                  return (
                    <motion.button
                      key={station.id}
                      type="button"
                      onClick={() => handleStationClick(idx)}
                      animate={{
                        y: isFocused ? -7 : isLit ? -2 : 0,
                        scale: isFocused ? 1.02 : 1,
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                      className={`group flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-[#141414] bg-[#FAF4EB] text-left transition-shadow ${
                        isFocused
                          ? 'shadow-[5px_5px_0px_#141414] ring-2 ring-[#141414]/15'
                          : 'shadow-[3px_3px_0px_#141414] hover:shadow-[5px_5px_0px_#141414]'
                      }`}
                    >
                      {/* Colored Metro Header Strip */}
                      <div
                        className={`flex items-center justify-between gap-2 border-b-[1.5px] border-[#141414] px-3.5 py-2 ${header.bg} ${header.text}`}
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        <span className="text-[11px] font-bold tracking-wider">
                          {station.stationCode}
                        </span>

                        {station.isCurrent && (
                          <span className="rounded-full border border-[#141414] bg-[#F4B942] px-2 py-0.5 text-[8.5px] font-bold text-[#141414] uppercase">
                            CURRENT STOP
                          </span>
                        )}
                      </div>

                      {/* Station Content: Role, Organization, Duration ONLY */}
                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <h3
                            className="text-base leading-snug font-extrabold text-[#141414]"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {station.role}
                          </h3>
                          <p className="mt-1.5 text-xs font-semibold text-[#4A453F]">
                            {station.organization}
                          </p>
                        </div>

                        <p
                          className="mt-4 border-t border-dashed border-[#141414]/20 pt-2.5 text-[10.5px] font-bold text-[#141414]/80"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {station.period}
                        </p>
                      </div>
                    </motion.button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* MOBILE: Clean Vertical Elevated Metro Track */}
          <div className="mt-6 space-y-4 md:hidden">
            {EXPERIENCE_STATIONS.map((station, idx) => {
              const header = HEADER_COLORS[station.accent]
              const isLit = litStations.includes(idx)
              const isFocused = activeStationIdx === idx

              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => handleStationClick(idx)}
                  className="relative flex w-full gap-4 text-left focus:outline-none"
                >
                  {/* Vertical Rail Column */}
                  <div className="relative flex flex-col items-center pt-5">
                    <div className="relative z-10 flex h-6 w-6 items-center justify-center">
                      {(isFocused || (station.isCurrent && isArrived)) && (
                        <span
                          className="absolute inline-flex h-8 w-8 animate-ping rounded-full opacity-55"
                          style={{ backgroundColor: header.hex }}
                        />
                      )}
                      <span
                        className="relative h-5 w-5 rounded-full border-[4px] bg-[#FAF4EB] shadow-[0_0_0_1.5px_#141414]"
                        style={{
                          borderColor: isLit || station.isCurrent ? header.hex : '#9B9488',
                        }}
                      />
                    </div>
                    {idx !== EXPERIENCE_STATIONS.length - 1 && (
                      <div
                        className="mt-1 w-2 flex-1 rounded-full border border-[#141414]/40"
                        style={{
                          backgroundColor: litStations.includes(idx + 1)
                            ? header.hex
                            : '#E3DCD0',
                        }}
                      />
                    )}
                  </div>

                  {/* Mobile Station Signboard */}
                  <div
                    className={`flex-1 overflow-hidden rounded-2xl border-[1.5px] border-[#141414] bg-[#FAF4EB] ${
                      isFocused ? 'shadow-[5px_5px_0px_#141414]' : 'shadow-[3px_3px_0px_#141414]'
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between gap-2 border-b-[1.5px] border-[#141414] px-3.5 py-2 ${header.bg} ${header.text}`}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      <span className="text-[11px] font-bold">
                        {station.stationCode}
                      </span>
                      {station.isCurrent && (
                        <span className="rounded-full border border-[#141414] bg-[#F4B942] px-2 py-0.5 text-[9px] font-bold text-[#141414]">
                          CURRENT STOP
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <h3
                        className="text-base font-extrabold text-[#141414]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {station.role}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#4A453F]">
                        {station.organization}
                      </p>
                      <p
                        className="mt-2.5 text-[10.5px] font-bold text-[#141414]/75"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {station.period}
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
