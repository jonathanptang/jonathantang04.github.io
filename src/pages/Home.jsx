import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-6 pt-32 pb-24">

      {/* Hero */}
      <section className="mb-24">
        <span className="label">Scouting & Recruitment Analyst</span>
        <h1 className="mt-4 text-4xl md:text-5xl font-light tracking-tight text-text-primary leading-tight">
          Jonathan Tang
        </h1>
        <p className="mt-6 max-w-xl text-base text-text-secondary leading-relaxed">
          Football analyst specialising in recruitment analysis, player identification,
          and tactical profiling. Combining data pipelines, video analysis, and
          positional KPI frameworks to support recruitment decision-making in
          professional football environments.
        </p>
        <div className="mt-8 flex items-center gap-6">
          <Link
            to="/portfolio"
            className="text-sm tracking-widest uppercase font-mono text-accent-highlight hover:text-accent-primary transition-colors border-b border-accent-primary pb-0.5"
          >
            View Portfolio
          </Link>
          <Link
            to="/about"
            className="text-sm tracking-widest uppercase font-mono text-text-muted hover:text-text-secondary transition-colors"
          >
            About
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="divider mb-16" />

      {/* Quick Stats */}
      <section className="mb-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-bg-border border border-bg-border">
        {[
          { value: '3', label: 'Recruitment Briefs' },
          { value: 'D1', label: 'Collegiate Experience' },
          { value: 'MSc', label: 'Loughborough — 2026' },
          { value: 'UK/US', label: 'Dual Citizenship' },
        ].map(({ value, label }) => (
          <div key={label} className="bg-bg-primary px-6 py-8">
            <p className="text-2xl font-light text-text-primary">{value}</p>
            <p className="mt-1 text-xs font-mono text-text-muted tracking-widest uppercase">{label}</p>
          </div>
        ))}
      </section>

      {/* Featured Projects */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <span className="label">Recent Work</span>
          <Link
            to="/portfolio"
            className="text-xs font-mono text-text-muted hover:text-text-secondary transition-colors tracking-widest uppercase"
          >
            All Projects →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {projects.slice(0, 2).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="mt-4">
          <ProjectCard project={projects[2]} />
        </div>
      </section>

      {/* Tools */}
      <section className="mt-20 pt-16 border-t border-bg-border">
        <span className="label">Tools & Platforms</span>
        <div className="mt-6 flex flex-wrap gap-3">
          {['Python', 'Wyscout', 'Hudl', 'Fotmob', 'Sofascore', 'Tableau', 'Transfermarkt', 'mplsoccer', 'Canva', 'iMovie', 'Excel'].map((tool) => (
            <span key={tool} className="font-mono text-xs px-3 py-1.5 border border-bg-border text-text-secondary hover:border-accent-primary hover:text-text-primary transition-colors">
              {tool}
            </span>
          ))}
        </div>
      </section>

    </main>
  )
}
