import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { profile } from '../../data/cv'
import './Hero.css'

const SUBTITLES = [
  'Desarrollador Backend Junior',
  'Java · Spring Boot',
  'Node.js · APIs REST',
  'Automatización de pruebas',
]

const CHAR_DELAY = 50 // ms between characters
const WORD_DURATION = 2500 // ms to show each word
const DELETE_DELAY = 30 // ms between deletes

function Hero() {
  const [displayedName, setDisplayedName] = useState('')
  const [displayedSubtitle, setDisplayedSubtitle] = useState('')
  const [subtitleIndex, setSubtitleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  // Animate name letter by letter on mount
  useEffect(() => {
    const name = profile.name.toUpperCase()
    let charIndex = 0
    const interval = setInterval(() => {
      setDisplayedName(name.slice(0, charIndex))
      charIndex++
      if (charIndex > name.length) {
        clearInterval(interval)
      }
    }, CHAR_DELAY)
    return () => clearInterval(interval)
  }, [])

  // Animate subtitle with typewriter effect
  useEffect(() => {
    const currentSubtitle = SUBTITLES[subtitleIndex]
    let charIndex = 0

    if (!isDeleting) {
      // Typing
      const interval = setInterval(() => {
        setDisplayedSubtitle(currentSubtitle.slice(0, charIndex))
        charIndex++
        if (charIndex > currentSubtitle.length) {
          clearInterval(interval)
          // After typing, wait and then start deleting
          setTimeout(() => setIsDeleting(true), WORD_DURATION)
        }
      }, CHAR_DELAY)
      return () => clearInterval(interval)
    } else {
      // Deleting
      charIndex = displayedSubtitle.length
      const interval = setInterval(() => {
        charIndex--
        setDisplayedSubtitle(currentSubtitle.slice(0, charIndex))
        if (charIndex < 0) {
          clearInterval(interval)
          setIsDeleting(false)
          setSubtitleIndex((prev) => (prev + 1) % SUBTITLES.length)
        }
      }, DELETE_DELAY)
      return () => clearInterval(interval)
    }
  }, [subtitleIndex, isDeleting, displayedSubtitle])

  return (
    <section className="home-hero">
      <div className="hero-background" aria-hidden="true">
        <div className="hero-bg-sphere" />
        <div className="hero-bg-shape hero-bg-shape-1" />
        <div className="hero-bg-shape hero-bg-shape-2" />
        <div className="hero-bg-shape hero-bg-shape-3" />
      </div>

      <div className="hero-content">
        <h1 className="hero-name">{displayedName}</h1>
        <p className="hero-role">
          {displayedSubtitle}
          <span className="hero-cursor" aria-hidden="true">▌</span>
        </p>
        <div className="hero-actions">
          <Link to="/proyectos" className="btn btn-primary">Ver proyectos</Link>
          <Link to="/contacto" className="btn">Contactar</Link>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <svg className="scroll-icon" width="20" height="32" viewBox="0 0 20 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="4" y="2" width="12" height="18" rx="6" ry="2" />
          <circle className="scroll-wheel" cx="10" cy="8" r="1.5" fill="currentColor" />
        </svg>
        <span>Desplázate</span>
      </div>
    </section>
  )
}

export default Hero
