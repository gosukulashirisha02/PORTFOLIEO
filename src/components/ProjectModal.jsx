import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  CheckCircle2,
  Compass,
  ExternalLink,
  FileText,
  PieChart,
  ScanEye,
  X,
} from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { GitHubIcon } from './SocialIcons'

const ICON_MAP = {
  Compass,
  FileText,
  Activity,
  PieChart,
  ScanEye,
}

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#0c1222]"
          >
            {/* Header banner */}
            <div
              className={`relative bg-gradient-to-br ${project.gradient} p-6 sm:p-8 text-white`}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-md transition-colors hover:bg-black/45"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/18 backdrop-blur-md">
                  {(() => {
                    const Icon = ICON_MAP[project.icon] || Compass
                    return <Icon className="h-6 w-6 text-white" />
                  })()}
                </span>
                <span className="rounded-full bg-white/18 px-3 py-1 font-mono text-xs font-medium tracking-wide uppercase backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-5 font-display text-2xl font-bold sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-white/85">{project.subtitle}</p>
            </div>

            {/* Body */}
            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-300">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {project.summary}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-300">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-300">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <a
                  href={project.repoUrl || PERSONAL_INFO.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:from-indigo-500 hover:to-purple-500"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>{project.repoUrl ? 'View Repository' : 'GitHub Profile'}</span>
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-200"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                )}

                {!project.repoUrl && (
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Direct repo link can be added in portfolioData.js
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
