import { ArrowUp, Mail } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

export function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-slate-200/80 bg-white/60 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#060913]/80">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-sky-500 font-display text-xs font-bold text-white">
                {PERSONAL_INFO.shortName}
              </span>
              <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              AI &amp; Machine Learning Enthusiast · Python Developer · Data Analyst
            </p>
          </div>

          {/* Quick links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social + back to top */}
          <div className="flex items-center gap-2">
            <a
              href={PERSONAL_INFO.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-indigo-300"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-indigo-300"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-indigo-300"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Back to top"
              title="Back to top"
              className="ml-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 transition-all hover:bg-indigo-500 hover:text-white dark:bg-indigo-500/20 dark:text-indigo-300"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/70 dark:text-slate-500">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p>Built with React, Vite, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  )
}
