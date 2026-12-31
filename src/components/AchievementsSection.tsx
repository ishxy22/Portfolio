import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ACHIEVEMENTS, type AchievementItem, type AwardShape } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

const COLOR_HEX: Record<AchievementItem['color'], { fill: string; text: string }> = {
  orange: { fill: '#D5360C', text: '#FAF4EB' },
  cobalt: { fill: '#2347F0', text: '#FAF4EB' },
  marigold: { fill: '#F4B942', text: '#141414' },
  mint: { fill: '#1F9D8B', text: '#FAF4EB' },
}

function AwardPinSvg({
  shape,
  fill,
  textColor,
  isSelected,
}: {
  shape: AwardShape
  fill: string
  textColor: string
  isSelected: boolean
}) {
  return (
    <svg viewBox="0 0 88 88" className="h-20 w-20 sm:h-24 sm:w-24" aria-hidden="true">
      {/* Ground Shadow */}
      <ellipse cx="44" cy="81" rx="22" ry="4" fill="#141414" fillOpacity="0.18" />

      {shape === 'rosette' && (
        <g>
          {/* Ribbon Tails */}
          <path d="M32 54L26 78L36 72L41 79L44 56Z" fill="#2347F0" stroke="#141414" strokeWidth="2" strokeLinejoin="round" />
          <path d="M56 54L62 78L52 72L47 79L44 56Z" fill="#F4B942" stroke="#141414" strokeWidth="2" strokeLinejoin="round" />
          {/* Scalloped Rosette */}
          <circle cx="44" cy="36" r="24" fill={fill} stroke="#141414" strokeWidth="2.5" strokeDasharray="7 3" />
          <circle cx="44" cy="36" r="18" fill="#FAF4EB" stroke="#141414" strokeWidth="2" />
          <text x="44" y="42" textAnchor="middle" fill="#141414" fontSize="15" fontWeight="800" fontFamily="Bricolage Grotesque, sans-serif">
            #2
          </text>
        </g>
      )}

      {shape === 'hexagon' && (
        <g>
          <polygon
            points="44,10 70,25 70,55 44,70 18,55 18,25"
            fill={fill}
            stroke="#141414"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon
            points="44,18 62,29 62,51 44,62 26,51 26,29"
            fill="#FAF4EB"
            stroke="#141414"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <text x="44" y="45" textAnchor="middle" fill="#141414" fontSize="13" fontWeight="800" fontFamily="Space Mono, monospace">
            GO
          </text>
        </g>
      )}

      {shape === 'shield' && (
        <g>
          <path
            d="M44 10L68 20V42C68 57 57 68 44 74C31 68 20 57 20 42V20L44 10Z"
            fill={fill}
            stroke="#141414"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M44 18L60 25V41C60 52 52 60 44 65C36 60 28 52 28 41V25L44 18Z"
            fill="#FAF4EB"
            stroke="#141414"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <text x="44" y="45" textAnchor="middle" fill="#141414" fontSize="12" fontWeight="800" fontFamily="Space Mono, monospace">
            SIH
          </text>
        </g>
      )}

      {shape === 'star' && (
        <g>
          <polygon
            points="44,9 53,28 74,31 59,46 62,67 44,57 26,67 29,46 14,31 35,28"
            fill={fill}
            stroke="#141414"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="41" r="11" fill="#FAF4EB" stroke="#141414" strokeWidth="2" />
          <text x="44" y="45" textAnchor="middle" fill="#141414" fontSize="10" fontWeight="800" fontFamily="Space Mono, monospace">
            OSS
          </text>
        </g>
      )}

      {shape === 'badge' && (
        <g>
          <circle cx="44" cy="40" r="26" fill={fill} stroke="#141414" strokeWidth="2.5" />
          <circle cx="44" cy="40" r="20" fill="none" stroke={textColor} strokeWidth="1.8" strokeDasharray="4 3" />
          <circle cx="44" cy="40" r="14" fill="#FAF4EB" stroke="#141414" strokeWidth="2" />
          <text x="44" y="44" textAnchor="middle" fill="#141414" fontSize="11" fontWeight="800" fontFamily="Space Mono, monospace">
            TOP
          </text>
        </g>
      )}

      {isSelected && (
        <circle cx="72" cy="16" r="5" fill="#2347F0" stroke="#141414" strokeWidth="1.8" />
      )}
    </svg>
  )
}

export function AchievementsSection() {
  const [selectedId, setSelectedId] = useState<string>(ACHIEVEMENTS[0].id)

  const selected =
    ACHIEVEMENTS.find((a) => a.id === selectedId) ?? ACHIEVEMENTS[0]
  const activeColor = COLOR_HEX[selected.color]

  return (
    <section
      id="achievements"
      className="relative overflow-x-clip py-20 pb-28 sm:py-28 sm:pb-36"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeader
          index="06"
          eyebrow="MILESTONES"
          title="Honors &"
          accentWord="trophies"
          accentColorClass="text-[#D5360C]"
          subtitle="Click or hover any pin on the shelf to inspect"
        />

        {/* Architectural Horizontal Display Shelf */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* 5 Enamel Pins Sitting on Shelf */}
          <div className="grid grid-cols-2 gap-4 px-2 pb-1 sm:grid-cols-3 lg:grid-cols-5">
            {ACHIEVEMENTS.map((item) => {
              const isSelected = item.id === selected.id
              const palette = COLOR_HEX[item.color]

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  animate={{
                    y: isSelected ? -10 : 0,
                    scale: isSelected ? 1.05 : 1,
                  }}
                  whileHover={{
                    rotate: [-3, 3, -2, 0],
                    y: -10,
                    transition: { duration: 0.35 },
                  }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className={`flex flex-col items-center rounded-t-2xl p-3 text-center transition-colors focus:outline-none ${
                    isSelected
                      ? 'bg-[#F3E8D8]/70'
                      : 'hover:bg-[#F3E8D8]/45'
                  }`}
                >
                  <AwardPinSvg
                    shape={item.shape}
                    fill={palette.fill}
                    textColor={palette.text}
                    isSelected={isSelected}
                  />

                  <span
                    style={{
                      backgroundColor: isSelected ? palette.fill : '#FAF4EB',
                      color: isSelected ? palette.text : '#141414',
                      fontFamily: 'var(--font-mono)',
                    }}
                    className="mt-2 rounded-full border-[1.5px] border-[#141414] px-2.5 py-0.5 text-[10px] font-bold tracking-wider shadow-[2px_2px_0px_#141414] transition-colors"
                  >
                    {item.badge}
                  </span>
                </motion.button>
              )
            })}
          </div>

          {/* Thick Ink-Bordered Warm Sand Shelf Ledge */}
          <div
            aria-hidden="true"
            className="relative z-10 h-5 w-full rounded-xl border-[2px] border-[#141414] bg-[#F3E8D8] shadow-[5px_5px_0px_#141414]"
          />

          {/* Museum Plaque Card Directly Beneath Shelf */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between gap-5 rounded-2xl border-[2px] border-[#141414] bg-[#F3E8D8] p-6 shadow-[5px_5px_0px_#141414] sm:flex-row sm:items-center sm:p-8"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      style={{
                        backgroundColor: activeColor.fill,
                        color: activeColor.text,
                        fontFamily: 'var(--font-mono)',
                      }}
                      className="rounded-full border-[1.5px] border-[#141414] px-3 py-0.5 text-xs font-bold tracking-wider shadow-[2px_2px_0px_#141414]"
                    >
                      {selected.badge}
                    </span>
                    <span
                      className="text-xs font-bold tracking-widest text-[#4A453F] uppercase"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      MUSEUM PLAQUE
                    </span>
                  </div>

                  <h3
                    className="text-xl leading-snug font-extrabold text-[#141414] sm:text-2xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {selected.title}
                  </h3>

                  <p className="max-w-3xl text-sm leading-relaxed font-medium text-[#4A453F] sm:text-base">
                    {selected.detail}
                  </p>
                </div>

                {/* Brass-styled plaque corner rivets */}
                <div
                  aria-hidden="true"
                  className="hidden shrink-0 flex-col items-end gap-2 sm:flex"
                >
                  <span className="h-3 w-3 rounded-full border border-[#141414] bg-[#F4B942]" />
                  <span
                    className="text-[10px] font-bold text-[#4A453F]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    EXHIBIT 0{ACHIEVEMENTS.findIndex((a) => a.id === selected.id) + 1}/05
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
