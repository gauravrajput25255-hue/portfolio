import { BarChart3, Github, Linkedin, Mail } from 'lucide-react'
import { navItems, profile } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line bg-white">
      <div className="section-shell py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-teal text-white">
                <BarChart3 size={18} strokeWidth={2.5} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-sm font-extrabold tracking-tight text-ink">Gaurav Chauhan</span>
                <span className="text-[11px] font-medium text-muted">Business Intelligence Developer</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Turning complex operational data into intelligent dashboards and actionable business insights.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Github size={16} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm font-medium text-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted">
            © {year} Gaurav Chauhan. All rights reserved.
          </p>
          <p className="text-xs text-muted">Built with React, TypeScript, Tailwind CSS & Framer Motion.</p>
        </div>
      </div>
    </footer>
  )
}
