import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

interface PaperSheetProps {
  children: ReactNode
  bgClass: string
  zClass: string
  className?: string
}

/**
 * Physical studio-board sheet with curved top edge and scroll-scrubbed depth
 * reveal (`scale: 0.965 -> 1`, `y: 28px -> 0px`) that works smoothly in both
 * scroll directions without clipping tall sections.
 */
export function PaperSheet({
  children,
  bgClass,
  zClass,
  className = '',
}: PaperSheetProps) {
  const sheetRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sheetRef,
    offset: ['start end', 'start 0.7'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.35,
  })

  const scale = useTransform(smoothProgress, [0, 1], [0.965, 1])
  const y = useTransform(smoothProgress, [0, 1], [28, 0])

  return (
    <div
      ref={sheetRef}
      className={`relative -mt-8 overflow-x-clip rounded-t-[32px] border-t-[2px] border-[#141414] shadow-[0_-12px_36px_rgba(20,20,20,0.10)] md:rounded-t-[44px] ${bgClass} ${zClass} ${className}`}
    >
      <motion.div
        style={{ scale, y, transformOrigin: 'top center' }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
