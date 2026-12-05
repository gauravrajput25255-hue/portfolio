import { Award, GraduationCap } from 'lucide-react'
import { education } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation"
          subtitle="A computer science background with a specialization in AI & Machine Learning."
        />

        <div className="mt-12">
          <Reveal>
            <article className="card-base relative overflow-hidden p-7 sm:p-9">
              <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-teal to-accent" />
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal to-accent text-white shadow-lift">
                    <GraduationCap size={26} strokeWidth={2.1} />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-ink">{education.degree}</h3>
                    <p className="mt-0.5 text-sm font-medium text-muted">{education.specialization}</p>
                    <p className="mt-2 text-base font-semibold text-accent">{education.institution}</p>
                  </div>
                </div>
                <div className="flex flex-row gap-6 sm:flex-col sm:items-end sm:text-right">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">Duration</p>
                    <p className="mt-1 text-sm font-bold text-ink">{education.duration}</p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-xl border border-teal/20 bg-teal/5 px-3.5 py-2">
                    <Award size={16} className="text-teal" />
                    <span className="text-sm font-bold text-teal">CGPA {education.cgpa}</span>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
