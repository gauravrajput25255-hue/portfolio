import {
  Activity,
  BarChart3,
  Binary,
  Code2,
  Database,
  Gauge,
  LayoutDashboard,
  Library,
  Ship,
  Star,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

const map: Record<string, LucideIcon> = {
  Activity,
  BarChart3,
  Binary,
  Code2,
  Database,
  Gauge,
  LayoutDashboard,
  Library,
  Ship,
  Star,
  Users,
  Wrench,
}

type Props = {
  name: string
  size?: number
  className?: string
  strokeWidth?: number
}

export default function Icon({ name, size = 20, className, strokeWidth = 2 }: Props) {
  const Cmp = map[name] ?? BarChart3
  return <Cmp size={size} className={className} strokeWidth={strokeWidth} />
}
