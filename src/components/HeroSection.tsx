import { useRef, useState, type MouseEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, RotateCw } from 'lucide-react'
import { PORTFOLIO_PROFILE } from '../data/portfolio'
import { HeroKineticCanvas, type Shockwave } from './HeroKineticCanvas'
import { RippleName } from './RippleName'

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const

const BARCODE_BARS = [
  2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2,
]

function CropMark({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`pointer-events-none absolute h-4 w-4 text-[#FAF4EB]/50 ${className}`}
    >
      <path
        d="M10 2V18M2 10H18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null)
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  })
  const shockwavesRef = useRef<Shockwave[]>([])
  const coordsRef = useRef<HTMLSpanElement | null>(null)

  const [isFlipped, setIsFlipped] = useState(false)
  const [imgError, setImgError] = useState(false)

  // Dedicated cursor tilt & gentle sway for the hanging ID card
  const cardPointerX = useMotionValue(0)
  const cardPointerY = useMotionValue(0)
  const smoothCardX = useSpring(cardPointerX, { stiffness: 120, damping: 16 })
  const smoothCardY = useSpring(cardPointerY, { stiffness: 120, damping: 16 })

  const tiltY = useTransform(smoothCardX, [-0.5, 0.5], [-10, 10])
  const tiltX = useTransform(smoothCardY, [-0.5, 0.5], [8, -8])
  const swayZ = useTransform(smoothCardX, [-0.5, 0.5], [3.5, -3.5])

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const scaleX = el.offsetWidth > 0 ? el.offsetWidth / rect.width : 1
    const scaleY = el.offsetHeight > 0 ? el.offsetHeight / rect.height : 1
    const px = (e.clientX - rect.left) * scaleX
    const py = (e.clientY - rect.top) * scaleY

    pointerRef.current.x = px
    pointerRef.current.y = py
    pointerRef.current.active = true

    if (coordsRef.current) {
      const fx = String(Math.max(0, Math.round(px))).padStart(4, '0')
      const fy = String(Math.max(0, Math.round(py))).padStart(4, '0')
      coordsRef.current.textContent = `X: ${fx} · Y: ${fy}`
    }
  }

  const handleHeroMouseLeave = () => {
    pointerRef.current.active = false
  }

  const handleHeroBackgroundClick = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const scaleX = el.offsetWidth > 0 ? el.offsetWidth / rect.width : 1
    const scaleY = el.offsetHeight > 0 ? el.offsetHeight / rect.height : 1

    shockwavesRef.current.push({
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      startTime: performance.now(),
    })
  }

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    cardPointerX.set((e.clientX - rect.left) / rect.width - 0.5)
    cardPointerY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleCardMouseLeave = () => {
    cardPointerX.set(0)
    cardPointerY.set(0)
  }

  const toggleFlip = () => setIsFlipped((prev) => !prev)

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      onClick={handleHeroBackgroundClick}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#D5360C] text-[#FAF4EB]"
    >
      {/* Interactive 60fps Magnetic Halftone Dot Canvas */}
      <HeroKineticCanvas
        pointerRef={pointerRef}
        shockwavesRef={shockwavesRef}
      />

      {/* Subtle Architectural Print Crop/Registration Marks */}
      <CropMark className="top-5 left-5 z-10 sm:top-6 sm:left-6" />
      <CropMark className="top-5 right-5 z-10 sm:top-6 sm:right-6" />
      <CropMark className="bottom-12 left-5 z-10 hidden sm:left-6 md:block" />
      <CropMark className="right-5 bottom-12 z-10 hidden sm:right-6 md:block" />

      {/* Main Content Container */}
      <div className="pointer-events-none relative z-20 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 pt-24 pb-24 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:pt-20 lg:pb-24">
        {/* Left Editorial Typography — Deep Ink Black Per-Letter Ripple Name */}
        <div className="order-2 flex flex-col items-start justify-center lg:order-1 lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: ORGANIC_EASE }}
            className="pointer-events-auto mb-5 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB] px-3.5 py-1 text-xs font-bold tracking-[0.16em] text-[#141414] uppercase shadow-[3px_3px_0px_#141414]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <span className="h-2 w-2 rounded-full bg-[#2347F0]" />
            {PORTFOLIO_PROFILE.greetingTag}
          </motion.span>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.22, ease: ORGANIC_EASE }}
            className="overflow-visible"
          >
            <RippleName
              lines={[PORTFOLIO_PROFILE.firstName, PORTFOLIO_PROFILE.lastName]}
              heroRef={heroRef}
              pointerRef={pointerRef}
              shockwavesRef={shockwavesRef}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: ORGANIC_EASE }}
            className="mt-6 max-w-lg text-lg leading-relaxed font-medium text-[#FAF4EB] sm:text-xl"
          >
            {PORTFOLIO_PROFILE.heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48, ease: ORGANIC_EASE }}
            className="pointer-events-auto mt-8"
          >
            <a
              href="#about"
              onClick={(e) => e.stopPropagation()}
              className="group inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB] px-6 py-3 text-sm font-bold text-[#141414] shadow-[4px_4px_0px_#141414] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F4B942] hover:shadow-[5px_5px_0px_#141414] active:translate-y-0"
            >
              <span>Explore My Work</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>

        {/* Right Side: Interactive Physics Hanging ID Card — Full 3:4 Portrait */}
        <div className="order-1 flex flex-col items-center justify-start lg:order-2 lg:col-span-5 lg:self-start">
          <motion.div
            initial={{ rotate: -8, y: -30, opacity: 0 }}
            animate={{ rotate: 0, y: 0, opacity: 1 }}
            transition={{
              rotate: { type: 'spring', stiffness: 72, damping: 4.8, mass: 1.4, delay: 0.2 },
              y: { duration: 0.7, ease: ORGANIC_EASE },
              opacity: { duration: 0.45 },
            }}
            style={{
              transformOrigin: 'top center',
              rotateZ: swayZ,
            }}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto relative flex flex-col items-center lg:-mt-20"
          >
            {/* Ink Black Lanyard Strap anchored to top viewport edge */}
            <div className="relative flex flex-col items-center">
              <div className="relative h-12 w-9 overflow-hidden border-x-[1.5px] border-[#141414] bg-[#141414] shadow-md sm:h-16 lg:h-24">
                <div className="mx-auto h-full w-4 border-x border-dashed border-[#FAF4EB]/25" />
                <span
                  className="absolute inset-x-0 bottom-2 text-center text-[7px] font-bold tracking-[0.22em] text-[#FAF4EB]/70"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  DEV-22
                </span>
              </div>

              {/* Metallic Silver Clasp */}
              <div className="relative z-10 -mt-1 flex flex-col items-center">
                <div className="h-3.5 w-11 rounded-sm border-[1.5px] border-[#141414] bg-gradient-to-b from-[#FAF4EB] via-[#D2CEC6] to-[#98938B] shadow-sm" />
                <div className="-mt-0.5 h-4.5 w-4 rounded-b-full border-[1.5px] border-[#141414] bg-gradient-to-r from-[#DCD8D0] via-[#FAF4EB] to-[#B0ABA2]" />
              </div>
            </div>

            {/* CSS 3D Flip Container — Sleeker Vertical Card matching 3:4 photo */}
            <div className="relative -mt-2" style={{ perspective: '1200px' }}>
              <motion.div
                role="button"
                tabIndex={0}
                aria-label={`Developer ID card for ${PORTFOLIO_PROFILE.name}. Click to flip card.`}
                aria-pressed={isFlipped}
                onClick={toggleFlip}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggleFlip()
                  }
                }}
                style={{
                  rotateX: tiltX,
                  rotateY: tiltY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative cursor-pointer select-none focus:outline-none"
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 210, damping: 22 }}
                  className="preserve-3d relative h-[488px] w-[256px] sm:h-[514px] sm:w-[272px]"
                >
                  {/* FRONT SIDE — Warm Paper Cream */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border-[1.5px] border-[#141414] bg-[#FAF4EB] p-3.5 text-[#141414] shadow-[6px_6px_0px_#141414]">
                    <div className="mx-auto mb-1.5 h-1.5 w-14 shrink-0 rounded-full border-[1.5px] border-[#141414] bg-[#F3E8D8]" />

                    <div className="flex shrink-0 items-center justify-between border-b-[1.5px] border-[#141414]/15 pb-1.5">
                      <span
                        className="text-[10px] font-bold tracking-[0.16em] text-[#141414] uppercase"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {PORTFOLIO_PROFILE.idBadgeHeader}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full border border-[#141414] bg-[#2347F0]" />
                        <span className="h-2.5 w-2.5 rounded-full border border-[#141414] bg-[#D5360C]" />
                      </div>
                    </div>

                    <div className="my-2 shrink-0">
                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border-[1.5px] border-[#141414] bg-[#F3E8D8]">
                        {!imgError ? (
                          <img
                            src={PORTFOLIO_PROFILE.photoUrl}
                            alt={PORTFOLIO_PROFILE.name}
                            onError={() => setImgError(true)}
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-[#2347F0]">
                            <span
                              className="text-4xl font-extrabold text-[#FAF4EB]"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {PORTFOLIO_PROFILE.monogram}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0">
                      <h2
                        className="text-xl leading-tight font-extrabold text-[#141414]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {PORTFOLIO_PROFILE.name}
                      </h2>
                      <p className="mt-0.5 text-[11.5px] font-semibold text-[#D5360C]">
                        {PORTFOLIO_PROFILE.role}
                      </p>
                    </div>

                    <div
                      className="mt-2 flex shrink-0 items-center justify-between border-y-[1.5px] border-[#141414]/15 py-1 text-[9.5px] font-bold text-[#141414]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      <span>{PORTFOLIO_PROFILE.idBadgeEducation}</span>
                      <span className="text-[#4A453F]">|</span>
                      <span>{PORTFOLIO_PROFILE.idBadgeCode}</span>
                    </div>

                    <div className="mt-1.5 flex shrink-0 items-center justify-between gap-2">
                      <svg viewBox="0 0 120 18" className="h-4 w-36" aria-hidden="true">
                        {BARCODE_BARS.map((w, idx) => {
                          const xPos = BARCODE_BARS.slice(0, idx).reduce(
                            (acc, curr) => acc + curr + 1.8,
                            0
                          )
                          return (
                            <rect
                              key={idx}
                              x={xPos}
                              y={1}
                              width={w}
                              height={16}
                              fill="#141414"
                            />
                          )
                        })}
                      </svg>
                      <span
                        className="text-[9px] font-bold text-[#4A453F]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        2026
                      </span>
                    </div>
                  </div>

                  {/* BACK SIDE — Electric Cobalt Blue */}
                  <div
                    style={{ transform: 'rotateY(180deg)' }}
                    className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border-[1.5px] border-[#141414] bg-[#2347F0] p-5 text-[#FAF4EB] shadow-[6px_6px_0px_#141414]"
                  >
                    <div className="mx-auto h-1.5 w-14 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB]" />

                    <div className="flex items-center justify-between border-b-[1.5px] border-[#FAF4EB]/25 pb-3">
                      <span
                        className="text-[11px] font-bold tracking-[0.16em] text-[#FAF4EB] uppercase"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        PASS // BACK
                      </span>
                      <span className="h-2.5 w-2.5 rounded-full border border-[#141414] bg-[#F4B942]" />
                    </div>

                    <div className="my-auto space-y-5">
                      <div>
                        <p
                          className="text-[10px] font-bold tracking-[0.16em] text-[#F4B942] uppercase"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          BASE:
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#FAF4EB]">
                          {PORTFOLIO_PROFILE.idBadgeBack.base}
                        </p>
                      </div>

                      <div>
                        <p
                          className="text-[10px] font-bold tracking-[0.16em] text-[#F4B942] uppercase"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          FUEL:
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#FAF4EB]">
                          {PORTFOLIO_PROFILE.idBadgeBack.fuel}
                        </p>
                      </div>

                      <div>
                        <p
                          className="text-[10px] font-bold tracking-[0.16em] text-[#F4B942] uppercase"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          STATUS:
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#FAF4EB]">
                          {PORTFOLIO_PROFILE.idBadgeBack.status}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2.5 border-t-[1.5px] border-[#FAF4EB]/25 pt-4">
                      <a
                        href={PORTFOLIO_PROFILE.resumeUrl}
                        download="Ishita_Yadav_Resume.pdf"
                        onClick={(e) => e.stopPropagation()}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-[#141414] bg-[#F4B942] px-4 py-2.5 text-xs font-bold text-[#141414] shadow-[3px_3px_0px_#141414] transition-transform duration-150 hover:-translate-y-0.5"
                      >
                        <span>Download Resume</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <p
                        className="text-center text-[10px] font-bold tracking-wider text-[#FAF4EB]/80"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {PORTFOLIO_PROFILE.idBadgeCode} · CLICK TO RETURN
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <button
              type="button"
              onClick={toggleFlip}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB] px-3.5 py-1 text-[11px] font-bold text-[#141414] shadow-[2px_2px_0px_#141414] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#F4B942]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <RotateCw className="h-3 w-3" aria-hidden="true" />
              <span>Click card to flip</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom-Left Space Mono Live Coordinates & Hint (clears peeking About sheet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-5 z-20 hidden items-center gap-2 text-[10px] font-bold tracking-[0.12em] text-[#FAF4EB]/78 uppercase sm:left-12 md:inline-flex"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        <span ref={coordsRef}>X: 0000 · Y: 0000</span>
        <span className="text-[#FAF4EB]/45">/</span>
        <span>MOVE OVER NAME · CLICK FOR RIPPLE</span>
      </div>
    </section>
  )
}
