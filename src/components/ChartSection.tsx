import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { format, parseISO, startOfWeek } from 'date-fns'
import type { Job } from '../services/jobService'

const COLORS = ['#0ea5e9', '#f59e0b', '#a855f7', '#22c55e', '#ef4444']
const STATUSES = ['Applied', 'Online Test', 'Interview', 'Offer', 'Rejected']

interface Props { jobs: Job[] }

export default function ChartSection({ jobs }: Props) {
  const pieData = STATUSES.map((s, i) => ({
    name: s,
    value: jobs.filter(j => j.status === s).length,
    color: COLORS[i],
  })).filter(d => d.value > 0)

  const weekMap = new Map<string, number>()
  jobs.forEach(j => {
    if (!j.date_applied) return
    try {
      const week = format(startOfWeek(parseISO(j.date_applied)), 'MMM d')
      weekMap.set(week, (weekMap.get(week) ?? 0) + 1)
    } catch { /* skip */ }
  })
  const barData = Array.from(weekMap.entries())
    .map(([week, count]) => ({ week, count }))
    .slice(-8)

  const offers = jobs.filter(j => j.status === 'Offer').length
  const successRate = jobs.length ? Math.round((offers / jobs.length) * 100) : 0

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4">
      {/* Pie chart */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Status Breakdown</h3>
        {pieData.length === 0 ? (
          <p className="text-slate-400 text-sm text-center py-12">No data yet</p>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 8, color: '#f1f5f9' }} />
              <Legend formatter={(value) => <span className="text-xs text-slate-600 dark:text-slate-400">{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Bar chart */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="font-display font-semibold text-slate-800 dark:text-white mb-4">Applications per Week</h3>
        {barData.length === 0 ? (
          <p className="text-slate-400 text-sm text-center py-12">No data yet</p>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData}>
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} allowDecimals={false} />
              <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 8, color: '#f1f5f9' }} />
              <Bar dataKey="count" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Success rate */}
      <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl p-6 lg:col-span-2">
        <h3 className="font-display font-semibold text-white mb-1">Success Rate</h3>
        <p className="text-white/70 text-sm mb-4">(Offers ÷ Total Applications)</p>
        <div className="flex items-end gap-4">
          <span className="font-display font-bold text-6xl text-white">{successRate}%</span>
          <span className="text-white/70 text-sm mb-2">{offers} offer{offers !== 1 ? 's' : ''} from {jobs.length} application{jobs.length !== 1 ? 's' : ''}</span>
        </div>
        <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: `${successRate}%` }} />
        </div>
      </div>
    </div>
  )
}