import { useMemo } from 'react'

export interface SkylineDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export interface SkylineLevelStyle {
  top: string
  left: string
  right: string
  height: number
  label: string
}

interface IsometricSkylineProps {
  days: SkylineDay[]
  levels: Record<0 | 1 | 2 | 3 | 4, SkylineLevelStyle>
  hoveredDay: SkylineDay | null
  onHoverDay: (day: SkylineDay | null) => void
  ariaLabel: string
  unitSingular: string
  unitPlural: string
  subtitleLabel: string
}

function formatReadableDate(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return dateStr
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function IsometricSkyline({
  days,
  levels,
  hoveredDay,
  onHoverDay,
  ariaLabel,
  unitSingular,
  unitPlural,
  subtitleLabel,
}: IsometricSkylineProps) {
  const skylineWeeks = useMemo(() => {
    const recent = days.slice(-32 * 7)
    const cols: SkylineDay[][] = []
    for (let i = 0; i < recent.length; i += 7) {
      cols.push(recent.slice(i, i + 7))
    }
    return cols
  }, [days])

  const dx = 14
  const dy = 7.5
  const tileW = 12
  const tileH = 6.5
  const originX = 140
  const originY = 126

  const pillars = useMemo(() => {
    const list: Array<{
      day: SkylineDay
      col: number
      row: number
      cx: number
      cy: number
    }> = []

    skylineWeeks.forEach((week, col) => {
      week.forEach((day, row) => {
        const cx = originX + (col - row) * dx
        const cy = originY + (col + row) * dy
        list.push({ day, col, row, cx, cy })
      })
    })

    // Painter's algorithm back-to-front sorting
    list.sort((a, b) => a.col + a.row - (b.col + b.row))
    return list
  }, [skylineWeeks])

  return (
    <>
      <div className="mt-6 rounded-2xl border-[1.5px] border-[#141414] bg-[#F3E8D8]/65 p-3 sm:p-5">
        {/* Tooltip Header Bar */}
        <div className="mb-3 flex min-h-[34px] flex-wrap items-center justify-between gap-3">
          <span
            className="text-[11px] font-bold tracking-wider text-[#4A453F] uppercase"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {subtitleLabel}
          </span>

          {hoveredDay ? (
            <div
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#141414] px-3.5 py-1 text-xs font-bold text-[#FAF4EB] shadow-[2px_2px_0px_#D5360C]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-[#FAF4EB]"
                style={{ backgroundColor: levels[hoveredDay.level].top }}
              />
              <span>
                {formatReadableDate(hoveredDay.date)} · {hoveredDay.count}{' '}
                {hoveredDay.count === 1 ? unitSingular : unitPlural}
              </span>
            </div>
          ) : (
            <span
              className="hidden text-[11px] font-bold text-[#4A453F] sm:inline"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Hover any pillar to inspect
            </span>
          )}
        </div>

        <div className="overflow-x-auto pb-2">
          <svg
            viewBox="30 25 572 396"
            className="h-auto w-full min-w-[560px] select-none"
            role="img"
            aria-label={ariaLabel}
          >
            {pillars.map(({ day, cx, cy }) => {
              const cfg = levels[day.level]
              const h = cfg.height
              const isHovered = hoveredDay?.date === day.date
              const lift = isHovered ? 5 : 0
              const topY = cy - h - lift
              const baseY = cy - lift

              const topPoints = `${cx},${topY - tileH} ${cx + tileW},${topY} ${cx},${topY + tileH} ${cx - tileW},${topY}`
              const leftPoints = `${cx - tileW},${topY} ${cx},${topY + tileH} ${cx},${baseY + tileH} ${cx - tileW},${baseY}`
              const rightPoints = `${cx + tileW},${topY} ${cx},${topY + tileH} ${cx},${baseY + tileH} ${cx + tileW},${baseY}`

              return (
                <g
                  key={day.date}
                  onMouseEnter={() => onHoverDay(day)}
                  onMouseLeave={() => onHoverDay(null)}
                  onClick={() => onHoverDay(day)}
                  className="cursor-pointer transition-transform duration-150"
                >
                  <polygon
                    points={leftPoints}
                    fill={cfg.left}
                    stroke="#141414"
                    strokeWidth={isHovered ? '1.3' : '0.75'}
                    strokeLinejoin="round"
                  />
                  <polygon
                    points={rightPoints}
                    fill={cfg.right}
                    stroke="#141414"
                    strokeWidth={isHovered ? '1.3' : '0.75'}
                    strokeLinejoin="round"
                  />
                  <polygon
                    points={topPoints}
                    fill={isHovered ? '#FAF4EB' : cfg.top}
                    stroke="#141414"
                    strokeWidth={isHovered ? '1.5' : '0.75'}
                    strokeLinejoin="round"
                  />
                </g>
              )
            })}
          </svg>
        </div>
      </div>

      {/* Elevation Legend */}
      <div
        className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs font-bold text-[#4A453F]"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        <span>ELEVATION: FLAT → PEAK ACTIVITY</span>

        <div className="flex flex-wrap items-center gap-2.5">
          <span>Flat</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className="inline-block h-3.5 w-3.5 rounded border border-[#141414]"
              style={{ backgroundColor: levels[lvl].top }}
              title={`${levels[lvl].label} ${unitPlural}`}
            />
          ))}
          <span>Peak</span>
        </div>
      </div>
    </>
  )
}
