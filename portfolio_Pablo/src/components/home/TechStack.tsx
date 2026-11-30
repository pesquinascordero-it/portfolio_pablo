import { skills } from '../../data/cv'
import './TechStack.css'

function TechStack() {
  // Collect all unique technologies from all skill categories
  const allTechs = Array.from(
    new Set(
      skills.flatMap((category) => category.items)
    )
  ).filter((tech) => tech !== 'Docker') // Exclude Docker as requested

  // Duplicate the list for seamless looping
  const techs = [...allTechs, ...allTechs]

  return (
    <section className="tech-stack">
      <div className="tech-stack-track" data-reveal>
        {techs.map((tech, idx) => (
          <span key={idx} className="tech-item">
            {tech}
            {idx < techs.length - 1 && <span className="tech-sep"> // </span>}
          </span>
        ))}
      </div>
    </section>
  )
}

export default TechStack
