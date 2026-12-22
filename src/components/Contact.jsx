import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [copiedField, setCopiedField] = useState(null)
  const [submittedNotice, setSubmittedNotice] = useState(false)

  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(label)
      setTimeout(() => setCopiedField(null), 2200)
    } catch {
      // ignore clipboard errors in unsupported contexts
    }
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.subject.trim()) next.subject = 'Please enter a subject.'
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).'
    }
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    if (submittedNotice) setSubmittedNotice(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const body = [
      `Hi Gosukula,`,
      ``,
      form.message.trim(),
      ``,
      `—`,
      `From: ${form.name.trim()} (${form.email.trim()})`,
    ].join('\n')

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      form.subject.trim(),
    )}&body=${encodeURIComponent(body)}`

    window.location.href = mailtoUrl
    setSubmittedNotice(true)
  }

  const handleCopyDraft = () => {
    const draft = `To: ${PERSONAL_INFO.email}\nSubject: ${form.subject || '(No subject)'}\nFrom: ${form.name || '(Your name)'} <${form.email || ''}>\n\n${form.message}`
    copyText(draft, 'draft')
  }

  return (
    <section id="contact" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something intelligent"
          description="Open to entry-level AI/ML, Generative AI, Python Developer, and Data Analyst roles — as well as thoughtful collaborations."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Contact Information
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Reach out directly via email or connect on LinkedIn and GitHub.
              </p>

              <div className="mt-6 space-y-4">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                      <Mail className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="block truncate text-sm font-medium text-slate-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-300"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(PERSONAL_INFO.email, 'email')}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/12 text-sky-600 dark:bg-sky-500/20 dark:text-sky-300">
                      <Phone className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Phone
                      </p>
                      <a
                        href={`tel:${PERSONAL_INFO.phone.replace(/-/g, '')}`}
                        className="block truncate text-sm font-medium text-slate-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-300"
                      >
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/12 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                <a
                  href={PERSONAL_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-white/85 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-white"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-white/85 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-white"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Opportunity, collaboration, or question"
                  className="w-full rounded-xl border border-slate-200 bg-white/85 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-white"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white/85 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-white"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/35"
                >
                  <Send className="h-4 w-4" />
                  <span>Open Email Draft</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-3 text-xs font-medium text-slate-600 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300"
                >
                  {copiedField === 'draft' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Draft Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>

              {submittedNotice && (
                <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-300">
                  Your default email app should open with your message pre-filled. If it
                  didn&apos;t launch, click <strong>Copy Message</strong> and email{' '}
                  <strong>{PERSONAL_INFO.email}</strong> directly.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
