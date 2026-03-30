import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import { useAuth } from '../hooks/useAuth'
import { useJobs } from '../hooks/useJobs'

const STATUSES = ['Applied', 'Online Test', 'Interview', 'Offer', 'Rejected'] as const
const STATUS_COLORS: Record<string, string> = {
  'Applied': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'Online Test': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  'Interview': 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  'Offer': 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  'Rejected': 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
}

export default function Profile() {
  const { user } = useAuth()
  const { data: jobs = [] } = useJobs()
  const [targetRole, setTargetRole] = useState(localStorage.getItem('targetRole') ?? '')
  const [dreamCompany, setDreamCompany] = useState(localStorage.getItem('dreamCompany') ?? '')
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem('targetRole', targetRole)
    localStorage.setItem('dreamCompany', dreamCompany)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const initials = user?.email?.charAt(0).toUpperCase() ?? '?'

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-2xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-6">
          {/* Avatar + info */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white font-display font-bold text-2xl flex-shrink-0">
              {initials}
            </div>
            <div>
              <p className="font-display font-semibold text-slate-900 dark:text-white text-lg">{user?.email}</p>
              <p className="text-slate-400 text-sm">Member since {user?.created_at ? new Date(user.created_at).getFullYear() : '—'}</p>
            </div>
          </div>

          {/* Goals */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-4">Your Goals</h3>
            <form onSubmit={handleSave} className="flex flex-col gap-4">
              <input
                placeholder="Target Role (e.g. SDE-2)"
                value={targetRole}
                onChange={e => setTargetRole(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
              />
              <input
                placeholder="Dream Company (e.g. Google)"
                value={dreamCompany}
                onChange={e => setDreamCompany(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
              />
              <button type="submit" className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-semibold text-sm transition-colors w-fit">
                Save Profile
              </button>
            </form>
            {saved && targetRole && dreamCompany && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-green-600 dark:text-green-400 text-sm font-medium"
              >
                🎯 You're targeting {targetRole} at {dreamCompany}. Keep applying!
              </motion.p>
            )}
          </div>

          {/* Application summary */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-4">Application Summary</h3>
            <div className="flex flex-wrap gap-3">
              {STATUSES.map(s => (
                <div key={s} className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium ${STATUS_COLORS[s]}`}>
                  <span>{s}:</span>
                  <span className="font-bold">{jobs.filter(j => j.status === s).length}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-slate-500 dark:text-slate-400 text-sm">Total: <strong className="text-slate-700 dark:text-slate-200">{jobs.length}</strong> applications</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}