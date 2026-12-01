import { useEffect, useState, useRef, type ChangeEvent, type FormEvent } from 'react'
import { profile } from '../data/cv'
import './Contact.css'

// Contact cards with icons
const ContactEmailIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const ContactPhoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.814 0-9.726h3.554v1.375c.427-.659 1.191-1.597 2.897-1.597 2.117 0 3.705 1.384 3.705 4.362v5.586zM5.337 9.433c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.958-1.71 1.187 0 1.914.759 1.938 1.71 0 .951-.751 1.71-1.981 1.71zm1.946 11.019H3.391V9.726h3.892v10.726zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
  </svg>
)

const GitHubIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
)

const contacts = [
  {
    label: 'Email',
    icon: ContactEmailIcon,
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false
  },
  {
    label: 'Teléfono',
    icon: ContactPhoneIcon,
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, '')}`,
    external: false
  },
  {
    label: 'LinkedIn',
    icon: LinkedInIcon,
    value: 'pablo-esquinas-cordero',
    href: profile.linkedin,
    external: true
  },
  {
    label: 'GitHub',
    icon: GitHubIcon,
    value: 'pesquinascordero-it',
    href: profile.github,
    external: true
  },
]

type FormValues = {
  name: string
  email: string
  subject: string
  message: string
  // Campo trampa: los humanos no lo ven, los bots suelen rellenarlo
  website: string
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
}

function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [status, setStatus] = useState<Status>('idle')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [serverError, setServerError] = useState('')
  const [visibleLines, setVisibleLines] = useState(10)
  const messageLength = values.message.length
  const maxLength = 5000
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const lineNumbersRef = useRef<HTMLDivElement>(null)
  const minRows = 10
  const maxRows = 20

  // Initialize textarea height on mount
  useEffect(() => {
    if (textareaRef.current) {
      const textarea = textareaRef.current
      const lineHeight = parseFloat(window.getComputedStyle(textarea).lineHeight)
      textarea.style.height = `${minRows * lineHeight}px`
    }
  }, [])

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))

    // Auto-grow textarea if it's the message field
    if (name === 'message' && textareaRef.current) {
      const textarea = textareaRef.current
      // Reset height to calculate scrollHeight correctly
      textarea.style.height = 'auto'

      // Calculate how many rows are needed
      const lineHeight = parseFloat(window.getComputedStyle(textarea).lineHeight)
      const scrollHeight = textarea.scrollHeight
      const rows = Math.ceil(scrollHeight / lineHeight)

      // Apply height: minimum of minRows, maximum of maxRows
      const finalRows = Math.min(Math.max(rows, minRows), maxRows)
      const finalHeight = finalRows * lineHeight
      textarea.style.height = `${finalHeight}px`

      // Update visible line numbers: show at least minRows, grow up to maxRows
      setVisibleLines(Math.max(finalRows, minRows))

      // Sync line numbers scroll with textarea scroll
      if (lineNumbersRef.current) {
        lineNumbersRef.current.scrollTop = textarea.scrollTop
      }
    }
  }

  // Sync line numbers scroll when textarea scrolls (if it exceeds maxRows)
  function handleTextareaScroll() {
    if (textareaRef.current && lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    setFieldErrors({})
    setServerError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const data = await res.json().catch(() => ({}))

      if (res.ok) {
        setStatus('sent')
        setValues(initialValues)
        return
      }

      setFieldErrors(data.fields ?? {})
      setServerError(data.error ?? 'No se pudo enviar el mensaje')
      setStatus('error')
    } catch {
      setServerError('No hay conexión con el servidor. Inténtalo más tarde.')
      setStatus('error')
    }
  }

  const isSending = status === 'sending'

  return (
    <section className="contact-page">
      <div className="contact-container">
        <header className="contact-header">
          <h1 className="subtitulo subtitulo--left">Contacto</h1>
          <p className="contact-intro texto">¿Tienes una oferta o un proyecto en el que pueda ayudar? Escríbeme por el formulario o por cualquiera de estos canales.</p>
        </header>

        {/* Contact cards in a 2x2 grid */}
        <div className="contact-cards">
          {contacts.map((contact) => {
            const Icon = contact.icon
            // Add wbr after @ in email for proper line breaking
            let displayValue = contact.value
            if (contact.label === 'Email') {
              displayValue = contact.value.replace('@', '@\u200b') // zero-width space after @
            }
            return (
              <a
                key={contact.label}
                href={contact.href}
                className="contact-card"
                target={contact.external ? '_blank' : undefined}
                rel={contact.external ? 'noopener noreferrer' : undefined}
              >
                <div className="contact-card-icon">
                  <Icon />
                </div>
                <div className="contact-card-content">
                  <span className="contact-card-label">{contact.label.toUpperCase()}</span>
                  <span className="contact-card-value">{displayValue}</span>
                </div>
              </a>
            )
          })}
        </div>

        {/* Form */}
        <div className="contact-form-wrapper">
          <div className="form-window-header">
            <div className="form-window-dots">
              <span className="window-dot window-dot--red"></span>
              <span className="window-dot window-dot--amber"></span>
              <span className="window-dot window-dot--green"></span>
            </div>
            <span className="form-window-title">nuevo-mensaje.md</span>
            <span className="form-window-label">Markdown</span>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {/* Name and Email in same row */}
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">nombre:</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Tu nombre"
                  value={values.name}
                  onChange={handleChange}
                />
                {fieldErrors.name && <p className="form-error">{fieldErrors.name}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="email">email:</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={values.email}
                  onChange={handleChange}
                />
                {fieldErrors.email && <p className="form-error">{fieldErrors.email}</p>}
              </div>
            </div>

            {/* Subject - full width */}
            <div className="form-field">
              <label htmlFor="subject">asunto:</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="¿De qué quieres hablar?"
                value={values.subject}
                onChange={handleChange}
              />
              {fieldErrors.subject && <p className="form-error">{fieldErrors.subject}</p>}
            </div>

            {/* Message - with line numbers */}
            <div className="form-field">
              <label htmlFor="message">mensaje:</label>
              <div className="textarea-wrapper">
                <div className="textarea-line-numbers" ref={lineNumbersRef} aria-hidden="true">
                  {Array.from({ length: visibleLines }, (_, i) => i + 1).map(num => (
                    <div key={num} className="line-number">{num}</div>
                  ))}
                </div>
                <textarea
                  ref={textareaRef}
                  id="message"
                  name="message"
                  rows={minRows}
                  placeholder="Escribe tu mensaje…"
                  value={values.message}
                  onChange={handleChange}
                  onScroll={handleTextareaScroll}
                />
              </div>
              {fieldErrors.message && <p className="form-error">{fieldErrors.message}</p>}
            </div>

            {/* Honeypot: oculto para personas, accesible para bots */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="website">Web</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={handleChange} />
            </div>

            {/* Status messages */}
            <div role="status" aria-live="polite" className="form-messages">
              {status === 'sent' && <p className="form-success">Mensaje enviado. Gracias, te contesto pronto.</p>}
              {status === 'error' && serverError && <p className="form-error">{serverError}</p>}
            </div>

            {/* Status bar */}
            <div className="form-status-bar">
              <div className="char-counter">
                <span>{messageLength} / {maxLength}</span>
              </div>
              <button type="submit" className="btn" disabled={isSending}>
                {isSending ? 'Enviando...' : 'Enviar mensaje →'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
