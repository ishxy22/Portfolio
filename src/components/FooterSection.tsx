import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Check, Copy, Mail } from 'lucide-react'
import { PORTFOLIO_PROFILE } from '../data/portfolio'

function GitHubGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedInGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function FooterSection() {
  const [copied, setCopied] = useState(false)
  const footerWrapRef = useRef<HTMLDivElement | null>(null)

  // Grand Finale Cobalt Footer Expansion tied to scroll
  const { scrollYProgress } = useScroll({
    target: footerWrapRef,
    offset: ['start end', 'end end'],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.35,
  })
  const footerScale = useTransform(smooth, [0, 1], [0.92, 1])
  const footerRadius = useTransform(smooth, [0, 1], [48, 32])
  const headingY = useTransform(smooth, [0, 1], [36, 0])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2600)
    return () => window.clearTimeout(timer)
  }, [copied])

  const handleCopyEmail = async () => {
    const email = PORTFOLIO_PROFILE.links.email
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
    }
  }

  return (
    <div
      ref={footerWrapRef}
      className="relative z-[8] -mt-8 bg-[#EDF2FF] pt-2"
    >
      <motion.footer
        id="contact"
        style={{
          scale: footerScale,
          borderTopLeftRadius: footerRadius,
          borderTopRightRadius: footerRadius,
          transformOrigin: 'bottom center',
        }}
        className="relative overflow-hidden border-t-[2px] border-[#141414] bg-[#2347F0] pt-20 pb-24 text-[#FAF4EB] shadow-[0_-12px_36px_rgba(20,20,20,0.12)] will-change-transform sm:pt-24 sm:pb-24"
      >
        {/* Subtle matte grain overlay */}
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-multiply"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <motion.div style={{ y: headingY }} className="will-change-transform">
              <div
                className="mb-4 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#F4B942] px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#141414] uppercase shadow-[3px_3px_0px_#141414]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span className="h-2 w-2 rounded-full bg-[#D5360C]" />
                <span>08 — REACH OUT</span>
              </div>

              <h2
                className="text-4xl leading-[1.02] font-extrabold text-[#FAF4EB] sm:text-5xl lg:text-6xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Let’s build{' '}
                <span
                  className="font-normal text-[#F4B942] italic"
                  style={{ fontFamily: 'var(--font-serif-accent)' }}
                >
                  something cool.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed font-medium text-[#EDF2FF] sm:text-lg">
                {PORTFOLIO_PROFILE.closingLine}
              </p>
            </motion.div>

            {/* Tactile Warm Cream Icon & Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PORTFOLIO_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-[1.5px] border-[#141414] bg-[#FAF4EB] text-[#141414] shadow-[3px_3px_0px_#141414] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F4B942]"
              >
                <GitHubGlyph />
              </a>

              <a
                href={PORTFOLIO_PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-[1.5px] border-[#141414] bg-[#FAF4EB] text-[#141414] shadow-[3px_3px_0px_#141414] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F4B942]"
              >
                <LinkedInGlyph />
              </a>

              <a
                href={`mailto:${PORTFOLIO_PROFILE.links.email}`}
                aria-label={`Email ${PORTFOLIO_PROFILE.links.email}`}
                title="Send Email"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-[1.5px] border-[#141414] bg-[#FAF4EB] text-[#141414] shadow-[3px_3px_0px_#141414] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#D5360C] hover:text-[#FAF4EB]"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-12 items-center gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB] px-5 text-xs font-bold text-[#141414] shadow-[3px_3px_0px_#141414] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#D5360C] hover:text-[#FAF4EB]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {copied ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

          {/* Crisp Bottom Credit Bar */}
          <div
            className="mt-12 flex flex-col items-start justify-between gap-3 border-t-[1.5px] border-[#FAF4EB]/25 pt-6 text-xs font-bold text-[#EDF2FF] sm:flex-row sm:items-center"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <p>{PORTFOLIO_PROFILE.footerCredit}</p>
            <p className="text-[#FAF4EB]/90">{PORTFOLIO_PROFILE.links.email}</p>
          </div>
        </div>
      </motion.footer>

      {/* Snappy Floating Marigold Yellow Toast (outside transformed footer!) */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-4 bottom-24 z-50 flex items-center gap-2.5 rounded-full border-[1.5px] border-[#141414] bg-[#F4B942] px-5 py-2.5 text-xs font-bold text-[#141414] shadow-[4px_4px_0px_#141414] sm:right-6"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <span className="h-2.5 w-2.5 rounded-full border border-[#141414] bg-[#D5360C]" />
            <span>Email copied!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
