import { Briefcase, CalendarDays, CheckCircle2 } from 'lucide-react'
import { experience } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Where I've been building"
          subtitle="Hands-on BI development delivering enterprise dashboards and data solutions."
        />

        <div className="mt-12">
          <Reveal>
            <article className="card-base relative overflow-hidden p-7 sm:p-9">
              {/* accent rail */}
              <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-accent to-teal" />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-teal text-white shadow-lift">
                    <Briefcase size={24} strokeWidth={2.2} />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-ink">{experience.role}</h3>
                    <p className="mt-0.5 text-base font-semibold text-accent">{experience.company}</p>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-muted">
                  <CalendarDays size={14} />
                  {experience.duration}
                </span>
              </div>

              <div className="mt-7 border-t border-line pt-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">
                  Key Responsibilities
                </p>
                <ul className="grid gap-3.5 sm:grid-cols-2">
                  {experience.responsibilities.map((r, i) => (
                    <Reveal as="li" key={i} delay={i * 0.05} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-teal" />
                      <span className="text-sm leading-relaxed text-ink/80">{r}</span>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
