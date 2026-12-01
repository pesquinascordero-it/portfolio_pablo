import './Specialties.css'

interface Specialty {
  titleLine1: string
  titleLine2: string
  color: string
  icon: string
  description: string
}

const specialtiesConfig: Specialty[] = [
  {
    titleLine1: 'Desarrollo',
    titleLine2: 'Backend y APIs',
    color: '#4fd1e0',
    icon: '</>',
    description:
      'APIs REST en Java y Node.js, con validación de datos, gestión de errores y bases de datos relacionales.',
  },
  {
    titleLine1: 'Automatización',
    titleLine2: 'y QA',
    color: '#ff7a59',
    icon: '[✓]',
    description:
      'Automatización de pruebas de regresión en Java con Appium y Cucumber durante las prácticas en Acciona, ejecutadas desde Jenkins.',
  },
  {
    titleLine1: 'Cloud',
    titleLine2: 'y despliegue',
    color: '#f5a524',
    icon: '{⚙}',
    description:
      'Monitorización de microservicios en AWS y proyectos propios desplegados en un servidor Linux.',
  },
]

function Specialties() {
  return (
    <section className="specialties-section" id="experiencia">
      <h2 className="specialties-title subtitulo">Experiencia</h2>
      <div className="specialties-grid">
        {specialtiesConfig.map((specialty) => (
          <div
            key={specialty.titleLine1}
            className="specialty-card"
            style={{ '--line-color': specialty.color } as React.CSSProperties}
            data-reveal
          >
            <div className="specialty-header">
              <span className="specialty-icon">{specialty.icon}</span>
              <div className="specialty-card-title">
                <div className="title-line-1 subtitulo-2">{specialty.titleLine1}</div>
                <div className="title-line-2 subtitulo-2">{specialty.titleLine2}</div>
              </div>
            </div>
            <div className="specialty-description-wrapper">
              <div className="specialty-description-tags detalle">
                <span className="tag-open">&lt;h3&gt;</span>
              </div>
              <p className="specialty-description texto">{specialty.description}</p>
              <div className="specialty-description-tags detalle">
                <span className="tag-close">&lt;/h3&gt;</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Specialties
