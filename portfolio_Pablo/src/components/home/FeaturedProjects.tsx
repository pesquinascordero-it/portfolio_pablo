import { Link } from 'react-router'
import { projects } from '../../data/projects'
import './FeaturedProjects.css'

function FeaturedProjects() {
  // Get the 3 most recent projects
  const featuredProjects = projects.slice(0, 3)

  return (
    <section className="featured-projects-section">
      <h2 className="featured-projects-title">Proyectos destacados</h2>
      <div className="featured-projects-grid">
        {featuredProjects.map((project) => (
          <Link
            key={project.slug}
            to={`/proyectos/${project.slug}`}
            className="featured-project-card"
            data-reveal
          >
            <div className="featured-project-header">
              <span className="featured-project-badge">{project.category}</span>
              <span className="featured-project-date">{project.date}</span>
            </div>
            <h3 className="featured-project-title">{project.title}</h3>
            <p className="featured-project-summary">{project.summary}</p>
            <div className="featured-project-tools">
              {project.tools.slice(0, 3).map((tool) => (
                <span key={tool} className="featured-project-tool">
                  {tool}
                </span>
              ))}
              {project.tools.length > 3 && (
                <span className="featured-project-tool-more">
                  +{project.tools.length - 3}
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default FeaturedProjects
