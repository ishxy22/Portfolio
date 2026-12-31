import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_LINKS, PORTFOLIO_PROFILE } from '../data/portfolio'

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('about')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hasScrolledPastHero, setHasScrolledPastHero] = useState(false)
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 28,
    mass: 0.25,
  })

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id)

    const handleScroll = () => {
      const scrollY = window.scrollY
      setHasScrolledPastHero(scrollY > window.innerHeight * 0.52)

      const probeY = window.innerHeight * 0.34
      let current = sectionIds[0]

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= probeY) {
          current = id
        }
      }

      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setMobileOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-3 sm:pt-4">
      <motion.nav
        aria-label="Primary Navigation"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        className="pointer-events-auto relative flex w-full max-w-4xl items-center justify-between gap-2 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB]/90 px-3 py-2 shadow-[3px_3px_0px_#141414] backdrop-blur-md sm:px-4"
      >
        {/* Razor-sharp 2.5px Burnt Orange Scroll Progress Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: 'left center' }}
            className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#D5360C]"
          />
        </div>
        {/* Left Brand Mark: Electric Cobalt "{ >_ IY }" Logo + ISHITA wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            setMobileOpen(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-full pr-1 whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="h-8 w-8 shrink-0 overflow-hidden rounded-[8px] border-[1.5px] border-[#141414] bg-[#2347F0] shadow-[2px_2px_0px_#141414] transition-shadow duration-150 group-hover:shadow-[3px_3px_0px_#141414]">
            <img
              src="/favicon.png"
              alt="Ishita Yadav Logo"
              className="h-full w-full scale-[1.06] object-cover"
            />
          </span>
          <span className="text-sm font-extrabold tracking-tight text-[#141414]">
            ISHITA
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = hasScrolledPastHero && activeSection === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(link.id)
                  }}
                  className={`relative inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'text-[#FAF4EB]'
                      : 'text-[#141414] hover:text-[#2347F0]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="light-nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#141414] bg-[#2347F0]"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href={PORTFOLIO_PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#141414] bg-[#D5360C] px-3.5 py-1.5 text-xs font-semibold text-[#FAF4EB] shadow-[2px_2px_0px_#141414] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[#141414] bg-[#F3E8D8] text-[#141414] transition-colors hover:bg-[#F4B942] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer on Warm Paper Cream */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 8, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="pointer-events-auto w-full max-w-sm rounded-2xl border-[1.5px] border-[#141414] bg-[#FAF4EB] p-3.5 shadow-[5px_5px_0px_#141414] lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = hasScrolledPastHero && activeSection === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(link.id)
                      }}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'border-[1.5px] border-[#141414] bg-[#2347F0] text-[#FAF4EB]'
                          : 'text-[#141414] hover:bg-[#F3E8D8]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span
                        className={`h-2 w-2 rounded-full border border-[#141414] ${
                          isActive ? 'bg-[#F4B942]' : 'bg-[#D5360C]/40'
                        }`}
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
