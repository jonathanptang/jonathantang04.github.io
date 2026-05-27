import { Link } from 'react-router-dom'

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/portfolio/${project.id}`}
      className="group block card p-6 hover:border-accent-primary transition-colors duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="label">{project.type}</span>
          <h3 className="mt-2 text-lg font-medium text-text-primary group-hover:text-accent-highlight transition-colors">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-text-secondary">
            {project.club} — {project.competition}
          </p>
        </div>
        <span className="font-mono text-xs text-text-muted shrink-0 ml-4">{project.date}</span>
      </div>

      <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
        {project.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono px-2 py-0.5 border border-bg-border text-text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-1 text-xs text-accent-highlight font-mono tracking-widest uppercase">
        View Project
        <svg className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  )
}
