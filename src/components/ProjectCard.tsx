import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/portfolio'
import DashboardMockup from './DashboardMockup'

type Props = {
  project: Project
  onOpen: (project: Project) => void
}

export default function ProjectCard({ project, onOpen }: Props) {
  return (
    <article className="card-base group flex h-full flex-col overflow-hidden hover:-translate-y-1.5 hover:shadow-lift">
      {/* Dashboard-style visual preview */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
          <DashboardMockup variant={project.mockup} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-ink">{project.name}</h3>
        <p className="mt-1 text-sm font-medium text-accent">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

        {/* tags */}
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-line bg-slate-50 px-2.5 py-1 text-xs font-medium text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex-1" />

        <button
          type="button"
          onClick={() => onOpen(project)}
          className="group/btn inline-flex w-full items-center justify-between rounded-xl border border-line bg-white px-4 py-3 text-sm font-semibold text-ink transition-all hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
          aria-label={`View details for ${project.name}`}
        >
          View Details
          <ArrowUpRight size={17} className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </button>
      </div>
    </article>
  )
}
