import { achievements } from '../data/portfolio'
import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-20 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones along the way"
          subtitle="A snapshot of problem-solving, recognition and giving back to the community."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <article className="card-base group relative h-full overflow-hidden p-6 hover:-translate-y-1 hover:shadow-lift">
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-gradient-to-br from-accent/10 to-teal/10 transition-transform duration-500 group-hover:scale-150" />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-teal text-white shadow-lift">
                  <Icon name={a.icon} size={22} strokeWidth={2.2} />
                </span>
                <h3 className="relative mt-4 text-base font-bold text-ink">{a.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
