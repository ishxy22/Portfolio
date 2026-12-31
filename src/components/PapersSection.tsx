import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { PAPERS_AND_ARTICLES, type PaperArticle } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

const PAPER_ACCENTS: Record<PaperArticle['accent'], string> = {
  cobalt: 'bg-[#2347F0]',
  marigold: 'bg-[#F4B942]',
  orange: 'bg-[#D5360C]',
  mint: 'bg-[#1F9D8B]',
}

export function PapersSection() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section
      id="papers"
      className="relative overflow-x-clip py-20 pb-28 sm:py-28 sm:pb-36"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            index="05"
            eyebrow="PUBLICATIONS"
            title="Research &"
            accentWord="writing"
            accentColorClass="text-[#D5360C]"
          />

          {isOpen && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setIsOpen(false)}
              className="mb-10 inline-flex w-fit items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB] px-4 py-2 text-xs font-bold text-[#141414] shadow-[3px_3px_0px_#141414] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#F4B942] sm:mb-12"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Close Envelope</span>
            </motion.button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* CLOSED STATE: Centered Tactile Warm Cream Airmail Envelope */
            <motion.div
              key="envelope-closed"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center justify-center py-6"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => setIsOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setIsOpen(true)
                  }
                }}
                aria-label="Open wax-sealed publication envelope to read 4 papers and articles"
                className="group relative w-full max-w-xl cursor-pointer pt-10 select-none focus:outline-none"
              >
                {/* Colorful Top Edges of the 4 Papers Peeking Out */}
                <div
                  aria-hidden="true"
                  className="mx-auto flex w-[86%] flex-col items-center transition-transform duration-300 group-hover:-translate-y-2.5"
                >
                  <div className="h-3 w-[88%] rounded-t-lg border-x-[1.5px] border-t-[1.5px] border-[#141414] bg-[#1F9D8B]" />
                  <div className="-mt-1 h-3 w-[93%] rounded-t-lg border-x-[1.5px] border-t-[1.5px] border-[#141414] bg-[#F4B942]" />
                  <div className="-mt-1 h-3.5 w-[97%] rounded-t-lg border-x-[1.5px] border-t-[1.5px] border-[#141414] bg-[#2347F0]" />
                  <div className="-mt-1 h-4 w-full rounded-t-lg border-x-[1.5px] border-t-[1.5px] border-[#141414] bg-[#FAF4EB]" />
                </div>

                {/* Main Airmail Envelope Body */}
                <div className="relative overflow-hidden rounded-2xl border-[2px] border-[#141414] bg-[#FAF4EB] p-3 shadow-[7px_7px_0px_#141414] transition-transform duration-200 group-hover:-translate-y-1">
                  {/* Diagonal Burnt Orange & Cobalt Blue Airmail Border */}
                  <div className="airmail-stripes rounded-xl p-2">
                    <div className="relative flex min-h-[250px] flex-col justify-between rounded-lg border-[1.5px] border-[#141414] bg-[#FAF4EB] p-5 sm:min-h-[275px] sm:p-6">
                      {/* Top Triangular Flap SVG in 3D Perspective */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden"
                      >
                        <svg
                          viewBox="0 0 400 130"
                          preserveAspectRatio="none"
                          className="h-full w-full"
                        >
                          <polygon
                            points="0,0 400,0 200,115"
                            fill="#F3E8D8"
                            stroke="#141414"
                            strokeWidth="2.5"
                          />
                        </svg>
                      </div>

                      {/* Top Row: Postage Stamp + Airmail Stamp */}
                      <div className="relative z-10 flex items-start justify-between">
                        <span
                          className="rounded-md border-[1.5px] border-[#2347F0] px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-[#2347F0] uppercase"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          PAR AVION · PRESS
                        </span>

                        {/* Miniature SVG Postage Stamp */}
                        <div className="flex flex-col items-center rounded-md border-[1.5px] border-dashed border-[#141414] bg-[#F4B942] px-2.5 py-1.5 text-center shadow-[2px_2px_0px_#141414]">
                          <span
                            className="text-[9px] font-bold tracking-wider text-[#141414]"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            TCET · PRESS
                          </span>
                          <span
                            className="text-[8px] font-bold text-[#D5360C]"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            04 ITEMS
                          </span>
                        </div>
                      </div>

                      {/* Center 3D-Styled Burnt Orange Wax Seal ("IY") */}
                      <div className="relative z-20 my-3 flex flex-col items-center justify-center">
                        <motion.div
                          whileHover={{ scale: 1.08, rotate: -6 }}
                          whileTap={{ scale: 0.92 }}
                          className="relative flex h-20 w-20 items-center justify-center rounded-full border-[2px] border-[#141414] bg-[#D5360C] text-[#FAF4EB] shadow-[4px_4px_0px_#141414]"
                        >
                          <div className="flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-dashed border-[#FAF4EB]/65">
                            <span
                              className="text-xl font-extrabold tracking-tight"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              IY
                            </span>
                          </div>
                        </motion.div>
                      </div>

                      {/* Bottom Address Line */}
                      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t-[1.5px] border-dashed border-[#141414]/25 pt-3">
                        <span
                          className="text-xs font-bold text-[#141414]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          TO: CURIOUS READERS
                        </span>
                        <span
                          className="text-[11px] font-bold text-[#D5360C]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          UNSEAL DISPATCH →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gentle Floating Prompt */}
              <motion.button
                type="button"
                onClick={() => setIsOpen(true)}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-6 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB] px-5 py-2 text-xs font-bold text-[#141414] shadow-[3px_3px_0px_#141414] transition-colors hover:bg-[#F4B942]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span className="h-2 w-2 rounded-full bg-[#D5360C]" />
                <span>Click wax seal to open (4 Publications)</span>
              </motion.button>
            </motion.div>
          ) : (
            /* OPEN STATE: Unfolded Envelope Flap + 2x2 Fan-Out Editorial Stationery Grid */
            <motion.div
              key="envelope-open"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Unfolded Envelope Header Strip */}
              <motion.div
                initial={{ opacity: 0, rotateX: -75 }}
                animate={{ opacity: 1, rotateX: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'bottom center' }}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-[#141414] bg-[#FAF4EB] px-5 py-3 shadow-[4px_4px_0px_#141414]"
              >
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full border border-[#141414] bg-[#1F9D8B]" />
                  <span
                    className="text-xs font-bold tracking-wider text-[#141414] uppercase"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    SEAL BROKEN · 4 PUBLICATIONS EXTRACTED
                  </span>
                </div>
                <span
                  className="text-[11px] font-bold text-[#4A453F]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  TCET PRESS ARCHIVE
                </span>
              </motion.div>

              {/* 2x2 Stationery Cards Grid (NO External Links) */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {PAPERS_AND_ARTICLES.map((paper, idx) => (
                  <motion.article
                    key={paper.id}
                    initial={{ opacity: 0, y: 48, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 230,
                      damping: 22,
                      delay: idx * 0.08,
                    }}
                    className="flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-[#141414] bg-[#FAF4EB] shadow-[5px_5px_0px_#141414]"
                  >
                    {/* Colored Stationery Top Accent Bar */}
                    <div
                      className={`h-3 w-full border-b-[1.5px] border-[#141414] ${PAPER_ACCENTS[paper.accent]}`}
                    />

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p
                            className="text-[11px] font-bold tracking-wider text-[#4A453F]"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {paper.meta}
                          </p>

                          <span
                            className={`rounded-md border-[1.5px] border-[#141414] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${
                              paper.category === 'RESEARCH PAPER'
                                ? 'bg-[#D5360C] text-[#FAF4EB]'
                                : 'bg-[#F4B942] text-[#141414]'
                            }`}
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {paper.category}
                          </span>
                        </div>

                        <h3
                          className="mt-3 text-xl leading-snug font-extrabold text-[#141414]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {paper.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed font-normal text-[#4A453F]">
                          {paper.description}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
