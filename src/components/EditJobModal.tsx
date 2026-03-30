import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { createPortal } from 'react-dom'
import { useUpdateJob } from '../hooks/useJobs'
import type { Job, JobUpdate } from '../services/jobService'

interface Props {
  open: boolean
  onClose: () => void
  job: Job
}

const STATUSES = ['Applied', 'Online Test', 'Interview', 'Offer', 'Rejected'] as const

export default function EditJobModal({ open, onClose, job }: Props) {
  const { mutate, isPending } = useUpdateJob()
  const [form, setForm] = useState<JobUpdate>({})
  const [error, setError] = useState('')

  useEffect(() => {
    setForm({
      company: job.company, role: job.role, location: job.location ?? '',
      job_link: job.job_link ?? '', salary: job.salary ?? '',
      status: job.status, notes: job.notes ?? '', date_applied: job.date_applied ?? '',
    })
  }, [job])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.company || !form.role) { setError('Company and Role are required.'); return }
    mutate({ id: job.id, updates: form }, {
      onSuccess: () => onClose(),
      onError: (err) => setError(err.message),
    })
  }

  if (!open) return null

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ type: 'spring', damping: 20 }}
          className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">Edit Job</h2>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-2xl leading-none">×</button>
            </div>
            {error && <p className="text-red-500 text-sm mb-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">{error}</p>}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {[
                { name: 'company', placeholder: 'Company *', type: 'text' },
                { name: 'role', placeholder: 'Role *', type: 'text' },
                { name: 'location', placeholder: 'Location', type: 'text' },
                { name: 'job_link', placeholder: 'Job Link', type: 'url' },
                { name: 'salary', placeholder: 'Salary', type: 'text' },
                { name: 'date_applied', placeholder: 'Date Applied', type: 'date' },
              ].map(field => (
                <input
                  key={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={(form as Record<string, string>)[field.name] ?? ''}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                />
              ))}
              <select
                name="status"
                value={form.status ?? 'Applied'}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
              >
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <textarea
                name="notes"
                placeholder="Notes..."
                rows={3}
                value={form.notes ?? ''}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm resize-none"
              />
              <button
                type="submit"
                disabled={isPending}
                className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-600 disabled:opacity-60 text-white font-semibold transition-colors"
              >
                {isPending ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  )
}