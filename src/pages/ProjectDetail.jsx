import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/projects'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24">
        <p className="text-text-secondary">Project not found.</p>
        <Link to="/portfolio" className="mt-4 inline-block label">← Back to Portfolio</Link>
      </main>
    )
  }

  return (
    <main className="max-w-4xl mx-auto px-6 pt-32 pb-24">

      {/* Back */}
      <Link to="/portfolio" className="inline-flex items-center gap-2 text-xs font-mono text-text-muted hover:text-text-secondary transition-colors tracking-widest uppercase mb-12">
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Portfolio
      </Link>

      {/* Header */}
      <div className="mb-10">
        <span className="label">{project.type}</span>
        <h1 className="mt-3 text-3xl font-light text-text-primary leading-tight">
          {project.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
          <span className="text-sm text-text-secondary">{project.club}</span>
          <span className="text-sm text-text-secondary">{project.competition}</span>
          <span className="font-mono text-xs text-text-muted">{project.date}</span>
        </div>
      </div>

      <div className="divider mb-10" />

      {/* Summary */}
      <section className="mb-12">
        <span className="label mb-4 block">Overview</span>
        <p className="text-sm text-text-secondary leading-relaxed">
          {project.summary}
        </p>
      </section>

      {/* Methodology */}
      <section className="mb-12">
        <span className="label mb-4 block">Methodology</span>
        <ul className="space-y-3">
          {project.methodology.map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="font-mono text-xs text-text-muted mt-0.5 shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-sm text-text-secondary leading-relaxed">{step}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Tools */}
      <section className="mb-12">
        <span className="label mb-4 block">Tools Used</span>
        <div className="flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <span key={tool} className="font-mono text-xs px-3 py-1.5 border border-bg-border text-text-secondary">
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* Tags */}
      <section className="mb-12">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs font-mono px-2 py-0.5 bg-bg-secondary border border-bg-border text-text-muted">
              {tag}
            </span>
          ))}
        </div>
      </section>

      <div className="divider mb-10" />

      {/* CTA */}
      <div className="flex items-center gap-6">
        <a
          href={project.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-mono tracking-widest uppercase text-accent-highlight hover:text-accent-primary transition-colors border border-accent-primary px-4 py-2"
        >
          View on LinkedIn
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>

    </main>
  )
}
