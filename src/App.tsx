import { useRef } from 'react'
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { BuildingSection } from './components/BuildingSection'
import { ExperienceSection } from './components/ExperienceSection'
import { ProjectsRadioSection } from './components/ProjectsRadioSection'
import { PapersSection } from './components/PapersSection'
import { AchievementsSection } from './components/AchievementsSection'
import { GitHubSection } from './components/GitHubSection'
import { FooterSection } from './components/FooterSection'
import { MusicPlayerWidget } from './components/MusicPlayerWidget'
import { PaperSheet } from './components/PaperSheet'
import { PrintRulerRail } from './components/PrintRulerRail'

export function App() {
  const sheetStackRef = useRef<HTMLDivElement | null>(null)

  // Hero "Art-Book Cover Peel" Transition driven by first sheet gliding upward
  const { scrollYProgress: peelProgress } = useScroll({
    target: sheetStackRef,
    offset: ['start end', 'start start'],
  })
  const smoothPeel = useSpring(peelProgress, {
    stiffness: 170,
    damping: 26,
    mass: 0.35,
  })
  const heroScale = useTransform(smoothPeel, [0, 1], [1, 0.92])
  const heroY = useTransform(smoothPeel, [0, 1], [0, 40])
  const heroOpacity = useTransform(smoothPeel, [0, 1], [1, 0.65])
  const heroRadius = useTransform(smoothPeel, [0, 1], [0, 28])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#141414] text-[#141414]">
        <Navbar />
        <PrintRulerRail />

        {/* Sticky Hero Art-Book Cover Layer */}
        <div className="sticky top-0 z-0 min-h-screen">
          <motion.div
            style={{
              scale: heroScale,
              y: heroY,
              opacity: heroOpacity,
              borderRadius: heroRadius,
              transformOrigin: 'top center',
            }}
            className="min-h-screen overflow-hidden will-change-transform"
          >
            <HeroSection />
          </motion.div>
        </div>

        {/* Stacked Physical Paper Sheets Gliding Up & Over Hero */}
        <main ref={sheetStackRef} className="relative z-10">
          <PaperSheet bgClass="bg-[#FAF4EB]" zClass="z-[1]">
            <AboutSection />
          </PaperSheet>

          <PaperSheet bgClass="bg-[#F3E8D8]" zClass="z-[2]">
            <BuildingSection />
          </PaperSheet>

          <PaperSheet bgClass="bg-[#EDF2FF]" zClass="z-[3]">
            <ExperienceSection />
          </PaperSheet>

          <PaperSheet bgClass="bg-[#FAF4EB]" zClass="z-[4]">
            <ProjectsRadioSection />
          </PaperSheet>

          <PaperSheet bgClass="bg-[#F3E8D8]" zClass="z-[5]">
            <PapersSection />
          </PaperSheet>

          <PaperSheet bgClass="bg-[#FAF4EB]" zClass="z-[6]">
            <AchievementsSection />
          </PaperSheet>

          <PaperSheet bgClass="bg-[#EDF2FF]" zClass="z-[7]">
            <GitHubSection />
          </PaperSheet>

          <FooterSection />
        </main>

        <MusicPlayerWidget />
      </div>
    </MotionConfig>
  )
}

export default App
