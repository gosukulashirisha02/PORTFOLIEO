import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, Mail, MapPin, Sparkles, User } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.titles.length)
    }, 3200)
    return () => clearInterval(timer)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-16 sm:pt-32 md:pb-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: Copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-700 sm:text-sm dark:border-indigo-400/25 dark:bg-indigo-500/12 dark:text-indigo-200"
          >
            <Sparkles className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-300" />
            <span>Computer Science and Engineering Graduate (2026)</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08] dark:text-white"
          >
            Hello, I&apos;m{' '}
            <span className="gradient-text block sm:inline">
              {PERSONAL_INFO.name}.
            </span>
          </motion.h1>

          {/* Primary + rotating role line */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 flex min-h-[2.25rem] items-center gap-2.5 text-lg font-semibold text-slate-700 sm:text-2xl dark:text-slate-200"
          >
            <span className="h-0.5 w-7 rounded-full bg-gradient-to-r from-indigo-500 to-sky-400" />
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PERSONAL_INFO.titles[roleIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {PERSONAL_INFO.titles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400"
          >
            {PERSONAL_INFO.heroIntro}
          </motion.p>

          {/* Location chip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400"
          >
            <MapPin className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
            <span>{PERSONAL_INFO.location}</span>
          </motion.div>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-sky-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/35"
            >
              <span>View My Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300/90 bg-white/75 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/65 dark:text-slate-100 dark:hover:border-indigo-400/70 dark:hover:text-indigo-300"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mt-8 flex items-center gap-3"
          >
            <span className="font-mono text-xs tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Connect
            </span>
            <span className="h-px w-6 bg-slate-300 dark:bg-slate-700" />
            <a
              href={PERSONAL_INFO.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-400/60 hover:text-indigo-600 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-400/60 dark:hover:text-indigo-300"
            >
              <LinkedInIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href={PERSONAL_INFO.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-400/60 hover:text-indigo-600 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-400/60 dark:hover:text-indigo-300"
            >
              <GitHubIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-400/60 hover:text-indigo-600 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-400/60 dark:hover:text-indigo-300"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
          </motion.div>
        </div>

        {/* Right: Profile Image Placeholder Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative h-72 w-72 sm:h-88 sm:w-88 lg:h-[24rem] lg:w-[24rem]">
            {/* Outer subtle conic glow ring */}
            <div className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-indigo-500/35 via-purple-500/25 to-sky-400/35 blur-2xl dark:from-indigo-500/30 dark:via-purple-500/25 dark:to-sky-400/25" />

            {/* Decorative rotated backplate */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rotate-6 rounded-[2rem] border border-indigo-400/25 bg-gradient-to-br from-indigo-500/10 to-purple-500/10"
            />

            {/* Main portrait container */}
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-slate-100 via-white to-indigo-50/70 shadow-2xl dark:border-slate-700/70 dark:from-[#0f172a] dark:via-[#0b1120] dark:to-[#171230]">
              {PERSONAL_INFO.profileImage ? (
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.name}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <>
                  {/* Subtle inner mesh */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(129,140,248,0.22),transparent_65%)]"
                  />
                  <div className="relative flex flex-col items-center gap-4 px-6 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-indigo-400/40 bg-gradient-to-br from-indigo-500 via-purple-500 to-sky-500 text-white shadow-xl shadow-indigo-500/30 sm:h-28 sm:w-28">
                      <span className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                        {PERSONAL_INFO.shortName}
                      </span>
                    </div>
                    <div>
                      <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                        {PERSONAL_INFO.name}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        <User className="h-3 w-3" />
                        Profile Photo Placeholder
                      </p>
                    </div>
                    <span className="rounded-full border border-indigo-500/20 bg-indigo-500/8 px-3 py-1 font-mono text-[10px] tracking-wide text-indigo-600 dark:text-indigo-300">
                      Add /public/profile.jpg to replace
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Floating minimal badge 1 */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel absolute -top-4 -left-4 hidden items-center gap-2 rounded-2xl px-3.5 py-2 shadow-lg sm:flex"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span className="font-mono text-xs font-medium text-slate-700 dark:text-slate-200">
                RAG · LLMs
              </span>
            </motion.div>

            {/* Floating minimal badge 2 */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="glass-panel absolute -right-4 bottom-8 hidden items-center gap-2 rounded-2xl px-3.5 py-2 shadow-lg sm:flex"
            >
              <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
              <span className="font-mono text-xs font-medium text-slate-700 dark:text-slate-200">
                Python · FastAPI
              </span>
            </motion.div>

            {/* Floating minimal badge 3 */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
              className="glass-panel absolute -bottom-4 left-8 hidden items-center gap-2 rounded-2xl px-3.5 py-2 shadow-lg sm:flex"
            >
              <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
              <span className="font-mono text-xs font-medium text-slate-700 dark:text-slate-200">
                ML · Power BI
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
