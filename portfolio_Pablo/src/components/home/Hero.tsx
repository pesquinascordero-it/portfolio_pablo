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
        <span>Desplázate</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  )
}

export default Hero
