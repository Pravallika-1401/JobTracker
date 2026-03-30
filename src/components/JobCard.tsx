import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { formatDate } from '../utils/formatDate'
import type { Job } from '../services/jobService'

const STATUS_COLORS: Record<string, string> = {
  'Applied': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'Online Test': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  'Interview': 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  'Offer': 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  'Rejected': 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
}

interface JobCardProps {
  job: Job
  isDragging?: boolean
}

export default function JobCard({ job, isDragging }: JobCardProps) {
  const navigate = useNavigate()
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: job.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}
      onClick={() => navigate(`/jobs/${job.id}`)}
      className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 cursor-pointer select-none"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <p className="font-display font-semibold text-slate-900 dark:text-white text-sm leading-tight">{job.role}</p>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">{job.company}</p>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap flex-shrink-0 ${STATUS_COLORS[job.status]}`}>
          {job.status}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        {job.location && (
          <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
            <span>📍</span> {job.location}
          </p>
        )}
        {job.salary && (
          <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
            <span>💰</span> {job.salary}
          </p>
        )}
        {job.date_applied && (
          <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
            <span>📅</span> {formatDate(job.date_applied)}
          </p>
        )}
      </div>
    </motion.div>
  )
}