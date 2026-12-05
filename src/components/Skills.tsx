import { skillGroups } from '../data/portfolio'
import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-white/60 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Technical Skills"
          title="A full BI & data toolkit"
          subtitle="The tools and technologies I use to model data, build dashboards and ship reliable business intelligence."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const isTeal = group.accent === 'teal'
            return (
              <Reveal key={group.label} delay={i * 0.07}>
                <article className="card-base group h-full p-6 hover:-translate-y-1 hover:shadow-lift">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        isTeal ? 'bg-teal/10 text-teal' : 'bg-accent/10 text-accent'
                      }`}
                    >
                      <Icon name={group.icon} size={20} strokeWidth={2.2} />
                    </span>
                    <h3 className="text-base font-bold text-ink">{group.label}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                          isTeal
                            ? 'border-teal/20 bg-teal/5 text-teal hover:bg-teal/10'
                            : 'border-accent/20 bg-accent/5 text-accent hover:bg-accent/10'
                        }`}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
