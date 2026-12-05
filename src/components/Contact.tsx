import { useState, type FormEvent } from 'react'
import { CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

type Errors = { name?: string; email?: string; message?: string }

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const contactMethods = [
  { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref, external: false },
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, external: false },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'gaurav-chauhan2004',
    href: profile.linkedin,
    external: true,
  },
  { icon: Github, label: 'GitHub', value: 'Gaurav8683', href: profile.github, external: true },
]

// FormSubmit delivers submissions straight to the recipient's inbox — no backend,
// no API key. (The very first submission triggers a one-time activation email.)
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  function validate(): Errors {
    const e: Errors = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!form.email.trim()) e.email = 'Please enter your email.'
    else if (!emailRe.test(form.email.trim())) e.email = 'Please enter a valid email address.'
    if (!form.message.trim()) e.message = 'Please enter a message.'
    else if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
    return e
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio enquiry from ${form.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      // FormSubmit returns HTTP 200 even on failure — the real result is in the
      // JSON body's `success` field, so check that, not just res.ok.
      const data = (await res.json().catch(() => null)) as { success?: string } | null
      if (!res.ok || String(data?.success) !== 'true') {
        throw new Error(`Submission failed (${res.status})`)
      }
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
    if (status !== 'idle') setStatus('idle')
  }

  const fieldBase =
    'w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/30'

  return (
    <section id="contact" className="scroll-mt-20 bg-white/60 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Meaningful With Data."
          subtitle="Have a project, opportunity, or collaboration in mind? Let's connect and turn data into insights."
          align="center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {/* Contact methods */}
          <Reveal className="min-w-0 lg:col-span-2">
            <div className="card-base flex h-full flex-col p-7">
              <h3 className="text-lg font-bold text-ink">Get in touch</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Reach me directly through any of these channels — I usually respond within a day.
              </p>

              <ul className="mt-6 space-y-3">
                {contactMethods.map((m) => (
                  <li key={m.label}>
                    <a
                      href={m.href}
                      {...(m.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="group flex items-center gap-3 rounded-xl border border-line bg-white p-3 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-soft"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <m.icon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-wide text-muted">
                          {m.label}
                        </span>
                        <span className="block truncate text-sm font-semibold text-ink">{m.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-2 rounded-xl border border-line bg-slate-50 p-3 text-xs text-muted">
                <MapPin size={15} className="shrink-0 text-teal" />
                Open to BI developer roles & freelance dashboard projects.
              </div>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={0.1} className="min-w-0 lg:col-span-3">
            <form onSubmit={onSubmit} noValidate className="card-base flex h-full flex-col p-7">
              <h3 className="text-lg font-bold text-ink">Send a message</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Fill out the form and your message lands straight in my inbox. I usually reply within a day.
              </p>

              <div className="mt-5 grid gap-4">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    placeholder="Your name"
                    className={`${fieldBase} ${errors.name ? 'border-rose-400' : 'border-line'}`}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-xs font-medium text-rose-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    placeholder="you@example.com"
                    className={`${fieldBase} ${errors.email ? 'border-rose-400' : 'border-line'}`}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs font-medium text-rose-500">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    placeholder="Tell me about your project or opportunity…"
                    className={`${fieldBase} resize-y ${errors.message ? 'border-rose-400' : 'border-line'}`}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs font-medium text-rose-500">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>

              {status === 'sent' && (
                <p role="status" className="mt-3 flex items-start gap-2 text-sm font-medium text-teal">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                  Thanks! Your message has been sent — I'll get back to you by email soon.
                </p>
              )}
              {status === 'error' && (
                <p role="alert" className="mt-3 text-sm font-medium text-rose-500">
                  Something went wrong sending your message. Please email me directly at{' '}
                  <a href={`mailto:${profile.email}`} className="font-semibold underline">
                    {profile.email}
                  </a>
                  .
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
