import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import {
  DndContext, DragEndEvent, DragStartEvent, DragOverlay,
  PointerSensor, useSensor, useSensors, closestCorners,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import Navbar from '../components/Navbar'
import KanbanColumn from '../components/KanbanColumn'
import AddJobModal from '../components/AddJobModal'
import AnalyticsCards from '../components/AnalyticsCards'
import ChartSection from '../components/ChartSection'
import EmptyState from '../components/EmptyState'
import JobCard from '../components/JobCard'
import { useJobs, useUpdateJob } from '../hooks/useJobs'
import type { Job } from '../services/jobService'

const STATUSES = ['Applied', 'Online Test', 'Interview', 'Offer', 'Rejected'] as const

export default function Dashboard() {
  const { data: jobs = [], isLoading } = useJobs()
  const { mutate: updateJob } = useUpdateJob()
  const [addOpen, setAddOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState<string | null>(null)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [view, setView] = useState<'kanban' | 'analytics'>('kanban')

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))

  const handleDragStart = useCallback((e: DragStartEvent) => {
    setActiveId(String(e.active.id))
  }, [])

  const handleDragEnd = useCallback((e: DragEndEvent) => {
    setActiveId(null)
    const { active, over } = e
    if (!over) return
    const activeJob = jobs.find(j => j.id === active.id)
    if (!activeJob) return

    const overStatus = STATUSES.find(s => s === over.id)
    if (overStatus && activeJob.status !== overStatus) {
      updateJob({ id: activeJob.id, updates: { status: overStatus } })
    } else {
      const overJob = jobs.find(j => j.id === over.id)
      if (overJob && activeJob.status !== overJob.status) {
        updateJob({ id: activeJob.id, updates: { status: overJob.status } })
      }
    }
  }, [jobs, updateJob])

  const filteredJobs = activeFilter ? jobs.filter(j => j.status === activeFilter) : jobs
  const activeJob = jobs.find(j => j.id === activeId)

  const getColumnJobs = (status: string): Job[] =>
    filteredJobs.filter(j => j.status === status)

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-50 dark:bg-slate-950">
      <Navbar />

      <div className="flex-1 flex flex-col overflow-hidden p-4 md:p-6 gap-4">
        {/* Stat cards */}
        <AnalyticsCards jobs={jobs} activeFilter={activeFilter} onFilter={setActiveFilter} />

        {/* View toggle */}
        <div className="flex items-center justify-between">
          <div className="flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 gap-1">
            {(['kanban', 'analytics'] as const).map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                  view === v
                    ? 'bg-sky-500 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {v === 'kanban' ? '📋 Board' : '📊 Analytics'}
              </button>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setAddOpen(true)}
            className="px-5 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm"
          >
            + Add Job
          </motion.button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {isLoading ? (
            <div className="h-full flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : jobs.length === 0 ? (
            <EmptyState onAdd={() => setAddOpen(true)} />
          ) : view === 'analytics' ? (
            <div className="h-full overflow-y-auto">
              <ChartSection jobs={jobs} />
            </div>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCorners}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            >
              <div className="flex gap-4 h-full overflow-x-auto pb-2">
                {STATUSES.map(status => (
                  <KanbanColumn
                    key={status}
                    status={status}
                    jobs={getColumnJobs(status)}
                    activeId={activeId}
                  />
                ))}
              </div>
              <DragOverlay>
                {activeJob ? <JobCard job={activeJob} /> : null}
              </DragOverlay>
            </DndContext>
          )}
        </div>
      </div>

      <AddJobModal open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  )
}