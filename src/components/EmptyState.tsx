interface EmptyStateProps {
  onAdd: () => void
}

export default function EmptyState({ onAdd }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-4">
      <div className="text-6xl">📋</div>
      <h3 className="font-display text-xl font-semibold text-slate-700 dark:text-slate-300">
        No applications yet
      </h3>
      <p className="text-slate-500 dark:text-slate-400 max-w-xs">
        Add your first job to get started →
      </p>
      <button
        onClick={onAdd}
        className="mt-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold transition-colors"
      >
        + Add Job
      </button>
    </div>
  )
}