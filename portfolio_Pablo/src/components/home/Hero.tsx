import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import './Hero.css'

const SUBTITLES = [
  'Desarrollador Backend Junior',
  'Ingeniero en Sistemas de Información',
]

// Timing constants for subtitle animation (in milliseconds)
const CHAR_DELAY = 110 // Time per character while typing
const WORD_DURATION = 2500 // Pause with complete phrase before deleting
const DELETE_DELAY = 50 // Time per character while deleting
const PAUSE_BEFORE_NEXT = 500 // Pause before starting to type next phrase
const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Hero() {
  const [displayedName, setDisplayedName] = useState('')
  const [displayedSubtitle, setDisplayedSubtitle] = useState('')

  const stateRef = useRef({
    nameIndex: 0,
    subtitleIndex: 0,
    charIndex: 0,
    isDeleting: false,
  })

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Animate name on mount only
  useEffect(() => {
    const name = 'PABLO ESQUINAS'
    let charIdx = 0

    const animateName = () => {
      if (charIdx <= name.length) {
        setDisplayedName(name.slice(0, charIdx))
        charIdx++
        timeoutRef.current = setTimeout(animateName, CHAR_DELAY)
      }
    }

    animateName()

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  // Animate subtitle with chain of setTimeout
  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedSubtitle(SUBTITLES[0])
      return
    }

    const scheduleNext = () => {
      const state = stateRef.current
      const currentSubtitle = SUBTITLES[state.subtitleIndex]

      if (!state.isDeleting) {
        // Typing phase
        if (state.charIndex <= currentSubtitle.length) {
          setDisplayedSubtitle(currentSubtitle.slice(0, state.charIndex))
          state.charIndex++
          timeoutRef.current = setTimeout(scheduleNext, CHAR_DELAY)
        } else {
          // Finished typing, wait then delete
          state.isDeleting = true
          timeoutRef.current = setTimeout(scheduleNext, WORD_DURATION)
        }
      } else {
        // Deleting phase
        if (state.charIndex > 0) {
          state.charIndex--
          setDisplayedSubtitle(currentSubtitle.slice(0, state.charIndex))
          timeoutRef.current = setTimeout(scheduleNext, DELETE_DELAY)
        } else {
          // Finished deleting, move to next subtitle
          state.isDeleting = false
          state.charIndex = 0
          state.subtitleIndex = (state.subtitleIndex + 1) % SUBTITLES.length
          timeoutRef.current = setTimeout(scheduleNext, PAUSE_BEFORE_NEXT)
        }
      }
    }

    scheduleNext()

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const codeBackground = `
@Service @Slf4j
public class CompraService {
  private final AforoEstadio aforo;    private final CarritoCompra carrito;    private final AuditLogger auditLog;
  public RespuestaCompra comprar(Usuario user, Evento evento) throws ButacasAgotadasException {
    boolean vendida = aforo.venderButaca(evento.getId());
    if (!vendida) throw new ButacasAgotadasException("No hay butacas disponibles para este evento");
    return carrito.registrarCompra(user, evento);
  }
}

@Component @Transactional
public class AforoEstadio {
  private static volatile int butacas = 5000;
  private final BibliotecaRepository repo;    private final TransactionManager txManager;
  public synchronized boolean venderButaca(Long eventoId) {
    if (butacas > 0) {
      butacas--;
      repo.decrementarDisponibles(eventoId);
      auditLog.registrar("VENTA", eventoId);
      return true;
    }
    return false;
  }
}

@RestController @RequestMapping("/api/eventos")
public class EventoController {
  @GetMapping("/{id}")
  public ResponseEntity<Evento> getEvento(@PathVariable Long id) {
    return ResponseEntity.ok(eventoService.findById(id));
  }
}

app.get('/eventos/:id/aforo', async (req, res) => {
  const libres = await biblioteca.getAforoDisponible(req.params.id);
  const evento = await db.query('SELECT * FROM eventos WHERE id = ? AND activo = true', [req.params.id]);
  res.json({ disponible: libres, evento: evento, timestamp: Date.now() });
});

app.post('/biblioteca/libros', authenticate, async (req, res) => {
  const { titulo, autor, isbn } = req.body;
  if (!titulo || !autor) return res.status(400).json({ error: 'Faltan campos requeridos' });
  const libro = await Libro.create({ titulo, autor, isbn, createdAt: new Date() });
  auditLog.info(\`Libro creado: \${libro.id}\`);
  res.status(201).json(libro);
});

class GestorPruebas:
    def ejecutar_test(self, caso_prueba):
        try:
            resultado = self.motor.ejecuta(caso_prueba)
            assert resultado.exito, f'Test {caso_prueba.id} falló'
            assert resultado.tiempo < 5000, f'Test tardó {resultado.tiempo}ms'
            return True
        except AssertionError as e:
            self.logger.error(f'Assertion: {str(e)}')
            return False

class AppiumTest(unittest.TestCase):
    def setUp(self):
        caps = { "browserName": "chrome", "os": "windows", "browserstack.local": True }
        self.driver = webdriver.Remote(command_executor=BROWSERSTACK_URL, desired_capabilities=caps)
    def test_compra_flujo(self):
        self.driver.get(APP_URL)
        evento = self.driver.find_element(By.ID, 'evento-1')
        evento.click()
        precio = self.driver.find_element(By.CLASS_NAME, 'precio').text
        assert 'EUR' in precio

import pandas as pd    from sklearn.ensemble import RandomForestClassifier    from xgboost import XGBClassifier
df = pd.read_csv('datos_genomicos.csv')
X = df.drop('alt_presente', axis=1)
y = df['alt_presente']
rf = RandomForestClassifier(n_estimators=100, max_depth=15, random_state=42)
xgb = XGBClassifier(learning_rate=0.1, n_estimators=200, max_depth=7)
rf.fit(X, y)
xgb.fit(X, y)
print(f'Random Forest Score: {rf.score(X, y):.4f}')`

  return (
    <section className="home-hero">
      <div className="hero-background" aria-hidden="true">
        <div className="hero-bg-sphere">
          {codeBackground}
          {codeBackground}
        </div>
      </div>

      <div className="hero-content">
        <h1 className="hero-name titulo-1">{displayedName}</h1>
        <p className="hero-role">
          {displayedSubtitle}
          <span className="hero-cursor" aria-hidden="true">▌</span>
        </p>
        <div className="hero-actions">
          <Link to="/proyectos" className="btn btn-primary">Ver proyectos</Link>
          <Link to="/contacto" className="btn">Contactar</Link>
        </div>
      </div>

      <a
        href="#experiencia"
        className="hero-scroll-button"
        onClick={(e) => {
          e.preventDefault();
          const target = document.getElementById('experiencia');
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        aria-label="Bajar a la siguiente sección"
      >
        <svg className="scroll-animation" width="60" height="60" viewBox="0 0 72 72" fill="none" aria-hidden="true">
          {/* Cápsula */}
          <rect className="capsule-stroke" x="17.7" y="3.5" width="36" height="65" rx="18" ry="18" stroke="rgba(255,255,255,0.75)" strokeWidth="2" strokeLinecap="round" pathLength="1" />

          {/* Rueda */}
          <line className="wheel-stroke" x1="36" y1="14" x2="36" y2="24" stroke="rgba(255,255,255,0.75)" strokeWidth="2" strokeLinecap="round" pathLength="1" />

          {/* Flecha */}
          <polyline className="arrow-stroke" points="29.5,46 36,52.5 42.5,46" stroke="#ff7a59" strokeWidth="2" strokeLinecap="round" pathLength="1" />
        </svg>
      </a>
    </section>
  )
}

export default Hero
