import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: string | number
  icon: LucideIcon
  trend?: string
  trendUp?: boolean
  accent?: string
  sub?: string
}

export default function StatCard({ label, value, icon: Icon, trend, trendUp, accent = '#d4a916', sub }: StatCardProps) {
  return (
    <div className="stat-card rounded-2xl p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${accent}15` }}>
          <Icon className="w-5 h-5" style={{ color: accent }} />
        </div>
        {trend && (
          <span className={cn('text-xs font-medium px-2 py-1 rounded-full',
            trendUp ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10')}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-white mb-1">{value}</p>
        <p className="text-sm text-dark-400">{label}</p>
        {sub && <p className="text-xs text-dark-500 mt-1">{sub}</p>}
      </div>
    </div>
  )
}
