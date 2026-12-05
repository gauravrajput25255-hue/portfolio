import { CheckCircle2 } from 'lucide-react'
import { focusAreas, profile } from '../data/portfolio'
import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const highlights = [
  'Enterprise Power BI dashboards',
  'Advanced DAX & data modeling',
  'SQL Server & automated pipelines',
  'Maritime & emissions analytics',
]

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About Me"
          title="Transforming data into decisions"
          subtitle={profile.summary}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          {/* Narrative + highlights */}
          <Reveal className="min-w-0 lg:col-span-2">
            <div className="card-base h-full p-7">
              <p className="text-base leading-relaxed text-ink/80">
                {profile.intro} I focus on building BI solutions that are not just visually clean, but fast,
                well-modeled and genuinely useful to the people making decisions.
              </p>
              <ul className="mt-6 grid gap-3">
                {highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-sm font-medium text-ink">
                    <CheckCircle2 size={18} className="shrink-0 text-teal" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Focus-area cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
            {focusAreas.map((area, i) => (
              <Reveal key={area.title} delay={i * 0.08}>
                <article className="card-base group h-full p-6 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lift">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent/10 to-teal/10 text-accent transition-colors group-hover:from-accent group-hover:to-teal group-hover:text-white">
                    <Icon name={area.icon} size={22} strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{area.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
