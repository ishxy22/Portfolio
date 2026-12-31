export type ProjectIconId =
  | 'payledger'
  | 'aaplahub'
  | 'networkgrid'
  | 'vqms'
  | 'socketrelay'
  | 'openmrs'
  | 'evway'
  | 'revsafe'
  | 'aegispay'
  | 'aura'
  | 'ampliflow'
  | 'levenshtein'
  | 'alphavault'
  | 'queuecure'
  | 'mediscan'
  | 'civicpulse'
  | 'crisisconnect'
  | 'sqlwarehouse'

export type BrickTheme = 'orange' | 'cobalt' | 'cream' | 'marigold' | 'mint' | 'openmrs'

export type TrackTheme = 'orange' | 'cobalt' | 'marigold' | 'mint' | 'ink'

export type AwardShape = 'rosette' | 'shield' | 'hexagon' | 'star' | 'badge'

export interface OngoingProject {
  id: string
  title: string
  description: string
  domainTag: string
  iconId: ProjectIconId
  theme: BrickTheme
  badge?: string
  githubUrl?: string
  isOpenSourcePr?: boolean
  prUrl?: string
  prLabel?: string
}

export interface BuiltProject {
  id: string
  title: string
  description: string
  stack: string[]
  liveUrl: string
  githubUrl: string
  iconId: ProjectIconId
  theme: TrackTheme
  frequency: string
  duration: string
  badge?: string
}

export interface MetroStation {
  id: string
  stationCode: string
  role: string
  organization: string
  period: string
  accent: 'orange' | 'cobalt' | 'marigold' | 'mint'
  isCurrent: boolean
}

export interface PaperArticle {
  id: string
  title: string
  meta: string
  category: 'RESEARCH PAPER' | 'ARTICLE'
  accent: 'orange' | 'cobalt' | 'marigold' | 'mint'
  description: string
}

export interface AchievementItem {
  id: string
  badge: string
  title: string
  detail: string
  shape: AwardShape
  color: 'orange' | 'cobalt' | 'marigold' | 'mint'
}

export interface NavLinkItem {
  id: string
  label: string
}

export interface TakeUForwardDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export const PORTFOLIO_PROFILE = {
  name: 'Ishita Yadav',
  firstName: 'ISHITA',
  lastName: 'YADAV',
  monogram: 'IY',
  greetingTag: "HEY, I'M",
  heroSubtitle: 'Building scalable systems, AI workflows & playful interfaces.',
  role: 'Full Stack & AI Systems Developer',
  photoUrl: '/profile.jpg',
  resumeUrl: '/resume.pdf',
  idBadgeHeader: 'DEVELOPER PASS',
  idBadgeEducation: "TCET '28 · 9.7 CGPA",
  idBadgeCode: 'ID: DEV-22',
  idBadgeBack: {
    base: 'Mumbai, India',
    fuel: 'Punjabi beats & late-night builds',
    status: 'Open to high-impact engineering collabs',
  },
  githubUsername: 'ishxy22',
  links: {
    github: 'https://github.com/ishxy22',
    linkedin: 'https://www.linkedin.com/in/ishita-yadav-22ish/',
    email: 'ishitayadavwork22@gmail.com',
    takeuforward: 'https://takeuforward.org/profile/ishyy2208',
  },
  aboutParagraphs: [
    'I’m an AI & Data Science undergrad at TCET (9.7 CGPA) obsessed with scalable backend architecture, full-stack systems, and enterprise data pipelines. Whether it’s building conflict-free Spring Boot APIs, autonomous FastAPI engines, or Medallion ETL workflows, I love turning messy system problems into clean, reliable software.',
    'When I’m not debugging race conditions or shipping hackathon builds, you’ll probably find me vibing to Punjabi music on loop, hunting down good street food in Mumbai, or tweaking a UI until the colors feel just right.',
  ],
  closingLine:
    'Always open for interesting engineering collabs, impactful roles, and good tech conversations. Say hi!',
  footerCredit: '© 2026 Ishita Yadav · Built with code, curiosity & Punjabi beats.',
} as const

export const MUSIC_TRACK = {
  title: 'Pani Da Rang',
  artist: 'Ayushmann Khurrana',
  src: '/music/pani-da-rang.mp3',
  defaultVolume: 0.35,
} as const

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'about', label: 'About' },
  { id: 'building', label: 'Building' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'papers', label: 'Papers' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'github', label: 'Activity' },
  { id: 'contact', label: 'Contact' },
]

export const TECH_STACK: string[] = [
  'Java',
  'Spring Boot',
  'Python',
  'FastAPI',
  'Go',
  'TypeScript',
  'React 18',
  'Next.js',
  'Node.js',
  'SQL Server',
  'PostgreSQL',
  'MongoDB',
  'WebSockets',
  'Docker',
  'Groq / LLMs',
  'UiPath',
]

export const BUILDING_NOW: OngoingProject[] = [
  {
    id: 'payledger',
    title: 'PayLedger',
    description:
      'Double-entry financial ledger and payment reconciliation engine built for atomic, auditable transaction integrity.',
    domainTag: 'fintech systems',
    iconId: 'payledger',
    theme: 'orange',
    githubUrl: 'https://github.com/ishxy22',
  },
  {
    id: 'aaplahub',
    title: 'AaplaHub',
    description:
      'Enterprise government interoperability middleware with canonical API mapping, strict RBAC, and consent-driven data isolation without legacy database migrations.',
    domainTag: 'middleware',
    iconId: 'aaplahub',
    theme: 'cobalt',
    githubUrl: 'https://github.com/ishxy22',
  },
  {
    id: 'vqms',
    title: 'Vendor Quotation Management System',
    description:
      'Multi-role Spring Boot & PostgreSQL procurement backend managing purchase requests, vendor quotations, and purchase orders.',
    domainTag: 'spring boot · backend',
    iconId: 'vqms',
    theme: 'marigold',
    githubUrl: 'https://github.com/ishxy22',
  },
  {
    id: 'socketrelay',
    title: 'SocketRelay',
    description:
      'Low-latency real-time WebSocket message relay and event-routing service designed for concurrent client synchronization.',
    domainTag: 'real-time systems',
    iconId: 'socketrelay',
    theme: 'mint',
    githubUrl: 'https://github.com/ishxy22',
  },
  {
    id: 'openmrs-trunk-6749',
    title: 'OpenMRS (openmrs-core · TRUNK-6749)',
    badge: 'OPEN SOURCE',
    description:
      'Core platform contribution to OpenMRS healthcare infrastructure, resolving issue TRUNK-6749 via Pull Request #6581.',
    domainTag: 'open source · java',
    iconId: 'openmrs',
    theme: 'openmrs',
    isOpenSourcePr: true,
    prUrl: 'https://github.com/openmrs/openmrs-core/pull/6581',
    prLabel: 'View PR / Trunk',
  },
]

export const EXPERIENCE_STATIONS: MetroStation[] = [
  {
    id: 'pragyaan',
    stationCode: 'STN 01',
    role: 'Associate Editor',
    organization: 'Pragyaan Magazine, TCET',
    period: 'July 2025 – July 2026',
    accent: 'marigold',
    isCurrent: false,
  },
  {
    id: 's4ds',
    stationCode: 'STN 02',
    role: 'Technical Intern',
    organization: 'S4DS',
    period: 'July 2025 – July 2026',
    accent: 'mint',
    isCurrent: false,
  },
  {
    id: 'mind-benders',
    stationCode: 'STN 03',
    role: 'Outreach Head',
    organization: 'Mind Benders AI Club, TCET',
    period: 'July 2025 – July 2026',
    accent: 'cobalt',
    isCurrent: false,
  },
  {
    id: 'gurutech',
    stationCode: 'STN 04',
    role: 'Application Developer 1 Intern',
    organization: 'Gurutech Netcom Pvt. Ltd.',
    period: 'Dec 2026 – Present',
    accent: 'orange',
    isCurrent: true,
  },
]

export const BUILT_PROJECTS: BuiltProject[] = [
  {
    id: 'evway',
    title: 'EvWay',
    description:
      'High-concurrency smart EV charging platform using optimistic database locking to prevent double-booking and sub-200ms bidirectional Spring WebSockets.',
    stack: ['Java', 'Spring Boot', 'WebSockets', 'MongoDB', 'Flutter'],
    liveUrl: 'https://theevway.vercel.app',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'evway',
    theme: 'orange',
    frequency: 'FM 104.2',
    duration: '03:18',
  },
  {
    id: 'revsafe-ai',
    title: 'RevSafe AI',
    description:
      'Autonomous payment revenue recovery engine with an intent-driven state machine and graceful circuit breaking for upstream HTTP 429 timeouts.',
    stack: ['Python', 'FastAPI', 'React 18', 'REST APIs'],
    liveUrl: 'https://github.com/ishxy22',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'revsafe',
    theme: 'cobalt',
    frequency: 'FM 102.6',
    duration: '02:54',
  },
  {
    id: 'aegispay',
    title: 'AegisPay',
    description:
      'Full-stack AI FinTech payment application integrating PayPal Sandbox APIs for intelligent, streamlined transaction workflows.',
    stack: ['Next.js', 'PayPal APIs', 'AI'],
    liveUrl: 'https://github.com/ishxy22',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'aegispay',
    theme: 'marigold',
    frequency: 'FM 98.8',
    duration: '02:41',
  },
  {
    id: 'aura-voice-agent',
    title: 'Aura Skincare Voice Agent',
    description:
      'Browser-based AI voice customer support assistant with natural barge-in interruption handling, LLM tool calling, and neural TTS.',
    stack: ['Next.js', 'Web Speech API', 'Groq / Gemini', 'Edge TTS'],
    liveUrl: 'https://github.com/ishxy22',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'aura',
    theme: 'mint',
    frequency: 'FM 96.4',
    duration: '03:05',
  },
  {
    id: 'ampliflow-workspace',
    title: 'Ampliflow Workspace',
    description:
      'Interactive SaaS workspace redesign featuring live auto-pause workflow simulation and account safety guardrails.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://ampliflow-beta-prototype.vercel.app',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'ampliflow',
    theme: 'ink',
    frequency: 'FM 94.0',
    duration: '02:29',
  },
  {
    id: 'fastest-levenshtein-go',
    title: 'fastest-levenshtein (Go Port)',
    badge: 'OPEN SOURCE',
    description:
      'Memory-safe pure Go port of the TypeScript library with WebAssembly compatibility, auditing and patching 4 hidden runtime vulnerabilities.',
    stack: ['Go', 'TypeScript', 'WebAssembly'],
    liveUrl: 'https://github.com/ishxy22',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'levenshtein',
    theme: 'cobalt',
    frequency: 'FM 92.5',
    duration: '03:42',
  },
  {
    id: 'alphavault',
    title: 'AlphaVault',
    description:
      'Investment portfolio rebalancing calculator utilizing the 0/1 Knapsack dynamic programming algorithm and interactive visual analytics.',
    stack: ['React', 'Recharts', 'Dynamic Programming'],
    liveUrl: 'https://github.com/ishxy22',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'alphavault',
    theme: 'orange',
    frequency: 'FM 91.1',
    duration: '02:37',
  },
  {
    id: 'queuecure',
    title: 'QueueCure',
    description:
      'Smart queue and appointment management platform designed to streamline patient workflows and minimize waiting times.',
    stack: ['Full Stack', 'Web App'],
    liveUrl: 'https://github.com/ishxy22',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'queuecure',
    theme: 'mint',
    frequency: 'FM 89.7',
    duration: '02:19',
  },
  {
    id: 'mediscan-ai',
    title: 'MediScan AI',
    description:
      'AI-driven healthcare assistant analyzing medical reports and scans to deliver clear, actionable clinical summaries.',
    stack: ['AI / ML', 'Python', 'React'],
    liveUrl: 'https://github.com/ishxy22',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'mediscan',
    theme: 'marigold',
    frequency: 'FM 88.3',
    duration: '03:11',
  },
  {
    id: 'civic-pulse',
    title: 'Civic Pulse Admin Portal',
    description:
      'Citizen grievance management platform and administrative command dashboard engineered for Smart India Hackathon.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://github.com/ishxy22',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'civicpulse',
    theme: 'ink',
    frequency: 'FM 106.1',
    duration: '02:58',
  },
  {
    id: 'crisisconnect',
    title: 'CrisisConnect',
    description:
      'Disaster management and real-time SOS emergency response web application with interactive geospatial mapping.',
    stack: ['Java', 'Spring Boot', 'H2', 'Leaflet.js'],
    liveUrl: 'https://github.com/ishxy22',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'crisisconnect',
    theme: 'orange',
    frequency: 'FM 107.4',
    duration: '03:24',
  },
  {
    id: 'enterprise-sql-dw',
    title: 'Enterprise SQL Data Warehouse & Analytics',
    description:
      'Production-ready Medallion Architecture (Bronze/Silver/Gold) ETL pipeline unifying ERP & CRM datasets with advanced CTE and window-function BI queries.',
    stack: ['SQL Server', 'T-SQL', 'ETL', 'Medallion Architecture'],
    liveUrl: 'https://github.com/ishxy22',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'sqlwarehouse',
    theme: 'cobalt',
    frequency: 'FM 108.0',
    duration: '04:02',
  },
  {
    id: 'networkgrid-billing',
    title: 'NetworkGrid Billing Module',
    description:
      'Full-stack subscription billing engine supporting multi-tier plans, GST invoicing, pro-rata plan switches, and audit logs.',
    stack: ['TypeScript', 'Prisma', 'React', 'PostgreSQL'],
    liveUrl: 'https://github.com/ishxy22',
    githubUrl: 'https://github.com/ishxy22',
    iconId: 'networkgrid',
    theme: 'marigold',
    frequency: 'FM 105.6',
    duration: '03:36',
  },
]

export const PAPERS_AND_ARTICLES: PaperArticle[] = [
  {
    id: 'twinverse',
    title: 'Parallel Intelligence in the Twinverse',
    meta: 'Pragyaan Magazine · TCET · Sep 25, 2025',
    category: 'ARTICLE',
    accent: 'cobalt',
    description:
      'Published in Pragyaan magazine, this article explores the synergy between Digital Twins and AI. It covers how real-time virtual replicas are revolutionizing industries—from smart cities to healthcare—by enabling predictive analytics, autonomous optimization, and advanced simulation to solve complex real-world challenges.',
  },
  {
    id: 'ai-on-a-diet',
    title: 'AI on a Diet: Leaner Models, Smarter Predictions',
    meta: 'The Byte · TCET · Mar 15, 2025',
    category: 'ARTICLE',
    accent: 'marigold',
    description:
      'Authored a technical article for BYTE Magazine on memory-efficient AI. The piece analyzes model optimization techniques (pruning, quantization) and the use of transformers for real-time predictions in the financial sector.',
  },
  {
    id: 'fake-news-regional-india',
    title: 'Detecting Fake News in Regional Media of India Using AI',
    meta: 'EWPCC Multicon-W · TCET · Feb 15, 2025',
    category: 'RESEARCH PAPER',
    accent: 'orange',
    description:
      "Presented a research project at MULTICON 2025 focused on identifying fake news within India's regional media. The methodology involved using NLP and AI-driven analysis of Hindi news articles and images, achieving promising results in automated fact-checking for Hindi regional media.",
  },
  {
    id: 'next-frontier-medtech',
    title: 'The Next Frontier: MedTech',
    meta: 'The Byte · TCET · Oct 15, 2024',
    category: 'ARTICLE',
    accent: 'mint',
    description:
      'Published a piece exploring the future of healthcare technology. The article highlights the industry\'s growth and discusses transformative innovations, including AI-powered diagnostics and Stanford\'s "Smart Bandages," advocating for a data-driven approach to medicine.',
  },
]

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'adappt',
    badge: '2ND PLACE',
    title: 'National Runner-Up (2nd Place), ADAPPT 4.0',
    detail:
      'Built an AI credit-scoring platform recognized by HDFC & Kotak Mahindra VPs.',
    shape: 'rosette',
    color: 'orange',
  },
  {
    id: 'port-mortem',
    badge: '#67 / 148',
    title: '67th Worldwide (out of 148 Teams), Port Mortem Hackathon',
    detail:
      'Ported fastest-levenshtein from TypeScript to memory-safe Go with zero failing tests.',
    shape: 'hexagon',
    color: 'cobalt',
  },
  {
    id: 'sih',
    badge: '2× FINALIST',
    title: 'Smart India Hackathon (SIH) College Finalist — 2025 & 2026',
    detail:
      'Selected as college finalist two years running with Civic Pulse (2025) and AaplaHub (2026).',
    shape: 'shield',
    color: 'marigold',
  },
  {
    id: 'open-source',
    badge: 'OPEN SOURCE',
    title: 'Open Source Contributor',
    detail:
      'Contributed production PRs to OpenMRS (openmrs-core) and GirlScript Summer of Code (GSSoC).',
    shape: 'star',
    color: 'mint',
  },
  {
    id: 'logitech-flipkart',
    badge: 'ZONALS + GRiD',
    title: 'Logitech Women Who Master (Mumbai Zonals) & Flipkart GRiD 8.0',
    detail:
      'Led team to Mumbai Zonal Round with HerPath AI and cleared Flipkart GRiD 8.0 Round 1.',
    shape: 'badge',
    color: 'orange',
  },
]

/**
 * Editable takeUforward (DSA) Profile Snapshot
 * ------------------------------------------------------------------
 * takeUforward does not currently expose a public CORS-enabled API,
 * so update the numbers, streak, difficulty split, or activity pattern
 * directly here anytime you want to refresh your latest TUF stats.
 */
function buildTakeUForwardActivity(): TakeUForwardDay[] {
  const days: TakeUForwardDay[] = []
  const today = new Date()
  const totalDays = 32 * 7

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    const iso = d.toISOString().slice(0, 10)
    const wave =
      Math.sin(i * 0.42) * 0.25 +
      (Math.sin(i * 19.73 + 9.41) * 43758.5453 -
        Math.floor(Math.sin(i * 19.73 + 9.41) * 43758.5453)) *
        0.75

    let level: 0 | 1 | 2 | 3 | 4 = 0
    let count = 0

    if (i < 24 || wave > 0.36) {
      if (wave > 0.78) {
        level = 4
        count = 6 + (i % 4)
      } else if (wave > 0.62) {
        level = 3
        count = 4 + (i % 2)
      } else if (wave > 0.46) {
        level = 2
        count = 2 + (i % 2)
      } else {
        level = 1
        count = 1
      }
    }

    days.push({ date: iso, count, level })
  }

  return days
}

export const takeUforwardProfile = {
  username: 'ishyy2208',
  profileUrl: 'https://takeuforward.org/profile/ishyy2208',
  // ↓ Update these counts anytime with your latest takeUforward progress
  problemsSolved: 284,
  dsaStreak: 24,
  difficulty: {
    easy: 108,
    medium: 138,
    hard: 38,
  },
  topics: ['Arrays', 'Trees', 'Graphs', 'DP', 'Greedy', 'Strings'],
  dailyActivity: buildTakeUForwardActivity(),
}
