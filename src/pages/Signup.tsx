import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import supabase from '../services/supabaseClient'

export default function Signup() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirm) { setError('Passwords do not match.'); return }
    setLoading(true); setError('')
    const { error } = await supabase.auth.signUp({ email, password })
    setLoading(false)
    if (error) setError(error.message)
    else { setSuccess(true); setTimeout(() => navigate('/login'), 2000) }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-900 rounded-2xl border border-slate-800 p-8"
      >
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="text-3xl">💼</span>
          <span className="font-display font-bold text-2xl text-white">JobTracker</span>
        </div>

        <h2 className="font-display font-semibold text-xl text-white text-center mb-6">Create your account</h2>

        {success && <p className="text-green-400 text-sm mb-4 p-3 bg-green-900/20 rounded-lg text-center">Account created! Check your email to confirm. Redirecting...</p>}
        {error && <p className="text-red-400 text-sm mb-4 p-3 bg-red-900/20 rounded-lg text-center">{error}</p>}

        <form onSubmit={handleSignup} className="flex flex-col gap-4">
          <input
            type="email" placeholder="Email" value={email}
            onChange={e => setEmail(e.target.value)} required
            className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
          />
          <input
            type="password" placeholder="Password" value={password}
            onChange={e => setPassword(e.target.value)} required
            className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
          />
          <input
            type="password" placeholder="Confirm Password" value={confirm}
            onChange={e => setConfirm(e.target.value)} required
            className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
          />
          <button
            type="submit" disabled={loading}
            className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-600 disabled:opacity-60 text-white font-semibold transition-colors"
          >
            {loading ? 'Creating...' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="text-sky-400 hover:text-sky-300">Login</Link>
        </p>
      </motion.div>
    </div>
  )
}