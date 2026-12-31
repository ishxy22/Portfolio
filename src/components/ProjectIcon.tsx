import type { ProjectIconId } from '../data/portfolio'

interface ProjectIconProps {
  id: ProjectIconId
  className?: string
  accentColor?: string
  inkColor?: string
  boxClassName?: string
}

/**
 * Bespoke minimalist geometric SVG emblems for every project card and vinyl center.
 */
export function ProjectIcon({
  id,
  className = 'h-10 w-10',
  accentColor = '#D5360C',
  inkColor = '#141414',
  boxClassName = 'border-[1.5px] border-[#141414] bg-[#FAF4EB]',
}: ProjectIconProps) {
  const renderGlyph = () => {
    switch (id) {
      case 'payledger':
        return (
          <>
            <rect x="6" y="7" width="9.5" height="18" rx="1.5" stroke={inkColor} strokeWidth="2" />
            <rect x="16.5" y="7" width="9.5" height="18" rx="1.5" stroke={accentColor} strokeWidth="2" />
            <path d="M9 13H12.5M9 18H12.5" stroke={inkColor} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M19.5 13H23M19.5 18H23" stroke={accentColor} strokeWidth="1.8" strokeLinecap="round" />
          </>
        )
      case 'aaplahub':
        return (
          <>
            <circle cx="16" cy="16" r="4.2" fill={accentColor} stroke={inkColor} strokeWidth="1.6" />
            <circle cx="8" cy="8.5" r="2.3" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.8" />
            <circle cx="24" cy="8.5" r="2.3" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.8" />
            <circle cx="8" cy="23.5" r="2.3" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.8" />
            <circle cx="24" cy="23.5" r="2.3" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.8" />
            <path d="M10 10.5L13 13.3M22 10.5L19 13.3M10 21.5L13 18.7M22 21.5L19 18.7" stroke={inkColor} strokeWidth="1.6" />
          </>
        )
      case 'networkgrid':
        return (
          <>
            <path d="M7 10H25M7 16H25M7 22H25" stroke={inkColor} strokeWidth="1.6" strokeOpacity="0.45" />
            <path d="M10 7V25M22 7V25" stroke={inkColor} strokeWidth="1.6" strokeOpacity="0.45" />
            <rect x="12.5" y="12.5" width="7" height="7" rx="1.2" fill={accentColor} stroke={inkColor} strokeWidth="1.6" />
            <circle cx="10" cy="10" r="2.2" fill={inkColor} />
            <circle cx="22" cy="22" r="2.2" fill={accentColor} stroke={inkColor} strokeWidth="1.4" />
          </>
        )
      case 'vqms':
        return (
          <>
            <path d="M8 6.5H19.5L24 11V25.5H8V6.5Z" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M11.5 14H19.5M11.5 18H16.5" stroke={inkColor} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="21" cy="21" r="4.5" fill={accentColor} stroke={inkColor} strokeWidth="1.6" />
            <path d="M19.2 21L20.6 22.3L23.1 19.7" stroke="#FAF4EB" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )
      case 'socketrelay':
        return (
          <>
            <circle cx="8" cy="16" r="3" fill={inkColor} />
            <circle cx="24" cy="16" r="3" fill={accentColor} stroke={inkColor} strokeWidth="1.6" />
            <path d="M11.5 16H20.5" stroke={accentColor} strokeWidth="2" strokeDasharray="2.2 2.2" />
            <path d="M12.5 10C14.8 7.5 17.2 7.5 19.5 10" stroke={inkColor} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M12.5 22C14.8 24.5 17.2 24.5 19.5 22" stroke={inkColor} strokeWidth="1.8" strokeLinecap="round" />
          </>
        )
      case 'openmrs':
        return (
          <>
            <rect x="13" y="6" width="6" height="20" rx="1.5" stroke={inkColor} strokeWidth="1.9" fill="#FAF4EB" />
            <rect x="6" y="13" width="20" height="6" rx="1.5" stroke={inkColor} strokeWidth="1.9" fill="#FAF4EB" />
            <circle cx="16" cy="16" r="3.2" fill={accentColor} />
          </>
        )
      case 'evway':
        return (
          <>
            <path d="M17.5 5L9.5 17H16L14.5 27L22.5 15H16L17.5 5Z" fill={accentColor} stroke={inkColor} strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="24.5" cy="9.5" r="2.2" fill={inkColor} />
          </>
        )
      case 'revsafe':
        return (
          <>
            <path d="M16 5.5L24.5 9.5V16C24.5 21.2 20.8 25.1 16 26.5C11.2 25.1 7.5 21.2 7.5 16V9.5L16 5.5Z" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M12.5 16.5C12.5 14 14.5 12 17 12H19.5M19.5 12L17.5 10M19.5 12L17.5 14" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="16" cy="20.5" r="1.6" fill={accentColor} />
          </>
        )
      case 'aegispay':
        return (
          <>
            <polygon points="16,5 25,11 25,21 16,27 7,21 7,11" stroke={inkColor} strokeWidth="1.9" fill="#FAF4EB" strokeLinejoin="round" />
            <polygon points="16,9.5 21.5,13 21.5,19 16,22.5 10.5,19 10.5,13" fill={accentColor} stroke={inkColor} strokeWidth="1.5" />
            <circle cx="16" cy="16" r="2" fill="#FAF4EB" />
          </>
        )
      case 'aura':
        return (
          <>
            <path d="M8 14.5V17.5M12 10.5V21.5M16 7V25M20 10.5V21.5M24 13.5V18.5" stroke={inkColor} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="16" cy="16" r="3.4" fill={accentColor} stroke={inkColor} strokeWidth="1.5" />
          </>
        )
      case 'ampliflow':
        return (
          <>
            <rect x="6.5" y="7.5" width="8" height="8" rx="1.5" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.9" />
            <rect x="17.5" y="16.5" width="8" height="8" rx="1.5" fill={accentColor} stroke={inkColor} strokeWidth="1.9" />
            <path d="M14.5 11.5H21.5V16.5M10.5 15.5V20.5H17.5" stroke={inkColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )
      case 'levenshtein':
        return (
          <>
            <rect x="6" y="9" width="7.5" height="14" rx="1.5" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.9" />
            <rect x="18.5" y="9" width="7.5" height="14" rx="1.5" fill={accentColor} stroke={inkColor} strokeWidth="1.9" />
            <path d="M13.5 13.5H18.5M13.5 18.5H18.5" stroke={inkColor} strokeWidth="2" strokeLinecap="round" />
          </>
        )
      case 'alphavault':
        return (
          <>
            <path d="M7 24H25" stroke={inkColor} strokeWidth="2" strokeLinecap="round" />
            <rect x="8.5" y="16" width="3.8" height="8" rx="0.8" fill={inkColor} />
            <rect x="14.2" y="11" width="3.8" height="13" rx="0.8" fill={accentColor} stroke={inkColor} strokeWidth="1.4" />
            <rect x="20" y="7" width="3.8" height="17" rx="0.8" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.6" />
          </>
        )
      case 'queuecure':
        return (
          <>
            <rect x="7" y="7.5" width="18" height="4.2" rx="2" fill={accentColor} stroke={inkColor} strokeWidth="1.5" />
            <rect x="7" y="14" width="14" height="4.2" rx="2" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.7" />
            <rect x="7" y="20.5" width="10" height="4.2" rx="2" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.7" />
            <circle cx="23" cy="22.5" r="2.2" fill={inkColor} />
          </>
        )
      case 'mediscan':
        return (
          <>
            <path d="M7 11V7H11M21 7H25V11M25 21V25H21M11 25H7V21" stroke={inkColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8.5 16H12.5L14.8 11L17.5 21L19.8 16H23.5" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )
      case 'civicpulse':
        return (
          <>
            <circle cx="16" cy="16" r="8.5" stroke={inkColor} strokeWidth="1.9" fill="#FAF4EB" />
            <circle cx="16" cy="16" r="4.5" stroke={accentColor} strokeWidth="1.9" />
            <circle cx="16" cy="16" r="2" fill={inkColor} />
            <path d="M16 5V7.5M16 24.5V27M5 16H7.5M24.5 16H27" stroke={inkColor} strokeWidth="1.8" strokeLinecap="round" />
          </>
        )
      case 'crisisconnect':
        return (
          <>
            <polygon points="16,6 26,24.5 6,24.5" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M16 12.5V18.2" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="16" cy="21.3" r="1.4" fill={accentColor} />
          </>
        )
      case 'sqlwarehouse':
        return (
          <>
            <ellipse cx="16" cy="8.5" rx="8.5" ry="3" fill="#FAF4EB" stroke={inkColor} strokeWidth="1.8" />
            <path d="M7.5 8.5V16C7.5 17.7 11.3 19 16 19C20.7 19 24.5 17.7 24.5 16V8.5" fill={accentColor} fillOpacity="0.22" stroke={inkColor} strokeWidth="1.8" />
            <path d="M7.5 16V23.5C7.5 25.2 11.3 26.5 16 26.5C20.7 26.5 24.5 25.2 24.5 23.5V16" stroke={inkColor} strokeWidth="1.8" />
            <circle cx="22" cy="12" r="1.6" fill={accentColor} />
          </>
        )
    }
  }

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-xl p-1.5 ${boxClassName} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" fill="none" className="h-full w-full">
        {renderGlyph()}
      </svg>
    </div>
  )
}
