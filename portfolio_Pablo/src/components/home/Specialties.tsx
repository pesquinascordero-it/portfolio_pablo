import { skills } from '../../data/cv'
import './Specialties.css'

interface Specialty {
  title: string
  color: string
  icon: string
  skillsIndex: number
}

const specialtiesConfig: Specialty[] = [
  {
    title: 'Backend y APIs',
    color: '#8b3dff',
    icon: '</>',
    skillsIndex: 1,
  },
  {
    title: 'Testing y QA',
    color: '#4fd1e0',
    icon: '[✓]',
    skillsIndex: 4,
  },
  {
    title: 'Cloud y DevOps',
    color: '#f97316',
    icon: '{⚙}',
    skillsIndex: 3,
  },
]

function Specialties() {
  return (
    <section className="specialties-section" id="especialidades">
      <h2 className="specialties-title">Especialidades</h2>
      <div className="specialties-grid">
        {specialtiesConfig.map((specialty) => {
          const skillCategory = skills[specialty.skillsIndex]
          const skillsList = skillCategory ? skillCategory.items : []

          return (
            <div
              key={specialty.title}
              className="specialty-card"
              style={{ '--line-color': specialty.color } as React.CSSProperties}
              data-reveal
            >
              <div className="specialty-header">
                <span className="specialty-icon">{specialty.icon}</span>
                <h3 className="specialty-card-title">{specialty.title}</h3>
              </div>
              <h3 className="specialty-skills-label">
                {skillsList.join(', ')}
              </h3>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Specialties
