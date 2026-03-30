import supabase from './supabaseClient'

export interface Job {
  id: string
  user_id: string
  company: string
  role: string
  location: string | null
  job_link: string | null
  salary: string | null
  status: 'Applied' | 'Online Test' | 'Interview' | 'Offer' | 'Rejected'
  notes: string | null
  date_applied: string | null
  created_at: string
}

export type JobInsert = Omit<Job, 'id' | 'user_id' | 'created_at'>
export type JobUpdate = Partial<JobInsert>

export async function fetchJobs(): Promise<Job[]> {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data as Job[]
}

export async function fetchJob(id: string): Promise<Job> {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('id', id)
    .single()
  if (error) throw error
  return data as Job
}

export async function createJob(job: JobInsert): Promise<Job> {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')
  const { data, error } = await supabase
    .from('jobs')
    .insert({ ...job, user_id: user.id })
    .select()
    .single()
  if (error) throw error
  return data as Job
}

export async function updateJob(id: string, updates: JobUpdate): Promise<Job> {
  const { data, error } = await supabase
    .from('jobs')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as Job
}

export async function deleteJob(id: string): Promise<void> {
  const { error } = await supabase.from('jobs').delete().eq('id', id)
  if (error) throw error
}