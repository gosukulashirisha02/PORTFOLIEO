import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Globe,
  Layers,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

const ICON_MAP = {
  Sparkles,
  Code2,
  BrainCircuit,
  BarChart3,
  Layers,
  Globe,
  Wrench,
}

export function Skills() {
  const [selected, setSelected] = useState('all')

  const visibleCategories =
    selected === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selected)

  return (
    <section id="skills" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & technologies I work with"
          description="Organized across Generative AI, Machine Learning, Deep Learning, Data Analytics, Python engineering, and modern backend APIs."
        />

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setSelected('all')}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-all sm:text-sm ${
              selected === 'all'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/25'
                : 'border border-slate-200 bg-white/70 text-slate-600 hover:border-indigo-400/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelected(cat.id)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                selected === cat.id
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/25'
                  : 'border border-slate-200 bg-white/70 text-slate-600 hover:border-indigo-400/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, index) => {
            const Icon = ICON_MAP[category.icon] || Code2
            return (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className={`glass-panel group flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/45 hover:shadow-xl hover:shadow-indigo-500/8 ${
                  selected === 'all' && category.id === 'ai-genai' ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent} text-white shadow-md transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                      <span className="font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-300">
                        {category.focusLabel}
                      </span>
                    </div>
                  </div>

                  {/* Qualitative 4-segment visual indicator */}
                  <div
                    className="flex shrink-0 items-center gap-1 pt-1"
                    title={`Focus level: ${category.focusLabel}`}
                    aria-label={`Focus level: ${category.focusLabel}`}
                  >
                    {[1, 2, 3, 4].map((step) => (
                      <span
                        key={step}
                        className={`h-2 w-3.5 rounded-full transition-colors ${
                          step <= category.level
                            ? `bg-gradient-to-r ${category.accent}`
                            : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200/80 bg-slate-100/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 transition-colors group-hover:border-indigo-400/30 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
