/**
 * Abstract, CSS/SVG dashboard previews for each project.
 * These are illustrative UI mockups only — they contain no real business
 * performance numbers and are not screenshots of actual dashboards.
 */

type Props = { variant: 'operational' | 'emission' | 'kpi' }

const BLUE = '#2563EB'
const TEAL = '#0D9488'

function ChromeDots() {
  return (
    <div className="flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
      <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
    </div>
  )
}

function Tile({ label, color }: { label: string; color: string }) {
  return (
    <div className="rounded-lg border border-line bg-white p-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-semibold uppercase tracking-wide text-muted">{label}</span>
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      </div>
      <div className="mt-2 h-1.5 w-10 rounded-full bg-slate-200" />
      <div className="mt-1.5 flex h-6 items-end gap-0.5">
        {[5, 9, 6, 11, 8, 13, 10].map((h, i) => (
          <span
            key={i}
            className="w-1 rounded-sm"
            style={{ height: `${h * 1.5}px`, backgroundColor: i % 2 ? `${color}66` : color }}
          />
        ))}
      </div>
    </div>
  )
}

function BarChart({ color }: { color: string }) {
  const bars = [40, 62, 48, 78, 56, 88, 70, 95]
  return (
    <svg viewBox="0 0 220 90" className="h-full w-full" role="img" aria-label="Illustrative bar chart">
      {[0, 1, 2, 3].map((g) => (
        <line key={g} x1="0" x2="220" y1={20 + g * 18} y2={20 + g * 18} stroke="#EEF2F7" strokeWidth="1" />
      ))}
      {bars.map((b, i) => (
        <rect
          key={i}
          x={8 + i * 26}
          y={90 - b}
          width="14"
          height={b}
          rx="3"
          fill={i % 2 ? `${color}99` : color}
        />
      ))}
    </svg>
  )
}

function LineChart({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 220 90" className="h-full w-full" role="img" aria-label="Illustrative trend line">
      <defs>
        <linearGradient id={`fill-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.28" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 70 L30 58 L60 64 L90 40 L120 48 L150 26 L180 34 L220 14 L220 90 L0 90 Z" fill={`url(#fill-${color})`} />
      <path
        d="M0 70 L30 58 L60 64 L90 40 L120 48 L150 26 L180 34 L220 14"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[[0, 70], [90, 40], [150, 26], [220, 14]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#fff" stroke={color} strokeWidth="2" />
      ))}
    </svg>
  )
}

function Donut({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full" role="img" aria-label="Illustrative donut chart">
      <circle cx="40" cy="40" r="30" fill="none" stroke="#EEF2F7" strokeWidth="12" />
      <circle
        cx="40"
        cy="40"
        r="30"
        fill="none"
        stroke={color}
        strokeWidth="12"
        strokeDasharray="130 190"
        strokeLinecap="round"
        transform="rotate(-90 40 40)"
      />
      <circle
        cx="40"
        cy="40"
        r="30"
        fill="none"
        stroke={TEAL}
        strokeWidth="12"
        strokeDasharray="55 190"
        strokeDashoffset="-132"
        strokeLinecap="round"
        transform="rotate(-90 40 40)"
      />
    </svg>
  )
}

export default function DashboardMockup({ variant }: Props) {
  const color = variant === 'emission' ? TEAL : BLUE
  const tiles =
    variant === 'operational'
      ? ['Voyage', 'Fuel', 'Speed', 'Utilization']
      : variant === 'emission'
        ? ['AER', 'EEOI', 'CII', 'CO₂']
        : ['Revenue', 'Target', 'Growth', 'Trend']

  return (
    <div className="h-full w-full bg-gradient-to-br from-slate-50 to-white p-3">
      {/* window chrome */}
      <div className="flex items-center justify-between rounded-t-lg border border-b-0 border-line bg-white px-3 py-2">
        <ChromeDots />
        <div className="h-2 w-24 rounded-full bg-slate-200" />
        <div className="h-4 w-4 rounded border border-line" />
      </div>

      <div className="rounded-b-lg border border-line bg-slate-50/60 p-3">
        {/* KPI tiles */}
        <div className="grid grid-cols-4 gap-2">
          {tiles.map((t, i) => (
            <Tile key={t} label={t} color={i === 3 ? TEAL : color} />
          ))}
        </div>

        {/* charts row */}
        <div className="mt-2 grid grid-cols-3 gap-2">
          <div className="col-span-2 rounded-lg border border-line bg-white p-2">
            <div className="mb-1 h-1.5 w-16 rounded-full bg-slate-200" />
            <div className="h-20">
              {variant === 'emission' ? <LineChart color={color} /> : <BarChart color={color} />}
            </div>
          </div>
          <div className="flex flex-col items-center justify-center rounded-lg border border-line bg-white p-2">
            <div className="mb-1 h-1.5 w-10 self-start rounded-full bg-slate-200" />
            <div className="h-16 w-16">
              <Donut color={color} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
