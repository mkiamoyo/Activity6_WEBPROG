// Brand illustrations for the Settings cards (drawn as inline SVG so they stay sharp at any size).
const ORANGE = '#c96b43'
const OLIVE = '#a8b96b'

function Eye({ cx, cy, rx, ry, iris, keyhole = false }) {
  return (
    <g>
      <path d={`M${cx - rx} ${cy} Q${cx} ${cy - ry * 1.9} ${cx + rx} ${cy} Q${cx} ${cy + ry * 1.9} ${cx - rx} ${cy}Z`} fill="#fff" />
      <circle cx={cx} cy={cy} r={iris} fill={OLIVE} />
      {keyhole && (
        <>
          <circle cx={cx} cy={cy - 2} r={iris * 0.32} fill="#fff" />
          <path d={`M${cx - 2.4} ${cy} h4.8 l1.2 ${iris * 0.62} h-7.2z`} fill="#fff" />
        </>
      )}
      <circle cx={cx + iris * 0.62} cy={cy - iris * 0.55} r={iris * 0.26} fill={ORANGE} />
      <circle cx={cx + iris * 0.38} cy={cy - iris * 0.2} r={iris * 0.12} fill={ORANGE} />
    </g>
  )
}

export function ShieldArt({ className = '' }) {
  return (
    <svg viewBox="0 0 200 180" className={className} role="img" aria-label="Privacy shield with an eye">
      <defs>
        <clipPath id="shield-clip">
          <path d="M16 12 Q58 22 100 6 Q142 22 184 12 Q192 92 150 140 Q122 168 100 178 Q78 168 50 140 Q8 92 16 12Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#shield-clip)">
        <rect x="0" y="0" width="100" height="90" fill={ORANGE} />
        <rect x="100" y="0" width="100" height="90" fill={OLIVE} />
        <rect x="0" y="90" width="100" height="100" fill={OLIVE} />
        <rect x="100" y="90" width="100" height="100" fill={ORANGE} />
      </g>
      <Eye cx={100} cy={88} rx={84} ry={22} iris={30} />
    </svg>
  )
}

export function LockArt({ className = '' }) {
  return (
    <svg viewBox="0 0 200 180" className={className} role="img" aria-label="Security lock with an eye">
      <path d="M62 78 V50 a38 38 0 0 1 76 0 V78" fill="none" stroke={OLIVE} strokeWidth="16" strokeLinecap="round" />
      <path d="M48 72 H152 Q158 72 158 80 V132 Q158 168 124 168 H76 Q42 168 42 132 V80 Q42 72 48 72Z" fill={OLIVE} />
      <Eye cx={102} cy={118} rx={50} ry={17} iris={22} keyhole />
      <path d="M78 98 l8 -28" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d="M58 158 l14 -36" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
