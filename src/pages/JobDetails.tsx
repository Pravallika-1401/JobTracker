import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import EditJobModal from '../components/EditJobModal'
import { useJob, useDeleteJob } from '../hooks/useJobs'
import { formatDate } from '../utils/formatDate'

const STATUS_COLORS: Record<string, string> = {
  'Applied': 'bg-blue-100 text-blue-700',
  'Online Test': 'bg-yellow-100 text-yellow-700',
  'Interview': 'bg-purple-100 text-purple-700',
  'Offer': 'bg-green-100 text-green-700',
  'Rejected': 'bg-red-100 text-red-700',
}

export default function JobDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: job, isLoading, error } = useJob(id!)
  const { mutate: deleteJob, isPending: deleting } = useDeleteJob()
  const [editOpen, setEditOpen] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const handleDelete = () => {
    deleteJob(id!, { onSuccess: () => navigate('/dashboard') })
  }

  if (isLoading) return (
    <div className="h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <div className="flex-1 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  )

  if (error || !job) return (
    <div className="h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <div className="flex-1 flex items-center justify-center text-slate-500">Job not found.</div>
    </div>
  )

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-3xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white text-sm mb-6 transition-colors"
          >
            ← Back to Dashboard
          </button>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-white">{job.role}</h1>
                <p className="text-slate-500 dark:text-slate-400 text-lg">{job.company}</p>
              </div>
              <span className={`text-sm px-3 py-1 rounded-full font-medium flex-shrink-0 ${STATUS_COLORS[job.status]}`}>
                {job.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {[
                { label: 'Location', value: job.location, icon: '📍' },
                { label: 'Salary', value: job.salary, icon: '💰' },
                { label: 'Date Applied', value: formatDate(job.date_applied), icon: '📅' },
                { label: 'Job Link', value: job.job_link, icon: '🔗', link: true },
              ].map(field => field.value && (
                <div key={field.label} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                  <p className="text-xs text-slate-400 mb-1">{field.icon} {field.label}</p>
                  {field.link ? (
                    <a href={field.value} target="_blank" rel="noopener noreferrer" className="text-sky-500 hover:underline text-sm break-all">
                      {field.value}
                    </a>
                  ) : (
                    <p className="text-slate-800 dark:text-slate-200 text-sm">{field.value}</p>
                  )}
                </div>
              ))}
            </div>

            {job.notes && (
              <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 mb-6">
                <p className="text-xs text-slate-400 mb-2">📝 Notes</p>
                <p className="text-slate-800 dark:text-slate-200 text-sm whitespace-pre-wrap">{job.notes}</p>
              </div>
            )}

            <div className="flex items-center gap-3">
              <button
                onClick={() => setEditOpen(true)}
                className="px-5 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-semibold text-sm transition-colors"
              >
                ✏️ Edit
              </button>
              {confirmDelete ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-red-500">Are you sure?</span>
                  <button
                    onClick={handleDelete}
                    disabled={deleting}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold text-sm transition-colors"
                  >
                    {deleting ? 'Deleting...' : 'Yes, Delete'}
                  </button>
                  <button onClick={() => setConfirmDelete(false)} className="text-sm text-slate-500 hover:text-slate-700 px-2">
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmDelete(true)}
                  className="px-5 py-2.5 border border-red-300 dark:border-red-800 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-semibold text-sm transition-colors"
                >
                  🗑️ Delete
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <EditJobModal open={editOpen} onClose={() => setEditOpen(false)} job={job} />
    </div>
  )
}