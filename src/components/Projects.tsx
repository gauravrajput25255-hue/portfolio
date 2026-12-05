import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, X } from 'lucide-react'
import { projects, type Project } from '../data/portfolio'
import DashboardMockup from './DashboardMockup'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-ink/50 p-4 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <motion.div
        className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-card shadow-glow"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] border-b border-line">
          <DashboardMockup variant={project.mockup} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white/90 text-ink shadow-soft backdrop-blur transition-colors hover:bg-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-6 sm:p-7">
          <h3 id="project-modal-title" className="text-xl font-bold text-ink">
            {project.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-accent">{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

          <p className="mt-6 mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Key Features
          </p>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-teal" />
                <span className="text-sm leading-relaxed text-ink/80">{f}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Technologies
          </p>
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-accent/20 bg-accent/5 px-2.5 py-1 text-xs font-medium text-accent"
              >
                {tag}
              </li>
            ))}
          </ul>

          <p className="mt-6 rounded-lg border border-line bg-slate-50 px-3 py-2.5 text-xs leading-relaxed text-muted">
            Note: dashboard preview is an illustrative mockup. This project was built in Power BI and is
            not publicly deployed.
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null)

  return (
    <section id="projects" className="scroll-mt-20 bg-white/60 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Dashboards that drive decisions"
          subtitle="Enterprise BI solutions spanning fleet operations, environmental analytics and executive reporting."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08} className="h-full">
              <ProjectCard project={project} onOpen={setActive} />
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
