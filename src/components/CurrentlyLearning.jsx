import { motion } from 'framer-motion'
import { GitBranch, MessageSquareText, Mic, Sparkles } from 'lucide-react'
import { CURRENTLY_LEARNING } from '../data/portfolioData'

const ICON_MAP = {
  MessageSquareText,
  Mic,
  Sparkles,
  GitBranch,
}

export function CurrentlyLearning() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className="mt-14 overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/8 via-purple-500/6 to-sky-500/8 p-6 sm:p-8 dark:border-indigo-400/20 dark:from-indigo-500/12 dark:via-purple-500/8 dark:to-sky-500/10"
    >
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
          </span>
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Currently Learning
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
          Continuous exploration &amp; hands-on practice
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CURRENTLY_LEARNING.map((item, idx) => {
          const Icon = ICON_MAP[item.icon] || Sparkles
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group rounded-2xl border border-slate-200/80 bg-white/80 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/50 dark:border-slate-800/80 dark:bg-slate-900/75"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span className="rounded-full bg-purple-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-purple-700 uppercase dark:bg-purple-500/20 dark:text-purple-300">
                  {item.tag}
                </span>
              </div>
              <h4 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
