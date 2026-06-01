import { useRef, useState, type ChangeEvent, type ComponentType, type FormEvent } from 'react'
import {
  FaCircleCheck,
  FaCircleExclamation,
  FaEnvelope,
  FaFileArrowDown,
  FaGithub,
  FaLocationDot,
  FaPaperPlane,
  FaPhone,
} from 'react-icons/fa6'
import { portfolioData } from '../../data/portfolio'
import { ButtonLink } from '../ui/ButtonLink'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

type ContactForm = {
  name: string
  email: string
  subject: string
  message: string
}

type ContactErrors = Partial<Record<keyof ContactForm, string>>

type ContactStatusTone = 'neutral' | 'success' | 'warning' | 'error'

type ContactCard = {
  label: string
  value: string
  icon: ComponentType<{ className?: string }>
  href?: string
}

const initialForm: ContactForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const web3FormsAccessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ?? ''
const isWeb3FormsConfigured = web3FormsAccessKey.length > 0
const defaultStatusMessage = isWeb3FormsConfigured
  ? 'Send a message directly from the website.'
  : 'Web3Forms is not configured yet, so the form will open a prefilled Gmail draft as a fallback.'

function openGmailDraft(form: ContactForm) {
  const trimmedName = form.name.trim()
  const trimmedEmail = form.email.trim()
  const trimmedSubject = form.subject.trim()
  const trimmedMessage = form.message.trim()
  const gmailComposeUrl =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&to=${encodeURIComponent(portfolioData.personal.email)}` +
    `&su=${encodeURIComponent(`Portfolio Contact: ${trimmedSubject}`)}` +
    `&body=${encodeURIComponent(
      `Hi Nithisha,\n\nMy name is ${trimmedName}.\n\n${trimmedMessage}\n\nYou can reach me at ${trimmedEmail}.`,
    )}`

  const popup = window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer')

  if (!popup) {
    window.location.href = gmailComposeUrl
  }
}

const contactCards: ContactCard[] = [
  {
    label: 'Email',
    value: portfolioData.personal.email,
    href: `mailto:${portfolioData.personal.email}`,
    icon: FaEnvelope,
  },
  {
    label: 'Phone',
    value: portfolioData.personal.phone,
    href: portfolioData.personal.phoneHref,
    icon: FaPhone,
  },
  {
    label: 'Location',
    value: portfolioData.personal.location,
    icon: FaLocationDot,
  },
]

function validateForm(form: ContactForm): ContactErrors {
  const errors: ContactErrors = {}

  if (!form.name.trim()) {
    errors.name = 'Please enter your name.'
  }

  if (!form.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!emailPattern.test(form.email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!form.subject.trim()) {
    errors.subject = 'Please add a subject.'
  }

  if (!form.message.trim()) {
    errors.message = 'Please add a message.'
  } else if (form.message.trim().length < 20) {
    errors.message = 'Please share a little more detail in your message.'
  }

  return errors
}

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement | null>(null)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusTone, setStatusTone] = useState<ContactStatusTone>(
    isWeb3FormsConfigured ? 'neutral' : 'warning',
  )
  const [statusMessage, setStatusMessage] = useState(defaultStatusMessage)

  const isFormValid = Object.keys(validateForm(form)).length === 0

  const handleFieldChange =
    (field: keyof ContactForm) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value
      setForm((currentForm) => ({
        ...currentForm,
        [field]: value,
      }))

      if (errors[field]) {
        setErrors((currentErrors) => ({
          ...currentErrors,
          [field]: undefined,
        }))
      }

      if (statusTone !== 'error' && statusMessage !== defaultStatusMessage) {
        setStatusTone(isWeb3FormsConfigured ? 'neutral' : 'warning')
        setStatusMessage(defaultStatusMessage)
      }
    }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validateForm(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatusTone('error')
      setStatusMessage('Please fix the highlighted fields and try again.')
      return
    }

    setIsSubmitting(true)
    setStatusTone('neutral')
    setStatusMessage('Sending your message...')

    try {
      if (!isWeb3FormsConfigured || !formRef.current) {
        openGmailDraft(form)
        setStatusTone('warning')
        setStatusMessage(
          'Web3Forms is not configured yet, so a prefilled Gmail draft has been opened.',
        )
        return
      }

      const formData = new FormData(formRef.current)
      formData.set('access_key', web3FormsAccessKey)
      formData.set('subject', `Portfolio Contact: ${form.subject.trim()}`)
      formData.set('from_name', `${portfolioData.personal.shortName} Portfolio`)
      formData.set('replyto', form.email.trim())

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })

      const result = (await response.json()) as { success?: boolean; message?: string }

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Message could not be sent.')
      }

      setForm(initialForm)
      setStatusTone('success')
      setStatusMessage('Message sent successfully. I will get back to you soon.')
    } catch {
      openGmailDraft(form)
      setStatusTone('warning')
      setStatusMessage('Direct sending is unavailable right now, so a Gmail draft has been opened.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const statusClassName =
    statusTone === 'success'
      ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-100'
      : statusTone === 'warning'
        ? 'border-amber-300/25 bg-amber-500/10 text-amber-100'
        : statusTone === 'error'
          ? 'border-rose-400/25 bg-rose-500/10 text-rose-100'
          : isFormValid
            ? 'border-sky-400/20 bg-sky-500/10 text-sky-100'
            : 'border-[var(--border)] bg-white/4 text-[var(--text-secondary)]'

  const StatusIcon = statusTone === 'success' ? FaCircleCheck : FaCircleExclamation
  const statusEyebrow =
    statusTone === 'success'
      ? 'Delivered'
      : statusTone === 'warning'
        ? 'Fallback Ready'
        : statusTone === 'error'
          ? 'Needs Attention'
          : isSubmitting
            ? 'Submitting'
            : 'Contact Status'

  return (
    <section id="contact" className="section-anchor section-shell px-0 py-18 md:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something thoughtful, polished, and impactful"
          description="Whether it is a frontend role, a React project, or a product idea that needs clean execution, I would love to connect."
        />
      </Reveal>

      <div className="mt-10 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="space-y-6">
          <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-300/80">
              Contact Information
            </p>
            <div className="mt-6 space-y-4">
              {contactCards.map((card) => {
                const Icon = card.icon
                const cardContent = (
                  <>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">
                        {card.label}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[var(--text-primary)]">
                        {card.value}
                      </p>
                    </div>
                  </>
                )

                if (card.href) {
                  return (
                    <a
                      key={card.label}
                      href={card.href}
                      className="flex items-start gap-4 rounded-[1.5rem] border border-[var(--border)] bg-white/4 p-4 transition hover:border-[var(--border-strong)]"
                    >
                      {cardContent}
                    </a>
                  )
                }

                return (
                  <div
                    key={card.label}
                    className="flex items-start gap-4 rounded-[1.5rem] border border-[var(--border)] bg-white/4 p-4"
                  >
                    {cardContent}
                  </div>
                )
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink
                href={portfolioData.personal.githubProfile}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
              >
                <FaGithub className="h-4 w-4" />
                GitHub
              </ButtonLink>
              <ButtonLink href={portfolioData.personal.resumeHref} download variant="secondary">
                <FaFileArrowDown className="h-4 w-4" />
                Resume
              </ButtonLink>
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-300/80">
              Availability
            </p>
            <h3 className="mt-4 text-2xl font-bold text-[var(--text-primary)]">
              Ready for frontend roles and collaborative product work
            </h3>
            <p className="mt-4 text-base leading-8 text-[var(--text-secondary)]">
              I am actively looking for opportunities where I can contribute to modern web
              products, sharpen my React and TypeScript expertise, and grow within a strong team.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ['Focus Area', 'Frontend Development'],
                ['Preferred Work', 'React Product Interfaces'],
                ['Location', portfolioData.personal.location],
                ['Response Style', 'Email or phone'],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-[1.35rem] border border-[var(--border)] bg-white/4 px-4 py-4"
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    {label}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--text-primary)]">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="glass-panel rounded-[2rem] p-6 sm:p-8">
          <p className="text-sm uppercase tracking-[0.28em] text-sky-300/80">Contact Form</p>
          <h3 className="mt-4 text-3xl font-bold text-[var(--text-primary)]">
            Send a message with built-in validation
          </h3>
          <p className="mt-4 text-base leading-8 text-[var(--text-secondary)]">
            This form validates client-side and sends directly with Web3Forms once your access key
            is configured. Until then, it falls back to a prefilled Gmail draft instead of sending
            visitors to an error page.
          </p>

          <form ref={formRef} className="mt-8 space-y-5" noValidate onSubmit={handleSubmit}>
            <input type="hidden" name="botcheck" value="" />
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Name
                </span>
                <input
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleFieldChange('name')}
                  className="w-full rounded-[1.2rem] border border-[var(--border)] bg-white/4 px-4 py-3.5 text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)]"
                  placeholder="Your name"
                />
                {errors.name ? <p className="mt-2 text-sm text-rose-300">{errors.name}</p> : null}
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Email
                </span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleFieldChange('email')}
                  className="w-full rounded-[1.2rem] border border-[var(--border)] bg-white/4 px-4 py-3.5 text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)]"
                  placeholder="your@email.com"
                />
                {errors.email ? (
                  <p className="mt-2 text-sm text-rose-300">{errors.email}</p>
                ) : null}
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                Subject
              </span>
              <input
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleFieldChange('subject')}
                className="w-full rounded-[1.2rem] border border-[var(--border)] bg-white/4 px-4 py-3.5 text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)]"
                placeholder="How can we work together?"
              />
              {errors.subject ? (
                <p className="mt-2 text-sm text-rose-300">{errors.subject}</p>
              ) : null}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                Message
              </span>
              <textarea
                name="message"
                rows={6}
                value={form.message}
                onChange={handleFieldChange('message')}
                className="w-full resize-none rounded-[1.2rem] border border-[var(--border)] bg-white/4 px-4 py-3.5 text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)]"
                placeholder="Share your project, opportunity, or idea."
              />
              {errors.message ? (
                <p className="mt-2 text-sm text-rose-300">{errors.message}</p>
              ) : null}
            </label>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div
                aria-live="polite"
                className={`flex min-h-[5rem] flex-1 items-start gap-3 rounded-[1.35rem] border px-4 py-3 ${statusClassName}`}
              >
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black/10 text-current">
                  <StatusIcon className={`h-4 w-4 ${isSubmitting ? 'animate-pulse' : ''}`} />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-current/80">
                    {statusEyebrow}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-current">{statusMessage}</p>
                </div>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-w-[12rem] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#1E40AF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(37,99,235,0.35)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-80 disabled:hover:translate-y-0"
              >
                <FaPaperPlane className={`h-4 w-4 ${isSubmitting ? 'animate-bounce' : ''}`} />
                {isSubmitting
                  ? 'Sending...'
                  : isWeb3FormsConfigured
                    ? 'Send Message'
                    : 'Open Gmail Draft'}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
