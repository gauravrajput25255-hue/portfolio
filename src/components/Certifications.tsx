import { BadgeCheck } from 'lucide-react'
import { certifications } from '../data/portfolio'
import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-20 bg-white/60 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified learning"
          subtitle="Industry certifications that back up my BI, programming and data foundations."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 0.08}>
              <article className="card-base group flex h-full items-start gap-4 p-6 hover:-translate-y-1 hover:shadow-lift">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/10 to-teal/10 text-accent transition-colors group-hover:from-accent group-hover:to-teal group-hover:text-white">
                  <Icon name={cert.icon} size={22} strokeWidth={2.2} />
                </span>
                <div>
                  <h3 className="text-base font-bold text-ink">{cert.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-muted">
                    <BadgeCheck size={15} className="text-teal" />
                    {cert.issuer}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
