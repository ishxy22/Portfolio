import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { ArrowRight, Shuffle } from 'lucide-react'
import { PORTFOLIO_PROFILE, TECH_STACK } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

const SPRING_EASE = [0.22, 1, 0.36, 1] as const

interface PolaroidCard {
  id: string
  bgClass: string
  accentBgClass: string
  tag: string
  title: string
  body: string
  variant: 'cgpa' | 'vibe' | 'food'
}

const POLAROID_DECK: PolaroidCard[] = [
  {
    id: 'tcet-cgpa',
    bgClass: 'bg-[#FAF4EB]',
    accentBgClass: 'bg-[#2347F0] text-[#FAF4EB]',
    tag: "TCET '28 · B.Tech AI & DS",
    title: '9.7 / 10',
    body: 'Obsessed with clean architecture & zero race conditions.',
    variant: 'cgpa',
  },
  {
    id: 'vibe-check',
    bgClass: 'bg-[#F4B942]',
    accentBgClass: 'bg-[#141414] text-[#F4B942]',
    tag: 'NOW PLAYING',
    title: 'Vibe Check 🎧',
    body: 'Punjabi music on loop',
    variant: 'vibe',
  },
  {
    id: 'off-keyboard',
    bgClass: 'bg-[#F7C5A8]',
    accentBgClass: 'bg-[#D5360C] text-[#FAF4EB]',
    tag: 'MUMBAI MODE',
    title: 'Off the Keyboard 🌶️',
    body: 'Mumbai street food hunter & relentless UI color tweaker.',
    variant: 'food',
  },
]

const PILL_PALETTES = [
  'bg-[#FAF4EB] text-[#141414]',
  'bg-[#2347F0] text-[#FAF4EB]',
  'bg-[#D5360C] text-[#FAF4EB]',
  'bg-[#F4B942] text-[#141414]',
  'bg-[#1F9D8B] text-[#FAF4EB]',
]

export function AboutSection() {
  const [deckOrder, setDeckOrder] = useState<number[]>([0, 1, 2])
  const [isMarqueeHovered, setIsMarqueeHovered] = useState(false)

  // Scroll-Velocity Interactive Marquee state
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 42,
    stiffness: 320,
  })
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 5], {
    clamp: false,
  })
  const skewX = useTransform(smoothVelocity, [-1200, 1200], [-6, 6])
  const directionRef = useRef<number>(1)

  useAnimationFrame((_, delta) => {
    if (isMarqueeHovered) return

    const vel = velocityFactor.get()
    if (vel < -0.1) {
      directionRef.current = -1
    } else if (vel > 0.1) {
      directionRef.current = 1
    }

    const clampedDelta = Math.min(delta, 50) / 1000
    // Base speed ~3.6% per second, dynamically boosted by scroll velocity
    let moveBy = directionRef.current * 3.6 * clampedDelta
    moveBy += directionRef.current * Math.min(Math.abs(vel), 6) * 2.4 * clampedDelta

    let nextX = baseX.get() - moveBy
    // Seamless wrap across [-50%, 0%) since track renders 2 copies
    if (nextX <= -50) nextX += 50
    if (nextX > 0) nextX -= 50
    baseX.set(nextX)
  })

  const marqueeX = useTransform(baseX, (v) => `${v}%`)

  const shuffleTopCard = () => {
    setDeckOrder((prev) => [...prev.slice(1), prev[0]])
  }

  const repeatedTech = [...TECH_STACK, ...TECH_STACK]

  return (
    <section
      id="about"
      className="blueprint-dots relative overflow-x-clip py-20 pb-28 sm:py-28 sm:pb-36"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeader
          index="01"
          eyebrow="ABOUT"
          title="A little bit"
          accentWord="about me"
          accentColorClass="text-[#D5360C]"
        />

        {/* Two-Column Interactive Layout */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Clickable Stacked Polaroid & Vibe Deck */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: SPRING_EASE }}
            className="flex flex-col items-center lg:col-span-5"
          >
            <div
              className="relative h-[300px] w-full max-w-[330px] cursor-pointer select-none sm:h-[315px]"
              onClick={shuffleTopCard}
              role="button"
              tabIndex={0}
              aria-label="Shuffle stacked polaroid cards"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  shuffleTopCard()
                }
              }}
            >
              <AnimatePresence initial={false} mode="popLayout">
                {deckOrder.map((cardIndex, stackPosition) => {
                  const card = POLAROID_DECK[cardIndex]
                  const isFront = stackPosition === 0
                  const rotations = [-2, 4, -5]
                  const offsetsX = [0, 12, -10]
                  const offsetsY = [0, 10, 18]

                  return (
                    <motion.div
                      key={card.id}
                      layout
                      initial={{
                        scale: 0.9,
                        opacity: 0,
                        y: 20,
                        rotate: rotations[stackPosition],
                      }}
                      animate={{
                        scale: 1 - stackPosition * 0.045,
                        opacity: 1,
                        x: offsetsX[stackPosition],
                        y: offsetsY[stackPosition],
                        rotate: rotations[stackPosition],
                        zIndex: POLAROID_DECK.length - stackPosition,
                      }}
                      exit={{
                        x: 110,
                        y: -25,
                        rotate: 12,
                        opacity: 0,
                        scale: 0.88,
                      }}
                      whileHover={isFront ? { y: -6, rotate: 0 } : undefined}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 22,
                      }}
                      className={`absolute inset-x-0 top-2 flex h-[258px] flex-col justify-between rounded-2xl border-[1.5px] border-[#141414] p-6 shadow-[5px_5px_0px_#141414] ${card.bgClass}`}
                    >
                      {/* Masking Tape Strips on Top Corners */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-3 left-6 h-5 w-14 -rotate-6 border border-[#141414]/35 bg-[#F4B942]/70 backdrop-blur-[1px]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-3 right-6 h-5 w-14 rotate-6 border border-[#141414]/35 bg-[#F7C5A8]/80 backdrop-blur-[1px]"
                      />

                      {/* Card Top Tag */}
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span
                          className={`rounded-full border border-[#141414] px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${card.accentBgClass}`}
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {card.tag}
                        </span>
                        <span
                          className="text-[11px] font-bold text-[#141414]/65"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          0{cardIndex + 1}/03
                        </span>
                      </div>

                      {/* Card Center Content */}
                      <div className="my-auto py-2">
                        {card.variant === 'cgpa' ? (
                          <div>
                            <div
                              className="inline-block -rotate-2 rounded-xl border-[1.5px] border-[#141414] bg-[#F4B942] px-4 py-1.5 text-4xl font-extrabold text-[#141414] shadow-[3px_3px_0px_#141414]"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {card.title}
                            </div>
                            <p
                              className="mt-2 text-xs font-bold tracking-wider text-[#2347F0] uppercase"
                              style={{ fontFamily: 'var(--font-mono)' }}
                            >
                              CGPA · HONORS TRACK
                            </p>
                          </div>
                        ) : (
                          <h3
                            className="text-2xl font-extrabold text-[#141414] sm:text-3xl"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {card.title}
                          </h3>
                        )}

                        <p className="mt-2.5 text-sm leading-snug font-medium text-[#141414]">
                          {card.body}
                        </p>

                        {/* 5 Live-Animated CSS Equalizer Bars on Card 2 */}
                        {card.variant === 'vibe' && (
                          <div
                            aria-hidden="true"
                            className="mt-3 flex h-7 items-end gap-1.5"
                          >
                            {[0, 0.18, 0.34, 0.12, 0.28].map((delay, i) => (
                              <span
                                key={i}
                                style={{ animationDelay: `${delay}s` }}
                                className="eq-bar h-6 w-2 rounded-full border border-[#141414] bg-[#D5360C]"
                              />
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Card Bottom Caption Strip */}
                      <div
                        className="flex items-center justify-between border-t border-[#141414]/20 pt-2.5 text-[10px] font-bold text-[#141414]/70"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        <span>STUDIO NOTES</span>
                        <span>TAP TO FLICK</span>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={shuffleTopCard}
              className="mt-5 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#F3E8D8] px-4 py-1.5 text-xs font-bold text-[#141414] shadow-[2px_2px_0px_#141414] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#F4B942]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Click cards to shuffle</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>

          {/* Right Column: Warm, Readable Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: SPRING_EASE }}
            className="space-y-6 rounded-3xl border-[1.5px] border-[#141414] bg-[#FAF4EB] p-7 shadow-[6px_6px_0px_#141414] sm:p-9 lg:col-span-7"
          >
            <p className="text-lg leading-[1.72] font-medium text-[#141414] sm:text-[1.18rem]">
              {PORTFOLIO_PROFILE.aboutParagraphs[0]}
            </p>
            <p className="border-t-[1.5px] border-dashed border-[#141414]/25 pt-5 text-base leading-[1.72] font-normal text-[#4A453F] sm:text-[1.06rem]">
              {PORTFOLIO_PROFILE.aboutParagraphs[1]}
            </p>
          </motion.div>
        </div>

        {/* Bottom Strip: Scroll-Velocity Interactive Tech Stack Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.14, ease: SPRING_EASE }}
          onMouseEnter={() => setIsMarqueeHovered(true)}
          onMouseLeave={() => setIsMarqueeHovered(false)}
          aria-label="Technical stack marquee"
          className="relative mt-16 overflow-hidden rounded-full border-[1.5px] border-[#141414] bg-[#F3E8D8] py-3.5 shadow-[4px_4px_0px_#141414]"
        >
          <motion.div
            style={{ x: marqueeX, skewX }}
            className="flex w-max items-center will-change-transform"
          >
            {repeatedTech.map((tech, idx) => {
              const colorClass = PILL_PALETTES[idx % PILL_PALETTES.length]
              return (
                <div key={`${tech}-${idx}`} className="flex items-center">
                  <span
                    className={`mx-2 rounded-full border-[1.5px] border-[#141414] px-4 py-1 text-xs font-bold whitespace-nowrap shadow-[2px_2px_0px_#141414] ${colorClass}`}
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {tech}
                  </span>
                </div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
