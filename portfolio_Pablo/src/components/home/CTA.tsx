import { Link } from 'react-router'
import { profile } from '../../data/cv'
import './CTA.css'

function CTA() {
  const LinkedInIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.814 0-9.726h3.554v1.375c.427-.659 1.191-1.597 2.897-1.597 2.117 0 3.705 1.384 3.705 4.362v5.586zM5.337 9.433c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.958-1.71 1.187 0 1.914.759 1.938 1.71 0 .951-.751 1.71-1.981 1.71zm1.946 11.019H3.391V9.726h3.892v10.726zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  )

  const GitHubIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )

  const DownloadIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )

  const EnvelopeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )

  const buttons = [
    { label: 'LinkedIn', href: profile.linkedin, icon: LinkedInIcon, external: true },
    { label: 'GitHub', href: profile.github, icon: GitHubIcon, external: true },
    { label: 'Descargar CV', href: '/CV-Pablo-Esquinas-Cordero.pdf', icon: DownloadIcon, download: true },
    { label: 'Contacto', href: '/contacto', icon: EnvelopeIcon, external: false },
  ]

  return (
    <section className="cta-section" data-reveal>
      <div className="cta-container">
        <div className="cta-content">
          <div className="section-label">// disponible</div>
          <h2 className="cta-title">Disponible para nuevas oportunidades</h2>
          <p className="cta-text">¿Tienes una oferta o un proyecto en el que pueda ayudar? Hablemos.</p>
        </div>
        <div className="cta-buttons">
          {buttons.map((btn) => {
            const Icon = btn.icon
            if (btn.external) {
              return (
                <a
                  key={btn.label}
                  href={btn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-button"
                  aria-label={btn.label}
                >
                  <Icon />
                  <span>{btn.label}</span>
                </a>
              )
            } else if (btn.download) {
              return (
                <a
                  key={btn.label}
                  href={btn.href}
                  download
                  className="cta-button"
                  aria-label={btn.label}
                >
                  <Icon />
                  <span>{btn.label}</span>
                </a>
              )
            } else {
              return (
                <Link
                  key={btn.label}
                  to={btn.href}
                  className="cta-button"
                  aria-label={btn.label}
                >
                  <Icon />
                  <span>{btn.label}</span>
                </Link>
              )
            }
          })}
        </div>
      </div>
    </section>
  )
}

export default CTA
