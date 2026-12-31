import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Pause, Play, Radio, SkipBack, SkipForward } from 'lucide-react'
import { BUILT_PROJECTS, type TrackTheme } from '../data/portfolio'
import { ProjectIcon } from './ProjectIcon'
import { SectionHeader } from './SectionHeader'

interface TrackPalette {
  cardBg: string
  text: string
  subtext: string
  pillBg: string
  primaryBtn: string
  secondaryBtn: string
  vinylLabelHex: string
  scrubberTrack: string
  scrubberFill: string
  iconAccent: string
  iconInk: string
}

const TRACK_PALETTES: Record<TrackTheme, TrackPalette> = {
  orange: {
    cardBg: 'bg-[#D5360C]',
    text: 'text-[#FAF4EB]',
    subtext: 'text-[#FAF4EB]/92',
    pillBg: 'border-[#141414] bg-[#FAF4EB] text-[#141414]',
    primaryBtn: 'border-[#141414] bg-[#F4B942] text-[#141414] hover:bg-[#FAF4EB]',
    secondaryBtn: 'border-[#141414] bg-[#FAF4EB] text-[#141414] hover:bg-[#F7C5A8]',
    vinylLabelHex: '#D5360C',
    scrubberTrack: 'bg-[#141414]/25',
    scrubberFill: 'bg-[#F4B942]',
    iconAccent: '#D5360C',
    iconInk: '#141414',
  },
  cobalt: {
    cardBg: 'bg-[#2347F0]',
    text: 'text-[#FAF4EB]',
    subtext: 'text-[#FAF4EB]/92',
    pillBg: 'border-[#141414] bg-[#FAF4EB] text-[#141414]',
    primaryBtn: 'border-[#141414] bg-[#F4B942] text-[#141414] hover:bg-[#FAF4EB]',
    secondaryBtn: 'border-[#141414] bg-[#FAF4EB] text-[#141414] hover:bg-[#EDF2FF]',
    vinylLabelHex: '#2347F0',
    scrubberTrack: 'bg-[#FAF4EB]/25',
    scrubberFill: 'bg-[#F4B942]',
    iconAccent: '#2347F0',
    iconInk: '#141414',
  },
  marigold: {
    cardBg: 'bg-[#F4B942]',
    text: 'text-[#141414]',
    subtext: 'text-[#141414]/88',
    pillBg: 'border-[#141414] bg-[#FAF4EB] text-[#141414]',
    primaryBtn: 'border-[#141414] bg-[#D5360C] text-[#FAF4EB] hover:bg-[#2347F0]',
    secondaryBtn: 'border-[#141414] bg-[#FAF4EB] text-[#141414] hover:bg-[#F3E8D8]',
    vinylLabelHex: '#F4B942',
    scrubberTrack: 'bg-[#141414]/20',
    scrubberFill: 'bg-[#141414]',
    iconAccent: '#D5360C',
    iconInk: '#141414',
  },
  mint: {
    cardBg: 'bg-[#1F9D8B]',
    text: 'text-[#FAF4EB]',
    subtext: 'text-[#FAF4EB]/92',
    pillBg: 'border-[#141414] bg-[#FAF4EB] text-[#141414]',
    primaryBtn: 'border-[#141414] bg-[#F4B942] text-[#141414] hover:bg-[#FAF4EB]',
    secondaryBtn: 'border-[#141414] bg-[#FAF4EB] text-[#141414] hover:bg-[#F3E8D8]',
    vinylLabelHex: '#1F9D8B',
    scrubberTrack: 'bg-[#141414]/25',
    scrubberFill: 'bg-[#FAF4EB]',
    iconAccent: '#1F9D8B',
    iconInk: '#141414',
  },
  ink: {
    cardBg: 'bg-[#141414]',
    text: 'text-[#FAF4EB]',
    subtext: 'text-[#F3E8D8]/85',
    pillBg: 'border-[#FAF4EB]/25 bg-[#2A2826] text-[#FAF4EB]',
    primaryBtn: 'border-[#FAF4EB] bg-[#D5360C] text-[#FAF4EB] hover:bg-[#2347F0]',
    secondaryBtn: 'border-[#FAF4EB] bg-[#FAF4EB] text-[#141414] hover:bg-[#F4B942]',
    vinylLabelHex: '#F7C5A8',
    scrubberTrack: 'bg-[#FAF4EB]/20',
    scrubberFill: 'bg-[#D5360C]',
    iconAccent: '#D5360C',
    iconInk: '#141414',
  },
}

const TOTAL_TRACKS = BUILT_PROJECTS.length

export function ProjectsRadioSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(false)
  const [isStaticFlicker, setIsStaticFlicker] = useState(false)

  const selectTrack = (nextIdx: number, pauseAuto = true) => {
    const wrapped = ((nextIdx % TOTAL_TRACKS) + TOTAL_TRACKS) % TOTAL_TRACKS
    if (pauseAuto) setIsAutoPlaying(false)
    setIsStaticFlicker(true)
    setActiveIndex(wrapped)
  }

  useEffect(() => {
    if (!isStaticFlicker) return
    const t = window.setTimeout(() => setIsStaticFlicker(false), 150)
    return () => window.clearTimeout(t)
  }, [isStaticFlicker])

  useEffect(() => {
    if (!isAutoPlaying) return
    const timer = window.setInterval(() => {
      setIsStaticFlicker(true)
      setActiveIndex((prev) => (prev + 1) % TOTAL_TRACKS)
    }, 7000)
    return () => window.clearInterval(timer)
  }, [isAutoPlaying])

  const project = BUILT_PROJECTS[activeIndex]
  const palette = TRACK_PALETTES[project.theme]

  return (
    <section
      id="projects"
      className="relative py-20 pb-28 sm:py-28 sm:pb-36"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeader
          index="04"
          eyebrow="PROJECTS"
          title="Shipped"
          accentWord="on air"
          accentColorClass="text-[#2347F0]"
          subtitle="12 live & shipped builds · tune through the deck"
        />

        {/* Single Cohesive Retro Radio + Music Deck Console */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border-[2px] border-[#141414] bg-[#F3E8D8] p-5 shadow-[6px_6px_0px_#141414] sm:p-7"
        >
          {/* Top Hardware Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-[#141414]/20 pb-4">
            <div className="flex flex-wrap items-center gap-3">
              {/* Glowing ON AIR LED */}
              <div
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#141414] px-3 py-1 text-[11px] font-bold tracking-wider text-[#FAF4EB]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D5360C] opacity-85" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#D5360C]" />
                </span>
                <span>ON AIR</span>
              </div>

              {/* Frequency Tuner Readout */}
              <div
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB] px-3.5 py-1 text-xs font-bold text-[#141414]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <Radio className="h-3.5 w-3.5 text-[#D5360C]" aria-hidden="true" />
                <span>{project.frequency} · NOW SPINNING</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span
                className="rounded-lg border-[1.5px] border-[#141414] bg-[#F4B942] px-3 py-1 text-xs font-bold text-[#141414]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                TRACK {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(TOTAL_TRACKS).padStart(2, '0')}
              </span>

              {/* Decorative Speaker Grille Dots */}
              <div
                aria-hidden="true"
                className="hidden grid-cols-4 gap-1.5 sm:grid"
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-[#141414]/70"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Main Split Deck */}
          <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Visual Turntable (~40% -> 5 cols) */}
            <div className="flex flex-col items-center justify-center rounded-2xl border-[1.5px] border-[#141414] bg-[#FAF4EB] p-6 shadow-[4px_4px_0px_#141414] lg:col-span-5">
              {/* Spinning Vinyl Record */}
              <div className="relative flex items-center justify-center">
                {/* Tonearm */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-2 -right-5 z-20 origin-top-right transition-transform duration-500 ${
                    isAutoPlaying ? 'rotate-12' : 'rotate-0'
                  }`}
                >
                  <div className="h-5 w-5 rounded-full border-[1.5px] border-[#141414] bg-[#D2CEC6]" />
                  <div className="mx-auto h-24 w-1.5 rounded-b border-x border-b border-[#141414] bg-[#141414]" />
                </div>

                {/* Vinyl Disc */}
                <div
                  style={{
                    animationPlayState: isAutoPlaying ? 'running' : 'paused',
                  }}
                  className="vinyl-spinning relative flex h-52 w-52 items-center justify-center rounded-full border-[2px] border-[#141414] bg-[#141414] shadow-[0_10px_25px_rgba(20,20,20,0.22)] sm:h-56 sm:w-56"
                >
                  {/* Concentric Vinyl Grooves */}
                  <div className="absolute inset-3 rounded-full border border-[#FAF4EB]/15" />
                  <div className="absolute inset-6 rounded-full border border-[#FAF4EB]/12" />
                  <div className="absolute inset-10 rounded-full border border-[#FAF4EB]/15" />

                  {/* Colored Center Label + Project SVG Icon */}
                  <div
                    style={{ backgroundColor: palette.vinylLabelHex }}
                    className="relative flex h-24 w-24 items-center justify-center rounded-full border-[2px] border-[#141414] transition-colors duration-300"
                  >
                    <ProjectIcon
                      id={project.iconId}
                      className="h-12 w-12"
                      accentColor={palette.iconAccent}
                      inkColor={palette.iconInk}
                      boxClassName="border-[1.5px] border-[#141414] bg-[#FAF4EB]"
                    />
                    <span className="absolute h-2.5 w-2.5 rounded-full border border-[#141414] bg-[#FAF4EB]" />
                  </div>
                </div>
              </div>

              {/* 5-Bar Equalizer Visualizer Underneath */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-7 items-end gap-1.5" aria-hidden="true">
                  {[0, 0.16, 0.32, 0.1, 0.24].map((delay, idx) => (
                    <span
                      key={idx}
                      style={{
                        animationDelay: `${delay}s`,
                        animationPlayState: isAutoPlaying ? 'running' : 'paused',
                      }}
                      className={`eq-bar w-2 rounded-full border border-[#141414] bg-[#D5360C] ${
                        isAutoPlaying ? 'h-7' : 'h-3.5'
                      }`}
                    />
                  ))}
                </div>
                <span
                  className="text-[11px] font-bold tracking-wider text-[#4A453F] uppercase"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {isAutoPlaying ? 'AUTO-CYCLING' : 'DECK READY'}
                </span>
              </div>
            </div>

            {/* Right "Now Playing" Colorful Music Card (~60% -> 7 cols) */}
            <div className="relative lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border-[1.5px] border-[#141414] shadow-[5px_5px_0px_#141414]">
                {/* 150ms Retro Static / Frequency-Shift Flicker */}
                <AnimatePresence>
                  {isStaticFlicker && (
                    <motion.div
                      initial={{ opacity: 0.9 }}
                      animate={{ opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      aria-hidden="true"
                      className="paper-grain pointer-events-none absolute inset-0 z-30 bg-[#FAF4EB]/55 mix-blend-hard-light"
                    />
                  )}
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex min-h-[340px] flex-col justify-between p-6 transition-colors sm:p-7 ${palette.cardBg}`}
                  >
                    <div>
                      {/* Project Logo + Title + Optional OPEN SOURCE Badge */}
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <ProjectIcon
                            id={project.iconId}
                            className="h-12 w-12 shadow-[3px_3px_0px_#141414]"
                            accentColor={palette.iconAccent}
                            inkColor={palette.iconInk}
                            boxClassName="border-[1.5px] border-[#141414] bg-[#FAF4EB]"
                          />
                          <div>
                            <span
                              className={`text-[10px] font-bold tracking-[0.16em] uppercase opacity-80 ${palette.text}`}
                              style={{ fontFamily: 'var(--font-mono)' }}
                            >
                              NOW PLAYING · {project.frequency}
                            </span>
                            <div className="mt-0.5 flex flex-wrap items-center gap-2">
                              <h3
                                className={`text-2xl leading-tight font-extrabold ${palette.text}`}
                                style={{ fontFamily: 'var(--font-display)' }}
                              >
                                {project.title}
                              </h3>
                              {project.badge && (
                                <span
                                  className="rounded-full border-[1.5px] border-[#141414] bg-[#F4B942] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#141414] uppercase shadow-[2px_2px_0px_#141414]"
                                  style={{ fontFamily: 'var(--font-mono)' }}
                                >
                                  {project.badge}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Concise Description */}
                      <p className={`mt-4 text-sm leading-relaxed font-medium sm:text-base ${palette.subtext}`}>
                        {project.description}
                      </p>

                      {/* Space Mono Tech Stack Pills */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full border px-3 py-1 text-[11px] font-bold ${palette.pillBg}`}
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Playback Scrubber Bar + Enabled Live Demo & GitHub Buttons */}
                    <div className="mt-6 space-y-4">
                      {/* Animated Scrubber */}
                      <div
                        className={`flex items-center gap-3 text-[11px] font-bold ${palette.text}`}
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        <span>01:42</span>
                        <div className={`relative h-2 flex-1 overflow-hidden rounded-full border border-[#141414] ${palette.scrubberTrack}`}>
                          <motion.div
                            key={`scrub-${project.id}`}
                            initial={{ width: '15%' }}
                            animate={{ width: '62%' }}
                            transition={{ duration: 0.7, ease: 'easeOut' }}
                            className={`h-full rounded-full ${palette.scrubberFill}`}
                          />
                        </div>
                        <span>{project.duration}</span>
                      </div>

                      {/* Both Action Buttons Enabled */}
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-[1.5px] px-5 py-2.5 text-xs font-bold shadow-[3px_3px_0px_#141414] transition-transform duration-150 hover:-translate-y-0.5 ${palette.primaryBtn}`}
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-[1.5px] px-5 py-2.5 text-xs font-bold shadow-[3px_3px_0px_#141414] transition-transform duration-150 hover:-translate-y-0.5 ${palette.secondaryBtn}`}
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Bottom Hardware Control Deck */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t-[1.5px] border-[#141414]/20 pt-5 sm:justify-between">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => selectTrack(activeIndex - 1)}
                className="inline-flex items-center gap-1.5 rounded-xl border-[1.5px] border-[#141414] bg-[#FAF4EB] px-4 py-2 text-xs font-bold text-[#141414] shadow-[3px_3px_0px_#141414] transition-all hover:bg-[#F4B942] active:translate-y-0.5 active:shadow-[1px_1px_0px_#141414]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Prev</span>
              </button>

              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[#141414] px-5 py-2 text-xs font-bold shadow-[3px_3px_0px_#141414] transition-all active:translate-y-0.5 active:shadow-[1px_1px_0px_#141414] ${
                  isAutoPlaying
                    ? 'bg-[#D5360C] text-[#FAF4EB]'
                    : 'bg-[#2347F0] text-[#FAF4EB] hover:bg-[#D5360C]'
                }`}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {isAutoPlaying ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{isAutoPlaying ? 'Pause Auto-Cycle' : 'Play Auto-Cycle'}</span>
              </button>

              <button
                type="button"
                onClick={() => selectTrack(activeIndex + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl border-[1.5px] border-[#141414] bg-[#FAF4EB] px-4 py-2 text-xs font-bold text-[#141414] shadow-[3px_3px_0px_#141414] transition-all hover:bg-[#F4B942] active:translate-y-0.5 active:shadow-[1px_1px_0px_#141414]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span>Next</span>
                <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <span
              className="text-[11px] font-bold text-[#4A453F]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              SELECT ANY TRACK BELOW TO TUNE
            </span>
          </div>
        </motion.div>

        {/* Clickable Tracklist Strip Directly Below Console */}
        <div className="mt-5 flex flex-wrap gap-2">
          {BUILT_PROJECTS.map((item, idx) => {
            const isSelected = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTrack(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#141414] px-3.5 py-1.5 text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-[#141414] text-[#F4B942] shadow-[3px_3px_0px_#D5360C]'
                    : 'bg-[#FAF4EB] text-[#141414] shadow-[2px_2px_0px_#141414] hover:-translate-y-0.5 hover:bg-[#F4B942]'
                }`}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span>{String(idx + 1).padStart(2, '0')}</span>
                <span className="max-w-[160px] truncate">{item.title}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
