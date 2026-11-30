import { Link } from 'react-router'
import { profile } from '../../data/cv'
import './Hero.css'

function Hero() {
  return (
    <section className="home-hero">
      <div className="hero-content">
        <h1 className="hero-name">{profile.name.toUpperCase()}</h1>
        <p className="hero-role">
          {profile.role}
          <span className="hero-cursor" aria-hidden="true">▌</span>
        </p>
        <div className="hero-actions">
          <Link to="/proyectos" className="btn btn-primary">Ver proyectos</Link>
          <Link to="/contacto" className="btn">Contactar</Link>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        {/* Icono de ratón */}
        <svg className="scroll-icon" width="20" height="32" viewBox="0 0 20 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          {/* Contorno del ratón */}
          <rect x="4" y="2" width="12" height="18" rx="6" ry="2" />
          {/* Rueda animada */}
          <circle className="scroll-wheel" cx="10" cy="8" r="1.5" fill="currentColor" />
        </svg>
        <span>Desplázate</span>
      </div>
    </section>
  )
}

export default Hero
