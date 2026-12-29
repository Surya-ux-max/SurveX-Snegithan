export function UnderlineSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 24"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 17.5C90 5.5 226 2.5 357 15"
        stroke="#2383E2"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeOpacity="0.88"
      />
    </svg>
  )
}

export function SkyClouds() {
  return (
    <div className="lnd-sky" aria-hidden="true">
      <svg
        className="lnd-sky-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        role="presentation"
      >
        <defs>
          <linearGradient id="lnd-sky-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6ebdff" />
            <stop offset="44%" stopColor="#a7dbff" />
            <stop offset="76%" stopColor="#dff1ff" />
            <stop offset="100%" stopColor="#f8fcff" />
          </linearGradient>
          <linearGradient id="lnd-cloud-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#e8f3ff" stopOpacity="0.82" />
          </linearGradient>
          <filter id="lnd-blur-lg" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="20" />
          </filter>
          <filter id="lnd-blur-md" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>

        <rect width="1440" height="900" fill="url(#lnd-sky-grad)" />

        {/* Soft atmospheric haze and distant cloud banks */}
        <g filter="url(#lnd-blur-lg)" fill="#ffffff">
          <ellipse cx="180" cy="200" rx="220" ry="68" opacity="0.72" />
          <ellipse cx="1220" cy="170" rx="250" ry="76" opacity="0.76" />
          <ellipse cx="720" cy="110" rx="200" ry="54" opacity="0.34" />
          <ellipse cx="120" cy="640" rx="340" ry="120" opacity="0.92" />
          <ellipse cx="1320" cy="620" rx="360" ry="128" opacity="0.94" />
          <ellipse cx="740" cy="830" rx="680" ry="160" opacity="0.96" />
        </g>

        {/* Left upper cumulus cluster */}
        <g filter="url(#lnd-blur-md)" fill="url(#lnd-cloud-shade)" opacity="0.88">
          <ellipse cx="220" cy="252" rx="112" ry="38" />
          <circle cx="152" cy="236" r="46" />
          <circle cx="216" cy="212" r="58" />
          <circle cx="282" cy="238" r="42" />
        </g>

        {/* Right upper cumulus cluster */}
        <g filter="url(#lnd-blur-md)" fill="url(#lnd-cloud-shade)" opacity="0.9">
          <ellipse cx="1210" cy="222" rx="132" ry="42" />
          <circle cx="1128" cy="208" r="48" />
          <circle cx="1198" cy="182" r="64" />
          <circle cx="1278" cy="204" r="50" />
          <circle cx="1332" cy="224" r="36" />
        </g>

        {/* Bottom-left lush cumulus bank */}
        <g filter="url(#lnd-blur-md)" fill="url(#lnd-cloud-shade)" opacity="0.96">
          <circle cx="40" cy="700" r="110" />
          <circle cx="168" cy="656" r="126" />
          <circle cx="318" cy="710" r="102" />
          <circle cx="468" cy="766" r="96" />
          <ellipse cx="250" cy="810" rx="320" ry="110" />
        </g>

        {/* Bottom-right lush cumulus bank */}
        <g filter="url(#lnd-blur-md)" fill="url(#lnd-cloud-shade)" opacity="0.96">
          <circle cx="1410" cy="680" r="118" />
          <circle cx="1270" cy="642" r="134" />
          <circle cx="1116" cy="702" r="108" />
          <circle cx="964" cy="760" r="98" />
          <ellipse cx="1200" cy="810" rx="340" ry="112" />
        </g>

        {/* Soft center-low horizon cloud glow */}
        <g filter="url(#lnd-blur-lg)" fill="#ffffff" opacity="0.72">
          <circle cx="620" cy="825" r="120" />
          <circle cx="760" cy="805" r="135" />
          <circle cx="890" cy="832" r="110" />
        </g>
      </svg>
    </div>
  )
}
