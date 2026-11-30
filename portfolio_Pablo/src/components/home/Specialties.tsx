import './Specialties.css'

interface Specialty {
  title: string
  color: string
  icon: string
  description: string
}

const specialtiesConfig: Specialty[] = [
  {
    title: 'Backend y APIs',
    color: '#8b3dff',
    icon: '</>',
    description:
      'Desarrollo APIs REST con Java (Spring Boot) y Node.js, conectadas a bases de datos relacionales como PostgreSQL y MySQL.',
  },
  {
    title: 'Testing y QA',
    color: '#4fd1e0',
    icon: '[✓]',
    description:
      '7 meses en Acciona automatizando pruebas de regresión en Java con Appium y Cucumber, ejecutadas desde Jenkins y BrowserStack.',
  },
  {
    title: 'Cloud y DevOps',
    color: '#f97316',
    icon: '{⚙}',
    description:
      'Monitorización de microservicios en AWS y despliegue de mis proyectos en un servidor Linux con Caddy, systemd y Bash.',
  },
]

const CODE_SNIPPET = `@Service
public class CompraService {
    private final AforoEstadio aforo;
    private final CarritoCompra carrito;

    public CompraService(AforoEstadio aforo,
                        CarritoCompra carrito) {
        this.aforo = aforo;
        this.carrito = carrito;
    }

    public RespuestaCompra comprar() {
        boolean vendida = aforo.venderButaca();
        if (!vendida) return null;
        return new RespuestaCompra(...);
    }
}`

function Specialties() {
  return (
    <section className="specialties-section" id="especialidades">
      <div className="specialties-code-bg" aria-hidden="true">
        <pre>{CODE_SNIPPET}</pre>
      </div>

      <h2 className="specialties-title">Especialidades</h2>
      <div className="specialties-grid">
        {specialtiesConfig.map((specialty) => (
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
            <div className="specialty-description-wrapper">
              <h3 className="specialty-description">{specialty.description}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Specialties
