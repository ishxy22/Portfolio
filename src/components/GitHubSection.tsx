import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Code2, Flame, GitCommitHorizontal } from 'lucide-react'
import { PORTFOLIO_PROFILE, takeUforwardProfile } from '../data/portfolio'
import {
  IsometricSkyline,
  type SkylineDay,
  type SkylineLevelStyle,
} from './IsometricSkyline'
import { SectionHeader } from './SectionHeader'

interface JogruberResponse {
  total?: Record<string, number>
  contributions?: Array<{
    date: string
    count: number
    level: number
  }>
}

const GITHUB_LEVEL_STYLES: Record<0 | 1 | 2 | 3 | 4, SkylineLevelStyle> = {
  0: { top: '#E8DFD1', left: '#DCD2C2', right: '#CFC4B2', height: 4, label: '0' },
  1: { top: '#F7B992', left: '#EC9E70', right: '#DF8A58', height: 14, label: '1–2' },
  2: { top: '#F2833A', left: '#E06D23', right: '#C95A13', height: 28, label: '3–5' },
  3: { top: '#D5360C', left: '#B62C08', right: '#972204', height: 46, label: '6–9' },
  4: { top: '#2347F0', left: '#1A38C4', right: '#132B9B', height: 68, label: '10+' },
}

const TUF_LEVEL_STYLES: Record<0 | 1 | 2 | 3 | 4, SkylineLevelStyle> = {
  0: { top: '#E8DFD1', left: '#DCD2C2', right: '#CFC4B2', height: 4, label: '0' },
  1: { top: '#93ADFA', left: '#6F8EF0', right: '#5473DC', height: 15, label: '1' },
  2: { top: '#2347F0', left: '#1A38C4', right: '#132B9B', height: 30, label: '2–3' },
  3: { top: '#F4B942', left: '#DFA32E', right: '#C78E1C', height: 48, label: '4–5' },
  4: { top: '#D5360C', left: '#B62C08', right: '#972204', height: 68, label: '6+' },
}

function clampLevel(val: number): 0 | 1 | 2 | 3 | 4 {
  if (val <= 0) return 0
  if (val === 1) return 1
  if (val === 2) return 2
  if (val === 3) return 3
  return 4
}

function buildFallbackGitHubData(): { days: SkylineDay[]; total: number } {
  const days: SkylineDay[] = []
  const today = new Date()
  const totalDays = 364
  let sum = 0

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    const iso = d.toISOString().slice(0, 10)
    const seed = Math.sin(i * 17.31 + 42.19) * 43758.5453
    const frac = seed - Math.floor(seed)

    let level: 0 | 1 | 2 | 3 | 4 = 0
    let count = 0

    if (frac > 0.34) {
      if (frac > 0.9) {
        level = 4
        count = 10 + Math.floor((frac - 0.9) * 40)
      } else if (frac > 0.76) {
        level = 3
        count = 6 + Math.floor((frac - 0.76) * 20)
      } else if (frac > 0.56) {
        level = 2
        count = 3 + Math.floor((frac - 0.56) * 15)
      } else {
        level = 1
        count = 1 + Math.floor((frac - 0.34) * 9)
      }
    }

    sum += count
    days.push({ date: iso, count, level })
  }

  return { days, total: sum }
}

type ActivityTab = 'github' | 'tuf'

export function GitHubSection() {
  const [activeTab, setActiveTab] = useState<ActivityTab>('github')
  const [githubDays, setGithubDays] = useState<SkylineDay[]>(
    () => buildFallbackGitHubData().days
  )
  const [githubTotal, setGithubTotal] = useState<number>(
    () => buildFallbackGitHubData().total
  )
  const [hoveredDay, setHoveredDay] = useState<SkylineDay | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${PORTFOLIO_PROFILE.githubUsername}?y=last`,
          { signal: controller.signal }
        )
        if (!res.ok) throw new Error('API unavailable')

        const data: JogruberResponse = await res.json()
        if (Array.isArray(data.contributions) && data.contributions.length > 0) {
          const normalized: SkylineDay[] = data.contributions.map((entry) => ({
            date: entry.date,
            count: entry.count,
            level: clampLevel(entry.level),
          }))

          const apiTotal =
            data.total?.lastYear ??
            Object.values(data.total ?? {})[0] ??
            normalized.reduce((acc, d) => acc + d.count, 0)

          setGithubDays(normalized)
          setGithubTotal(apiTotal)
        }
      } catch {
        // Silently keep deterministic fallback dataset
      }
    }

    fetchContributions()
    return () => controller.abort()
  }, [])

  const githubActiveDays = useMemo(
    () => githubDays.filter((d) => d.count > 0).length,
    [githubDays]
  )

  const tufTotalDiff =
    takeUforwardProfile.difficulty.easy +
    takeUforwardProfile.difficulty.medium +
    takeUforwardProfile.difficulty.hard || 1

  const easyPct = Math.round(
    (takeUforwardProfile.difficulty.easy / tufTotalDiff) * 100
  )
  const mediumPct = Math.round(
    (takeUforwardProfile.difficulty.medium / tufTotalDiff) * 100
  )
  const hardPct = Math.max(0, 100 - easyPct - mediumPct)

  const handleTabChange = (tab: ActivityTab) => {
    setHoveredDay(null)
    setActiveTab(tab)
  }

  return (
    <section
      id="github"
      className="relative overflow-x-clip py-20 pb-28 sm:py-28 sm:pb-36"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader
            index="07"
            eyebrow="ACTIVITY"
            title="Commits &"
            accentWord="DSA skyline"
            accentColorClass="text-[#2347F0]"
          />

          {/* Compact Dual-Profile Summary Strip visible immediately */}
          <div
            className="mb-10 flex flex-wrap items-center gap-2.5 sm:mb-12"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <button
              type="button"
              onClick={() => handleTabChange('github')}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB] px-3.5 py-1.5 text-[11px] font-bold text-[#141414] shadow-[2px_2px_0px_#141414] transition-transform hover:-translate-y-0.5 hover:bg-[#F4B942]"
            >
              <span className="h-2 w-2 rounded-full bg-[#2347F0]" />
              <span>GitHub · @{PORTFOLIO_PROFILE.githubUsername}</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabChange('tuf')}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB] px-3.5 py-1.5 text-[11px] font-bold text-[#141414] shadow-[2px_2px_0px_#141414] transition-transform hover:-translate-y-0.5 hover:bg-[#F4B942]"
            >
              <span className="h-2 w-2 rounded-full bg-[#D5360C]" />
              <span>takeUforward · @{takeUforwardProfile.username}</span>
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border-[2px] border-[#141414] bg-[#FAF4EB] p-6 shadow-[5px_5px_0px_#141414] sm:p-8"
        >
          {/* Segmented Toggle Switch */}
          <div className="flex flex-col justify-between gap-4 border-b-[1.5px] border-[#141414]/15 pb-6 lg:flex-row lg:items-center">
            <div
              role="tablist"
              aria-label="Activity profile tabs"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border-[1.5px] border-[#141414] bg-[#F3E8D8] p-1.5 shadow-[3px_3px_0px_#141414]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'github'}
                onClick={() => handleTabChange('github')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                  activeTab === 'github'
                    ? 'border-[1.5px] border-[#141414] bg-[#2347F0] text-[#FAF4EB] shadow-[2px_2px_0px_#141414]'
                    : 'text-[#141414] hover:bg-[#FAF4EB]/70'
                }`}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <GitCommitHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub Commits (@{PORTFOLIO_PROFILE.githubUsername})</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'tuf'}
                onClick={() => handleTabChange('tuf')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                  activeTab === 'tuf'
                    ? 'border-[1.5px] border-[#141414] bg-[#D5360C] text-[#FAF4EB] shadow-[2px_2px_0px_#141414]'
                    : 'text-[#141414] hover:bg-[#FAF4EB]/70'
                }`}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>takeUforward DSA (@{takeUforwardProfile.username})</span>
              </button>
            </div>

            {activeTab === 'github' ? (
              <a
                href={PORTFOLIO_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-[#141414] bg-[#2347F0] px-5 py-2.5 text-xs font-bold text-[#FAF4EB] shadow-[3px_3px_0px_#141414] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#D5360C]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span>View @{PORTFOLIO_PROFILE.githubUsername} on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <a
                href={takeUforwardProfile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-[#141414] bg-[#D5360C] px-5 py-2.5 text-xs font-bold text-[#FAF4EB] shadow-[3px_3px_0px_#141414] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#2347F0]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span>View @{takeUforwardProfile.username} on takeUforward</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'github' ? (
              <motion.div
                key="tab-github"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className="rounded-xl border-[1.5px] border-[#141414] bg-[#F4B942] px-4 py-2 shadow-[3px_3px_0px_#141414]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    <span className="block text-[10px] font-bold tracking-wider text-[#141414]/75 uppercase">
                      Total Contributions
                    </span>
                    <span className="text-lg font-bold text-[#141414]">
                      {githubTotal.toLocaleString()}
                    </span>
                  </div>

                  <div
                    className="rounded-xl border-[1.5px] border-[#141414] bg-[#F3E8D8] px-4 py-2 shadow-[3px_3px_0px_#141414]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    <span className="block text-[10px] font-bold tracking-wider text-[#4A453F] uppercase">
                      Active Days
                    </span>
                    <span className="text-lg font-bold text-[#141414]">
                      {githubActiveDays}
                    </span>
                  </div>
                </div>

                <IsometricSkyline
                  days={githubDays}
                  levels={GITHUB_LEVEL_STYLES}
                  hoveredDay={hoveredDay}
                  onHoverDay={setHoveredDay}
                  ariaLabel="3D Isometric GitHub contribution skyline for ishxy22"
                  unitSingular="contribution"
                  unitPlural="contributions"
                  subtitleLabel="LAST 32 WEEKS · GITHUB ISOMETRIC SKYLINE"
                />
              </motion.div>
            ) : (
              <motion.div
                key="tab-tuf"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6"
              >
                {/* TUF Stat Pills + Easy/Medium/Hard Breakdown */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                  <div className="flex flex-wrap items-stretch gap-3 lg:col-span-5">
                    <div
                      className="flex-1 rounded-xl border-[1.5px] border-[#141414] bg-[#2347F0] px-4 py-3 text-[#FAF4EB] shadow-[3px_3px_0px_#141414]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      <span className="block text-[10px] font-bold tracking-wider text-[#FAF4EB]/80 uppercase">
                        Problems Solved
                      </span>
                      <span className="mt-1 block text-2xl font-bold">
                        {takeUforwardProfile.problemsSolved}
                      </span>
                    </div>

                    <div
                      className="flex-1 rounded-xl border-[1.5px] border-[#141414] bg-[#F4B942] px-4 py-3 text-[#141414] shadow-[3px_3px_0px_#141414]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      <span className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#141414]/80 uppercase">
                        <Flame className="h-3 w-3 text-[#D5360C]" aria-hidden="true" />
                        DSA Streak
                      </span>
                      <span className="mt-1 block text-2xl font-bold">
                        {takeUforwardProfile.dsaStreak} days
                      </span>
                    </div>
                  </div>

                  {/* Color-Coded Easy / Medium / Hard Bars */}
                  <div className="rounded-xl border-[1.5px] border-[#141414] bg-[#F3E8D8] p-4 shadow-[3px_3px_0px_#141414] lg:col-span-7">
                    <div
                      className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#141414]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      <span>DIFFICULTY BREAKDOWN</span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 text-[#141414]">
                          <span className="h-2.5 w-2.5 rounded-full border border-[#141414] bg-[#1F9D8B]" />
                          Easy: {takeUforwardProfile.difficulty.easy}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#141414]">
                          <span className="h-2.5 w-2.5 rounded-full border border-[#141414] bg-[#F4B942]" />
                          Med: {takeUforwardProfile.difficulty.medium}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#141414]">
                          <span className="h-2.5 w-2.5 rounded-full border border-[#141414] bg-[#D5360C]" />
                          Hard: {takeUforwardProfile.difficulty.hard}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex h-4 w-full overflow-hidden rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB]">
                      <div
                        style={{ width: `${easyPct}%` }}
                        className="h-full border-r border-[#141414] bg-[#1F9D8B]"
                        title={`Easy: ${takeUforwardProfile.difficulty.easy}`}
                      />
                      <div
                        style={{ width: `${mediumPct}%` }}
                        className="h-full border-r border-[#141414] bg-[#F4B942]"
                        title={`Medium: ${takeUforwardProfile.difficulty.medium}`}
                      />
                      <div
                        style={{ width: `${hardPct}%` }}
                        className="h-full bg-[#D5360C]"
                        title={`Hard: ${takeUforwardProfile.difficulty.hard}`}
                      />
                    </div>

                    {/* Core Topic Badges */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {takeUforwardProfile.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full border border-[#141414] bg-[#FAF4EB] px-2.5 py-0.5 text-[10px] font-bold text-[#141414]"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <IsometricSkyline
                  days={takeUforwardProfile.dailyActivity}
                  levels={TUF_LEVEL_STYLES}
                  hoveredDay={hoveredDay}
                  onHoverDay={setHoveredDay}
                  ariaLabel="3D Isometric takeUforward DSA activity skyline for ishyy2208"
                  unitSingular="problem solved"
                  unitPlural="problems solved"
                  subtitleLabel="LAST 32 WEEKS · TAKEUFORWARD DSA SKYLINE"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
