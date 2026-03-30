import { motion } from 'framer-motion'
import type { Job } from '../services/jobService'

interface Props {
  jobs: Job[]
  activeFilter: string | null
  onFilter: (filter: string | null) => void
}

export default function AnalyticsCards({ jobs, activeFilter, onFilter }: Props) {
  const stats = [
    { label: 'Total', value: jobs.length, icon: '📊', filter: null, color: 'from-sky-500 to-blue-600' },
    { label: 'Interviews', value: jobs.filter(j => j.status === 'Interview').length, icon: '🎤', filter: 'Interview', color: 'from-purple-500 to-violet-600' },
    { label: 'Offers', value: jobs.filter(j => j.status === 'Offer').length, icon: '🎉', filter: 'Offer', color: 'from-green-500 to-emerald-600' },
    { label: 'Rejected', value: jobs.filter(j => j.status === 'Rejected').length, icon: '❌', filter: 'Rejected', color: 'from-red-500 to-rose-600' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((stat, i) => (
        <motion.button
          key={stat.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          onClick={() => onFilter(activeFilter === stat.filter ? null : stat.filter)}
          className={`relative overflow-hidden rounded-xl p-4 text-left transition-all ${
            activeFilter === stat.filter
              ? `bg-gradient-to-br ${stat.color} text-white shadow-lg scale-[1.02]`
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-600'
          }`}
        >
          <div className="text-2xl mb-1">{stat.icon}</div>
          <div className={`text-2xl font-display font-bold ${activeFilter === stat.filter ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
            {stat.value}
          </div>
          <div className={`text-xs font-medium mt-0.5 ${activeFilter === stat.filter ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'}`}>
            {stat.label}
          </div>
        </motion.button>
      ))}
    </div>
  )
}