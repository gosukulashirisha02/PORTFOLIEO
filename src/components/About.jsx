import { motion } from 'framer-motion'
import { CheckCircle2, Target } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function About() {
  const { about } = PERSONAL_INFO

  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={about.headline}
          description="Passionate about building intelligent, practical solutions across AI, Machine Learning, Deep Learning, and Data Analytics."
          align="left"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-5 lg:col-span-7"
          >
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-slate-600 sm:text-[1.0625rem] dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}

            {/* Career Objective highlight */}
            <div className="mt-6 rounded-2xl border border-indigo-500/20 bg-indigo-500/6 p-5 dark:border-indigo-400/20 dark:bg-indigo-500/10">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                  <Target className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold tracking-wide text-indigo-700 uppercase dark:text-indigo-300">
                    Career Objective
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {about.objective}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Metrics & Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {/* Stat Grid */}
            <div className="grid grid-cols-2 gap-4">
              {about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="glass-panel rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/40"
                >
                  <p className="gradient-text font-display text-3xl font-bold tracking-tight">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Strengths Card */}
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Core Strengths
              </h3>
              <ul className="mt-4 space-y-3">
                {about.strengths.map((strength) => (
                  <li
                    key={strength}
                    className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
