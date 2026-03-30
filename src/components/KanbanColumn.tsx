import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import JobCard from './JobCard'
import type { Job } from '../services/jobService'

const COLUMN_COLORS: Record<string, string> = {
  'Applied': 'bg-blue-500',
  'Online Test': 'bg-yellow-500',
  'Interview': 'bg-purple-500',
  'Offer': 'bg-green-500',
  'Rejected': 'bg-red-500',
}

interface KanbanColumnProps {
  status: string
  jobs: Job[]
  activeId: string | null
}

export default function KanbanColumn({ status, jobs, activeId }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status })

  return (
    <div className="flex flex-col flex-shrink-0 w-72 md:w-64 lg:w-72 h-full">
      {/* Column header */}
      <div className="flex items-center gap-2 mb-3 px-1">
        <span className={`w-2.5 h-2.5 rounded-full ${COLUMN_COLORS[status]}`} />
        <h3 className="font-display font-semibold text-sm text-slate-800 dark:text-slate-200 flex-1">{status}</h3>
        <span className="text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full px-2 py-0.5 min-w-[24px] text-center">
          {jobs.length}
        </span>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className={`flex-1 rounded-xl overflow-y-auto p-2 flex flex-col gap-2 transition-colors ${
          isOver
            ? 'bg-sky-50 dark:bg-sky-900/20 border-2 border-dashed border-sky-400'
            : 'bg-slate-100 dark:bg-slate-800/50 border-2 border-transparent'
        }`}
      >
        <SortableContext items={jobs.map(j => j.id)} strategy={verticalListSortingStrategy}>
          {jobs.map(job => (
            <JobCard key={job.id} job={job} isDragging={activeId === job.id} />
          ))}
        </SortableContext>
        {jobs.length === 0 && (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-xs text-slate-400 dark:text-slate-600 text-center py-8">Drop here</p>
          </div>
        )}
      </div>
    </div>
  )
}