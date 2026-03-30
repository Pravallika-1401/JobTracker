import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchJobs, fetchJob, createJob, updateJob, deleteJob } from '../services/jobService'
import type { JobInsert, JobUpdate } from '../services/jobService'

export const JOB_KEYS = {
  all: ['jobs'] as const,
  detail: (id: string) => ['jobs', id] as const,
}

export function useJobs() {
  return useQuery({ queryKey: JOB_KEYS.all, queryFn: fetchJobs })
}

export function useJob(id: string) {
  return useQuery({ queryKey: JOB_KEYS.detail(id), queryFn: () => fetchJob(id) })
}

export function useCreateJob() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createJob,
    onSuccess: () => qc.invalidateQueries({ queryKey: JOB_KEYS.all }),
  })
}

export function useUpdateJob() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: JobUpdate }) => updateJob(id, updates),
    onSuccess: () => qc.invalidateQueries({ queryKey: JOB_KEYS.all }),
  })
}

export function useDeleteJob() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteJob,
    onSuccess: () => qc.invalidateQueries({ queryKey: JOB_KEYS.all }),
  })
}