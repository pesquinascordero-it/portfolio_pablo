import { Link } from 'react-router'
import { profile } from '../../data/cv'
import './CTA.css'

function CTA() {
  return (
    <section className="cta-section" data-reveal>
      <div className="cta-grid">
        <div className="cta-content">
          <h2 className="cta-title">Disponible para nuevas oportunidades</h2>
          <p className="cta-text">¿Tienes una oferta o un proyecto en el que pueda ayudar? Escríbeme.</p>
          <a href={`mailto:${profile.email}`} className="cta-email">
            {profile.email}
          </a>
        </div>
        <nav className="cta-links">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="cta-link">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="cta-link">
            GitHub
          </a>
          <a href="/CV-Pablo-Esquinas-Cordero.pdf" download className="cta-link">
            Descargar CV
          </a>
          <Link to="/contacto" className="cta-link">
            Ir a contacto
          </Link>
        </nav>
      </div>
    </section>
  )
}

export default CTA
