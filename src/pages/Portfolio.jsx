import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

export default function Portfolio() {
  return (
    <main className="max-w-6xl mx-auto px-6 pt-32 pb-24">
      <div className="mb-12">
        <span className="label">Portfolio</span>
        <h1 className="mt-4 text-3xl font-light text-text-primary">
          Recruitment & Analysis Work
        </h1>
        <p className="mt-3 max-w-lg text-sm text-text-secondary leading-relaxed">
          Independent recruitment briefs and analytical projects completed outside of
          formal employment — each built to professional club standards.
        </p>
      </div>

      <div className="divider mb-12" />

      <div className="space-y-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </main>
  )
}
