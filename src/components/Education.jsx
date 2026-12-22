import { motion } from 'framer-motion'
import { Award, BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react'
import { ACHIEVEMENTS, EDUCATION } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education & Publication"
          title="Academic background"
          description="Grounded in Computer Science and Engineering with a published research contribution."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <div className="lg:col-span-7">
            {EDUCATION.map((edu) => (
              <motion.article
                key={edu.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className="glass-panel relative h-full overflow-hidden rounded-3xl p-7 sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500"
                />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25">
                    <GraduationCap className="h-6.5 w-6.5" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:text-indigo-200">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.period}
                    </span>
                    <span className="rounded-full bg-emerald-500/12 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      {edu.grade}
                    </span>
                  </div>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {edu.degree}
                </h3>
                <p className="gradient-text mt-1 font-display text-lg font-semibold">
                  {edu.field}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <BookOpen className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                    {edu.institution}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    <MapPin className="h-4 w-4" />
                    {edu.location}
                  </span>
                </div>

                <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Areas of Focus
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {edu.focus.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-slate-200/80 bg-slate-100/80 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Publication / Achievement Card */}
          <div className="lg:col-span-5">
            {ACHIEVEMENTS.map((item) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-panel relative flex h-full flex-col overflow-hidden rounded-3xl p-7 sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500"
                />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/25">
                    <Award className="h-6.5 w-6.5" />
                  </div>
                  <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 font-mono text-xs font-medium text-sky-700 dark:text-sky-300">
                    {item.venue} · {item.date}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 font-display text-base font-medium leading-snug text-indigo-700 dark:text-indigo-300">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
