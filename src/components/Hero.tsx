import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react'
import { profile } from '../data/portfolio'
import HeroVisual from './HeroVisual'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-fade [background-size:44px_44px] opacity-[0.5] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_55%,transparent_100%)]" />
        <div className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute right-0 top-40 h-64 w-64 rounded-full bg-teal/10 blur-3xl" />
        {/* Floating data points */}
        {[
          { l: '12%', t: '30%', s: 6, d: 0 },
          { l: '22%', t: '60%', s: 8, d: 1.2 },
          { l: '80%', t: '22%', s: 7, d: 0.6 },
          { l: '88%', t: '68%', s: 5, d: 1.8 },
          { l: '48%', t: '14%', s: 6, d: 0.9 },
        ].map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-accent/40"
            style={{ left: p.l, top: p.t, width: p.s, height: p.s }}
            animate={{ y: [0, -14, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: p.d }}
          />
        ))}
      </div>

      <div className="section-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span variants={item} className="eyebrow">
            <Sparkles size={13} />
            Business Intelligence Developer
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]"
          >
            Hi, I'm <span className="gradient-text">Gaurav Chauhan.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-4 text-xl font-semibold text-ink/80 sm:text-2xl">
            {profile.title}
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.supporting}
          </motion.p>

          <motion.p variants={item} className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            {profile.intro}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group">
              View My Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.resume}
              download="Gaurav_Chauhan_Resume.pdf"
              className="btn-secondary group"
            >
              <Download size={16} className="transition-transform group-hover:translate-y-0.5" />
              Download Resume
            </a>
            <a href="#contact" className="btn-ghost">
              Contact Me
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">Connect</span>
            <span className="h-px w-8 bg-line" />
            <div className="flex items-center gap-2">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-muted shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-muted shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
              >
                <Github size={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-muted shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Visual */}
        <div className="relative lg:pl-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
