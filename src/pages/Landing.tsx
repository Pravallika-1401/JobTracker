import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const features = [
  { icon: '📋', title: 'Kanban Board', desc: 'Visualize all your applications across stages with drag & drop.' },
  { icon: '📊', title: 'Analytics', desc: 'Track success rates, weekly activity, and status breakdowns.' },
  { icon: '🔔', title: 'Stay Organized', desc: 'Never lose track of a job — store links, salaries, and notes.' },
  { icon: '🌙', title: 'Dark Mode', desc: 'Easy on the eyes, day or night.' },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-auto">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-16 py-5">
        <div className="flex items-center gap-2">
          <span className="text-2xl">💼</span>
          <span className="font-display font-bold text-xl tracking-tight">JobTracker</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-4 py-2">
            Login
          </Link>
          <Link to="/signup" className="text-sm font-semibold bg-sky-500 hover:bg-sky-600 text-white px-5 py-2.5 rounded-xl transition-colors">
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 md:px-16 pt-24 pb-20 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/20 text-sky-400 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
            🚀 Your job search, simplified
          </div>
          <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-tight mb-6">
            Track Every
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500"> Application</span>
            <br />with JobTracker
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            From "Applied" to "Offer" — manage your entire job hunt on a beautiful Kanban board with analytics.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/signup" className="px-8 py-4 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-xl transition-colors text-lg">
              Get Started Free
            </Link>
            <Link to="/login" className="px-8 py-4 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold rounded-xl transition-colors text-lg">
              Login
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="px-6 md:px-16 pb-24 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-sky-500/50 transition-colors"
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-display font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="text-center py-8 text-slate-600 text-sm border-t border-slate-800">
        © {new Date().getFullYear()} JobTracker. Built with ❤️
      </footer>
    </div>
  )
}