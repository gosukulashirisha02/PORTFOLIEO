import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  ArrowUpRight,
  Compass,
  FileText,
  PieChart,
  ScanEye,
} from 'lucide-react'
import { PERSONAL_INFO, PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'
import { ProjectModal } from './ProjectModal'
import { GitHubIcon } from './SocialIcons'

const ICON_MAP = {
  Compass,
  FileText,
  Activity,
  PieChart,
  ScanEye,
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Intelligent apps & data solutions"
          description="Practical projects spanning LLM agents, RAG document Q&A, machine learning classification, deep learning vision, and Power BI analytics."
        />

        {/* Filter bar */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/25'
                  : 'border border-slate-200 bg-white/70 text-slate-600 hover:border-indigo-400/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => {
            const Icon = ICON_MAP[project.icon] || Compass
            const repoLink = project.repoUrl || PERSONAL_INFO.social.github

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`glass-panel group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-400/45 hover:shadow-2xl hover:shadow-indigo-500/10 ${
                  activeCategory === 'All' && index < 2 ? 'lg:col-span-1' : ''
                }`}
              >
                {/* Visual Artwork Banner */}
                <div
                  className={`relative flex h-44 flex-col justify-between overflow-hidden bg-gradient-to-br ${project.gradient} p-5 text-white`}
                >
                  {/* Decorative concentric rings */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-8 -bottom-10 h-40 w-40 rounded-full border border-white/20 transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -right-2 -bottom-4 h-24 w-24 rounded-full bg-white/10 blur-xl"
                  />

                  <div className="relative flex items-center justify-between">
                    <span className="rounded-full bg-black/20 px-3 py-1 font-mono text-[11px] font-medium tracking-wide uppercase backdrop-blur-md">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs font-semibold text-white/75">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="relative flex items-end justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/18 shadow-inner backdrop-blur-md transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-right font-mono text-[11px] text-white/85">
                      {project.subtitle}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-300">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.summary}
                  </p>

                  {/* Tech pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200/80 bg-slate-100/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="rounded-md bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-300">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Card Footer Buttons */}
                  <div className="mt-auto flex items-center gap-2.5 pt-6">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-indigo-600 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-indigo-400 dark:hover:text-slate-950"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <a
                      href={repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={
                        project.repoUrl
                          ? `View ${project.title} on GitHub`
                          : 'View GitHub Profile (direct repo link coming soon)'
                      }
                      aria-label={
                        project.repoUrl
                          ? `${project.title} GitHub repository`
                          : `${project.title} — GitHub profile`
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-all hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Honest note about repo links */}
        <p className="mt-8 text-center font-mono text-xs text-slate-500 dark:text-slate-400">
          More experiments &amp; updates on{' '}
          <a
            href={PERSONAL_INFO.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 underline decoration-indigo-500/40 underline-offset-4 hover:text-indigo-500 dark:text-indigo-300"
          >
            github.com/gosukulashirisha02
          </a>
        </p>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
