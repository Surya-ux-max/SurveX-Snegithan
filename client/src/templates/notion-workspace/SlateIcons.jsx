/**
 * Monochrome isometric square "S" emblem + crisp 1.9px line icons
 */

export function SlateEmblem({ size = 28, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="26"
        height="26"
        rx="7"
        fill="#191918"
      />
      <path
        d="M16 7.5L23.5 11.75L16 16L8.5 11.75L16 7.5Z"
        fill="#FFFFFF"
        fillOpacity="0.96"
      />
      <path
        d="M10.2 15.6C10.2 13.7 12.1 12.8 14.3 13.5L18.4 14.8C20.6 15.5 21.8 16.9 21.8 18.8C21.8 21.1 19.6 22.8 16.1 22.8C13.3 22.8 11.1 21.6 10.2 19.9"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconBase({ size = 16, className = '', children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function SearchIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </IconBase>
  )
}

export function DocIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </IconBase>
  )
}

export function CheckIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m5 12.5 4.2 4.2L19 7" />
    </IconBase>
  )
}

export function SparkleIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 3l1.9 5.3L19.5 10l-5.6 1.7L12 17l-1.9-5.3L4.5 10l5.6-1.7L12 3Z" />
      <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
    </IconBase>
  )
}

export function PlusIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 5v14M5 12h14" />
    </IconBase>
  )
}

export function FilterIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M4 6h16M7 12h10M10 18h4" />
    </IconBase>
  )
}

export function HomeIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5Z" />
      <path d="M9.5 20.5v-6h5v6" />
    </IconBase>
  )
}

export function InboxIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M4 13l2.6-7A2 2 0 0 1 8.5 4.7h7a2 2 0 0 1 1.9 1.3L20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z" />
      <path d="M4 13h4.5l1.5 2.5h4l1.5-2.5H20" />
    </IconBase>
  )
}

export function SidebarIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M9 4v16" />
    </IconBase>
  )
}

export function ArrowLeftIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </IconBase>
  )
}

export function ArrowRightIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </IconBase>
  )
}

export function PauseIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M9 6v12M15 6v12" />
    </IconBase>
  )
}

export function PlayIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M8 6.5v11l9-5.5-9-5.5Z" />
    </IconBase>
  )
}

export function LayersIcon(props) {
  return (
    <IconBase {...props}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12.5 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </IconBase>
  )
}

export function UnderlineSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 22"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 16.5C88 5.2 224 2.4 357 14.2"
        stroke="#2383E2"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
    </svg>
  )
}

export function SkyCloudsBackdrop() {
  return (
    <svg
      className="slt-sky-svg"
      viewBox="0 0 1200 620"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="slt-sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86cbff" />
          <stop offset="48%" stopColor="#b8e2ff" />
          <stop offset="82%" stopColor="#e6f3ff" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <filter id="slt-cloud-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="slt-cloud-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <rect width="1200" height="620" fill="url(#slt-sky-grad)" />

      {/* Soft distant atmospheric cloud banks */}
      <g filter="url(#slt-cloud-blur)" fill="#ffffff" opacity="0.78">
        <ellipse cx="140" cy="190" rx="150" ry="52" />
        <ellipse cx="220" cy="165" rx="95" ry="44" />
        <ellipse cx="1010" cy="150" rx="170" ry="56" />
        <ellipse cx="930" cy="128" rx="90" ry="42" />
        <ellipse cx="620" cy="95" rx="135" ry="38" opacity="0.55" />
        <ellipse cx="160" cy="430" rx="220" ry="74" />
        <ellipse cx="1040" cy="420" rx="230" ry="78" />
        <ellipse cx="610" cy="520" rx="440" ry="96" opacity="0.92" />
      </g>

      {/* Crisp luminous cumulus puffs */}
      <g filter="url(#slt-cloud-soft)" fill="#ffffff" opacity="0.92">
        <circle cx="96" cy="472" r="56" />
        <circle cx="152" cy="442" r="68" />
        <circle cx="218" cy="474" r="54" />
        <circle cx="998" cy="462" r="64" />
        <circle cx="1072" cy="428" r="76" />
        <circle cx="1140" cy="470" r="58" />
        <circle cx="950" cy="186" r="44" opacity="0.8" />
        <circle cx="1015" cy="172" r="54" opacity="0.82" />
        <circle cx="1076" cy="194" r="40" opacity="0.76" />
        <circle cx="112" cy="212" r="42" opacity="0.76" />
        <circle cx="174" cy="196" r="52" opacity="0.84" />
        <circle cx="232" cy="216" r="38" opacity="0.74" />
      </g>
    </svg>
  )
}
