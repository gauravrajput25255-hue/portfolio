import { motion } from 'framer-motion'
import { Activity, Database, Gauge, TrendingUp } from 'lucide-react'

/**
 * Sophisticated BI-analytics hero visual.
 * Pure CSS/SVG + Framer Motion. No fabricated business metrics — mini-charts
 * are illustrative shapes and KPI tiles show labels, not invented values.
 */

const BLUE = '#2563EB'
const TEAL = '#0D9488'

function Sparkline({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 80 28" className="h-7 w-full" aria-hidden="true">
      <path
        d="M0 22 L12 18 L24 20 L36 10 L48 14 L60 6 L80 2"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function KpiTile({
  icon: Icon,
  label,
  color,
  delay,
}: {
  icon: typeof Activity
  label: string
  color: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="rounded-xl border border-line bg-white p-3 shadow-soft"
    >
      <div className="flex items-center justify-between">
        <span
          className="flex h-7 w-7 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${color}14`, color }}
        >
          <Icon size={15} strokeWidth={2.4} />
        </span>
        <TrendingUp size={13} className="text-teal" />
      </div>
      <p className="mt-2 text-[11px] font-semibold text-muted">{label}</p>
      <Sparkline color={color} />
    </motion.div>
  )
}

export default function HeroVisual() {
  const bars = [38, 58, 46, 72, 60, 88, 68, 94]

  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* ambient glow */}
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-accent/10 via-transparent to-teal/10 blur-2xl" />

      {/* main dashboard card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl border border-line bg-white p-4 shadow-glow"
      >
        {/* header */}
        <div className="flex items-center justify-between border-b border-line pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-teal text-white">
              <Gauge size={16} strokeWidth={2.4} />
            </span>
            <div>
              <p className="text-xs font-bold text-ink">Fleet Analytics</p>
              <p className="text-[10px] text-muted">Live overview · preview</p>
            </div>
          </div>
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-slate-200" />
            <span className="h-2 w-2 rounded-full bg-slate-200" />
            <span className="h-2 w-2 rounded-full bg-accent" />
          </div>
        </div>

        {/* KPI tiles */}
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <KpiTile icon={Activity} label="Voyage Distance" color={BLUE} delay={0.25} />
          <KpiTile icon={Gauge} label="Fuel Efficiency" color={TEAL} delay={0.35} />
        </div>

        {/* bar chart panel */}
        <div className="mt-2.5 rounded-xl border border-line bg-slate-50/70 p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[11px] font-semibold text-ink">Fleet Utilization</p>
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[9px] font-semibold text-accent">
              Trend
            </span>
          </div>
          <div className="flex h-24 items-end gap-2">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.7, delay: 0.5 + i * 0.06, ease: 'easeOut' }}
                className="flex-1 rounded-t-md"
                style={{
                  background:
                    i === bars.length - 1
                      ? `linear-gradient(to top, ${TEAL}, ${TEAL}aa)`
                      : `linear-gradient(to top, ${BLUE}, ${BLUE}99)`,
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* floating badge: data model */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-5 top-24 hidden rounded-xl border border-line bg-white p-2.5 shadow-lift sm:block"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal/10 text-teal">
            <Database size={16} strokeWidth={2.4} />
          </span>
          <div>
            <p className="text-[10px] font-bold text-ink">Star Schema</p>
            <p className="text-[9px] text-muted">Semantic model</p>
          </div>
        </div>
      </motion.div>

      {/* floating badge: DAX */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute -right-4 bottom-10 hidden rounded-xl border border-line bg-white px-3 py-2 shadow-lift sm:block"
      >
        <p className="text-[10px] font-bold text-accent">DAX</p>
        <p className="text-[9px] text-muted">Advanced measures</p>
      </motion.div>
    </div>
  )
}
