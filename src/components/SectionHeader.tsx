import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: string
  accentWord: string
  accentColorClass?: string
  subtitle?: string
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  accentWord,
  accentColorClass = 'text-[#D5360C]',
  subtitle,
}: SectionHeaderProps) {
  const headerRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ['start end', 'start 0.62'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 24,
    mass: 0.35,
  })

  const titleX = useTransform(smooth, [0, 1], [-24, 0])
  const accentX = useTransform(smooth, [0, 1], [-18, 0])
  const opacity = useTransform(smooth, [0, 0.45, 1], [0.25, 0.9, 1])

  return (
    <div ref={headerRef} className="mb-10 flex flex-col gap-3 sm:mb-12">
      <motion.div
        style={{ opacity }}
        className="inline-flex w-fit items-center gap-2.5 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB] px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#141414] uppercase shadow-[2px_2px_0px_#141414]"
      >
        <span className="h-2 w-2 rounded-full bg-[#D5360C]" />
        <span style={{ fontFamily: 'var(--font-mono)' }}>
          {index} — {eyebrow}
        </span>
      </motion.div>

      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <motion.h2
          style={{
            x: titleX,
            opacity,
            fontFamily: 'var(--font-display)',
          }}
          className="text-3xl leading-[1.06] font-extrabold tracking-tight text-[#141414] will-change-transform sm:text-4xl lg:text-[2.85rem]"
        >
          <span>{title}</span>{' '}
          <motion.span
            style={{
              x: accentX,
              fontFamily: 'var(--font-serif-accent)',
            }}
            className={`inline-block font-normal italic will-change-transform ${accentColorClass}`}
          >
            {accentWord}
          </motion.span>
        </motion.h2>

        {subtitle && (
          <motion.p
            style={{ opacity, fontFamily: 'var(--font-mono)' }}
            className="max-w-md text-xs font-normal tracking-wide text-[#4A453F] sm:text-sm"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  )
}
