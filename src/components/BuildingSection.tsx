import { motion } from 'framer-motion'
import { ArrowUpRight, GitBranch } from 'lucide-react'
import { BUILDING_NOW, type BrickTheme } from '../data/portfolio'
import { ProjectIcon } from './ProjectIcon'
import { SectionHeader } from './SectionHeader'

interface BrickStyleConfig {
  bg: string
  studBg: string
  text: string
  subtext: string
  tagBg: string
  githubBtn: string
  disabledBtn: string
  iconAccent: string
  iconInk: string
  iconBox: string
}

const BRICK_STYLES: Record<BrickTheme, BrickStyleConfig> = {
  orange: {
    bg: 'bg-[#D5360C]',
    studBg: 'bg-[#D5360C]',
    text: 'text-[#FAF4EB]',
    subtext: 'text-[#FAF4EB]/92',
    tagBg: 'border-[#141414] bg-[#FAF4EB] text-[#141414]',
    githubBtn: 'border-[#141414] bg-[#FAF4EB] text-[#141414] hover:bg-[#F4B942]',
    disabledBtn: 'border-[#FAF4EB]/60 bg-[#141414]/20 text-[#FAF4EB]/85',
    iconAccent: '#D5360C',
    iconInk: '#141414',
    iconBox: 'border-[1.5px] border-[#141414] bg-[#FAF4EB]',
  },
  cobalt: {
    bg: 'bg-[#2347F0]',
    studBg: 'bg-[#2347F0]',
    text: 'text-[#FAF4EB]',
    subtext: 'text-[#FAF4EB]/92',
    tagBg: 'border-[#141414] bg-[#F4B942] text-[#141414]',
    githubBtn: 'border-[#141414] bg-[#FAF4EB] text-[#141414] hover:bg-[#F4B942]',
    disabledBtn: 'border-[#FAF4EB]/60 bg-[#141414]/20 text-[#FAF4EB]/85',
    iconAccent: '#2347F0',
    iconInk: '#141414',
    iconBox: 'border-[1.5px] border-[#141414] bg-[#FAF4EB]',
  },
  cream: {
    bg: 'bg-[#FAF4EB]',
    studBg: 'bg-[#FAF4EB]',
    text: 'text-[#141414]',
    subtext: 'text-[#4A453F]',
    tagBg: 'border-[#141414] bg-[#F3E8D8] text-[#141414]',
    githubBtn: 'border-[#141414] bg-[#2347F0] text-[#FAF4EB] hover:bg-[#D5360C]',
    disabledBtn: 'border-[#141414]/40 bg-[#F3E8D8]/70 text-[#4A453F]',
    iconAccent: '#D5360C',
    iconInk: '#141414',
    iconBox: 'border-[1.5px] border-[#141414] bg-[#F3E8D8]',
  },
  marigold: {
    bg: 'bg-[#F4B942]',
    studBg: 'bg-[#F4B942]',
    text: 'text-[#141414]',
    subtext: 'text-[#141414]/85',
    tagBg: 'border-[#141414] bg-[#FAF4EB] text-[#141414]',
    githubBtn: 'border-[#141414] bg-[#141414] text-[#FAF4EB] hover:bg-[#D5360C]',
    disabledBtn: 'border-[#141414]/45 bg-[#FAF4EB]/50 text-[#141414]/75',
    iconAccent: '#D5360C',
    iconInk: '#141414',
    iconBox: 'border-[1.5px] border-[#141414] bg-[#FAF4EB]',
  },
  mint: {
    bg: 'bg-[#1F9D8B]',
    studBg: 'bg-[#1F9D8B]',
    text: 'text-[#FAF4EB]',
    subtext: 'text-[#FAF4EB]/92',
    tagBg: 'border-[#141414] bg-[#FAF4EB] text-[#141414]',
    githubBtn: 'border-[#141414] bg-[#FAF4EB] text-[#141414] hover:bg-[#F4B942]',
    disabledBtn: 'border-[#FAF4EB]/60 bg-[#141414]/20 text-[#FAF4EB]/85',
    iconAccent: '#1F9D8B',
    iconInk: '#141414',
    iconBox: 'border-[1.5px] border-[#141414] bg-[#FAF4EB]',
  },
  openmrs: {
    bg: 'bg-[#FAF4EB]',
    studBg: 'bg-[#2347F0]',
    text: 'text-[#141414]',
    subtext: 'text-[#4A453F]',
    tagBg: 'border-[#141414] bg-[#EDF2FF] text-[#2347F0]',
    githubBtn: 'border-[#141414] bg-[#D5360C] text-[#FAF4EB] hover:bg-[#2347F0]',
    disabledBtn: 'border-[#141414]/40 bg-[#F3E8D8] text-[#4A453F]',
    iconAccent: '#D5360C',
    iconInk: '#141414',
    iconBox: 'border-[1.5px] border-[#141414] bg-[#EDF2FF]',
  },
}

export function BuildingSection() {
  return (
    <section
      id="building"
      className="relative py-20 pb-28 sm:py-28 sm:pb-36"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeader
          index="02"
          eyebrow="WORKSHOP"
          title="Currently"
          accentWord="building"
          accentColorClass="text-[#2347F0]"
          subtitle="Snap-together bricks from active engineering pipelines"
        />

        <div className="grid grid-cols-1 gap-x-6 gap-y-9 pt-2 md:grid-cols-2">
          {BUILDING_NOW.map((item, idx) => {
            const style = BRICK_STYLES[item.theme]
            const isOpenMrs = Boolean(item.isOpenSourcePr)

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: -40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 18,
                  delay: idx * 0.06,
                }}
                whileHover={{ y: -4 }}
                className={`group relative flex flex-col ${
                  isOpenMrs ? 'md:col-span-2' : ''
                }`}
              >
                {/* Raised LEGO Studs Seamlessly Attached Along Top Edge */}
                <div
                  aria-hidden="true"
                  className={`grid gap-3 px-6 sm:gap-5 sm:px-8 ${
                    isOpenMrs ? 'grid-cols-4 md:grid-cols-8' : 'grid-cols-4'
                  }`}
                >
                  {(isOpenMrs
                    ? [0, 1, 2, 3, 4, 5, 6, 7]
                    : [0, 1, 2, 3]
                  ).map((stud) => (
                    <div
                      key={stud}
                      className={`h-3.5 rounded-t-md border-x-[1.5px] border-t-[1.5px] border-[#141414] shadow-[inset_0_2px_0_rgba(255,255,255,0.35)] ${
                        stud >= 4 ? 'hidden md:block' : ''
                      } ${style.studBg}`}
                    />
                  ))}
                </div>

                {/* Main Molded Brick Body */}
                <div
                  className={`flex flex-1 flex-col justify-between rounded-2xl border-[1.5px] border-[#141414] p-6 shadow-[5px_5px_0px_#141414] transition-shadow duration-200 group-hover:shadow-[8px_8px_0px_#141414] ${
                    isOpenMrs ? 'ring-2 ring-[#2347F0] ring-offset-2 ring-offset-[#F3E8D8]' : ''
                  } ${style.bg}`}
                >
                  <div>
                    {/* Top Row: SVG Icon + Title + Optional OPEN SOURCE Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <ProjectIcon
                          id={item.iconId}
                          className="h-11 w-11 shadow-[2px_2px_0px_#141414]"
                          accentColor={style.iconAccent}
                          inkColor={style.iconInk}
                          boxClassName={style.iconBox}
                        />
                        <h3
                          className={`text-xl leading-tight font-extrabold ${style.text}`}
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {item.title}
                        </h3>
                      </div>

                      {item.badge && (
                        <span
                          className="shrink-0 rounded-full border-[1.5px] border-[#141414] bg-[#D5360C] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#FAF4EB] uppercase shadow-[2px_2px_0px_#141414]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className={`mt-4 text-sm leading-relaxed font-medium ${style.subtext}`}>
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Row: Action Buttons + Domain Tag */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-[1.5px] border-[#141414]/20 pt-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {item.isOpenSourcePr && item.prUrl ? (
                        <a
                          href={item.prUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-4 py-1.5 text-xs font-bold shadow-[2px_2px_0px_#141414] transition-transform duration-150 hover:-translate-y-0.5 ${style.githubBtn}`}
                        >
                          <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{item.prLabel || 'View PR / Trunk'}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <>
                          <a
                            href={item.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-4 py-1.5 text-xs font-bold shadow-[2px_2px_0px_#141414] transition-transform duration-150 hover:-translate-y-0.5 ${style.githubBtn}`}
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>

                          <button
                            type="button"
                            disabled
                            aria-disabled="true"
                            className={`inline-flex cursor-not-allowed items-center gap-2 rounded-full border-[1.5px] border-dashed px-3.5 py-1.5 text-xs font-bold ${style.disabledBtn}`}
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            <span className="relative flex h-2 w-2">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F4B942] opacity-80" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F4B942]" />
                            </span>
                            <span>Assembling...</span>
                          </button>
                        </>
                      )}
                    </div>

                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wider ${style.tagBg}`}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {item.domainTag}
                    </span>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
