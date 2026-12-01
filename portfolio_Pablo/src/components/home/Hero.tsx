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

  const codeBackgroundLeft = `
@Service
public class CompraService {
  private final AforoEstadio aforo;
  private final CarritoCompra carrito;
  public RespuestaCompra comprar(Usuario user) {
    boolean vendida = aforo.venderButaca();
    if (!vendida) {
      throw new ButacasAgotadasException();
    }
    return carrito.registrarCompra(user);
  }
}

@Component @Transactional
public class AforoEstadio {
  private static volatile int butacas = 5000;
  public synchronized boolean venderButaca() {
    if (butacas > 0) {
      butacas--;
      auditLog.registrar('VENTA');
      return true;
    }
    return false;
  }
}`

  const codeBackgroundRight = `
app.get('/aforo/:evento', async (req, res) => {
  try {
    const libres = await biblioteca
      .getAforoDisponible(req.params.evento);
    const eventos = await db.query(
      'SELECT * FROM eventos WHERE activo = true'
    );
    res.json({
      disponible: libres,
      totalEventos: eventos.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

class GestorPruebas:
    def ejecutar_test(self, caso_prueba):
        try:
            resultado = self.motor.ejecuta(caso_prueba)
            self.logger.info(f'Test completado')
            return resultado.exito and resultado.tiempo < 5000
        except Exception as e:
            self.logger.error(f'Error: {e}')`

  return (
    <section className="home-hero">
      <div className="hero-background" aria-hidden="true">
        <div className="hero-bg-sphere">
          <div className="hero-bg-col-1">
            {codeBackgroundLeft}
            {codeBackgroundLeft}
          </div>
          <div className="hero-bg-col-2">
            {codeBackgroundRight}
            {codeBackgroundRight}
          </div>
        </div>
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
