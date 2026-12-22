import { motion } from 'framer-motion'
import { BadgeCheck, Clock, ExternalLink, FilePlus2 } from 'lucide-react'
import { CERTIFICATIONS } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'
import { CurrentlyLearning } from './CurrentlyLearning'

export function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications & Learning"
          title="Credentials & ongoing growth"
          description="Verified training completed alongside editable slots for upcoming Machine Learning, Deep Learning, NLP, Generative AI, and Data Analytics certificates."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const isVerified = !cert.isPlaceholder
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className={`flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 ${
                  isVerified
                    ? 'glass-panel border-emerald-500/30 hover:border-emerald-400/55 dark:border-emerald-500/25'
                    : 'border border-dashed border-slate-300 bg-white/45 hover:border-indigo-400/50 dark:border-slate-700/80 dark:bg-slate-900/35'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      isVerified
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                        : 'bg-indigo-500/10 text-indigo-500 dark:text-indigo-300'
                    }`}
                  >
                    {isVerified ? (
                      <BadgeCheck className="h-5 w-5" />
                    ) : cert.status === 'In Progress' ? (
                      <Clock className="h-5 w-5" />
                    ) : (
                      <FilePlus2 className="h-5 w-5" />
                    )}
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide uppercase ${
                      isVerified
                        ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                        : cert.status === 'In Progress'
                          ? 'bg-amber-500/12 text-amber-700 dark:text-amber-300'
                          : 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {cert.status}
                  </span>
                </div>

                <span className="mt-4 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-300">
                  {cert.domain}
                </span>
                <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {cert.issuer}
                </p>

                <div className="mt-auto flex items-center justify-between pt-5">
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {cert.duration}
                  </span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>

        <p className="mt-5 text-center font-mono text-xs text-slate-500 dark:text-slate-400">
          Placeholder slots are intentionally left blank so you can add verified certificates in{' '}
          <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            src/data/portfolioData.js
          </code>
        </p>

        {/* Currently Learning Spotlight */}
        <CurrentlyLearning />
      </div>
    </section>
  )
}
