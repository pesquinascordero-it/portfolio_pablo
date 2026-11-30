import { profile, skills, experience, education, languages, cvProjects } from '../data/cv'
import pabloImg from '../assets/pablo.jpg'
import './Cv.css'

// Iconos SVG simples
const LocationIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const EmailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.814 0-9.726h3.554v1.375c.427-.659 1.191-1.597 2.897-1.597 2.117 0 3.705 1.384 3.705 4.362v5.586zM5.337 9.433c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.958-1.71 1.187 0 1.914.759 1.938 1.71 0 .951-.751 1.71-1.981 1.71zm1.946 11.019H3.391V9.726h3.892v10.726zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
  </svg>
)

const GitHubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
)

function Cv() {
  return (
    <article className="cv">

      {/* 1. CABECERA */}
      <header className="cv-header">
        <div className="cv-header-container">
          <div className="cv-header-photo">
            <img src={pabloImg} alt="Pablo Esquinas Cordero" className="cv-photo" />
          </div>
          <div className="cv-header-content">
            <h1 className="cv-name">{profile.name}</h1>
            <p className="cv-role">{profile.role}</p>
            <address className="cv-contact-row">
              <span className="cv-contact-item">
                <LocationIcon /> {profile.location}
              </span>
              <a href={`mailto:${profile.email}`} className="cv-contact-item">
                <EmailIcon /> {profile.email}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="cv-contact-item">
                <LinkedInIcon /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="cv-contact-item">
                <GitHubIcon /> GitHub
              </a>
            </address>
            <a href="/CV-Pablo-Esquinas-Cordero.pdf" download className="btn btn-primary cv-download">
              Descargar CV (PDF)
            </a>
          </div>
        </div>
      </header>

      {/* 2. PERFIL */}
      <section className="cv-section">
        <div className="section-label">// perfil</div>
        <h3 className="cv-section-title">Perfil profesional</h3>
        <p className="cv-profile-text">{profile.summary}</p>
      </section>

      {/* 3. FORMACIÓN E IDIOMAS */}
      <section className="cv-section">
        <div className="section-label">// educación</div>
        <h3 className="cv-section-title">Formación e Idiomas</h3>
        {education.map((item) => (
          <div key={item.title} className="cv-edu-item">
            <div className="cv-edu-main">
              <h4 className="cv-item-title">{item.title}</h4>
              <p className="cv-item-org">{item.institution}</p>
            </div>
            <span className="cv-item-period">{item.period}</span>
          </div>
        ))}
        <p className="cv-languages-row">
          {languages.map((lang, i) => (
            <span key={lang.name}>
              <strong>{lang.name}:</strong> <span className="cv-lang-level">{lang.level}</span>
              {i < languages.length - 1 && <span className="cv-sep"> · </span>}
            </span>
          ))}
        </p>
      </section>

      {/* 4. HABILIDADES */}
      <section className="cv-section">
        <div className="section-label">// habilidades</div>
        <h3 className="cv-section-title">Habilidades técnicas</h3>
        <div className="cv-skills-table">
          {skills.map((group) => (
            <div key={group.category} className="cv-skills-row">
              <span className="cv-skills-category">{group.category}</span>
              <ul className="cv-chips">
                {group.items.map((item) => (
                  <li key={item} className="cv-chip">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5. EXPERIENCIA */}
      <section className="cv-section">
        <div className="section-label">// experiencia</div>
        <h3 className="cv-section-title">Experiencia profesional</h3>
        <div className="cv-timeline">
          {experience.map((job) => (
            <div key={job.period} className="cv-timeline-item">
              <div className="cv-timeline-dot" aria-hidden="true" />
              <div className="cv-job-body">
                <div className="cv-job-band">
                  <div>
                    <h4 className="cv-job-title">{job.role}</h4>
                    <p className="cv-job-company">{job.company} · {job.type}</p>
                  </div>
                  <span className="cv-job-period-band">{job.period}</span>
                </div>
                <p className="cv-job-location">{job.location}</p>
                <ul className="cv-bullets">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. PROYECTOS */}
      <section className="cv-section">
        <div className="section-label">// proyectos</div>
        <h3 className="cv-section-title">Proyectos</h3>
        <div className="cv-projects-list">
          {cvProjects.map((project) => (
            <div key={project.title} className="cv-project-item">
              <div className="cv-project-header">
                <h4 className="cv-item-title">{project.title}</h4>
                <span className={`cv-project-badge cv-project-badge--${project.type === 'Personal' ? 'personal' : 'academic'}`}>
                  {project.type}
                </span>
              </div>
              <ul className="cv-chips cv-chips--sm">
                {project.tools.map((tool) => (
                  <li key={tool} className="cv-chip cv-chip--sm">{tool}</li>
                ))}
              </ul>
              <ul className="cv-bullets">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              {(project.repo || project.demo || project.slug) && (
                <div className="cv-project-links">
                  {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer" className="cv-link">GitHub</a>}
                  {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="cv-link">Demo</a>}
                  {project.slug && <a href={`/proyectos/${project.slug}`} className="cv-link">Ver proyecto</a>}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </article>
  )
}

export default Cv
