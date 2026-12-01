import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router'
import { profile } from '../data/cv'
import SnakeGame from '../components/404/SnakeGame'
import './NotFound.css'

interface TerminalLine {
  type: 'output' | 'input' | 'prompt'
  content: string
  command?: string
}

function NotFound() {
  const navigate = useNavigate()
  const location = useLocation()
  const [lines, setLines] = useState<TerminalLine[]>([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [gameActive, setGameActive] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const [isBlinking, setIsBlinking] = useState(true)
  const [lastTypingTime, setLastTypingTime] = useState(Date.now())
  const [selectionStart, setSelectionStart] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const outputRef = useRef<HTMLDivElement>(null)
  const terminalInputLineRef = useRef<HTMLDivElement>(null)
  const blinkTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Inicializar terminal
  useEffect(() => {
    const requestedPath = location.pathname === '/' ? '/' : location.pathname
    setLines([
      { type: 'output', content: `404: la página '${requestedPath}' no existe.` },
      { type: 'output', content: "Escribe 'help' para ver los comandos." },
    ])
    inputRef.current?.focus()
    setHasFocus(true)
  }, [location.pathname])

  // Manejar parpadeo del cursor
  useEffect(() => {
    if (!hasFocus) {
      setIsBlinking(false)
      return
    }

    const now = Date.now()
    const timeSinceTyping = now - lastTypingTime

    // Si fue escrito hace poco, no parpadea
    if (timeSinceTyping < 500) {
      setIsBlinking(true)
      if (blinkTimeoutRef.current) clearTimeout(blinkTimeoutRef.current)
      blinkTimeoutRef.current = setTimeout(() => {
        // Después de 0.5s, inicia el parpadeo
        setIsBlinking(false)
      }, 500)
    } else {
      // Parpadeo normal
      setIsBlinking(false)
      if (blinkTimeoutRef.current) clearTimeout(blinkTimeoutRef.current)
      blinkTimeoutRef.current = setTimeout(() => {
        setIsBlinking(true)
      }, 500)
    }

    return () => {
      if (blinkTimeoutRef.current) clearTimeout(blinkTimeoutRef.current)
    }
  }, [hasFocus, lastTypingTime, isBlinking])

  // Auto-scroll al agregar líneas
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [lines])

  const addLine = (type: TerminalLine['type'], content: string, command?: string) => {
    setLines(prev => [...prev, { type, content, command }])
  }

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim()
    if (!trimmed) return

    // Agregar entrada del usuario
    addLine('input', trimmed, trimmed)

    // Agregar al historial
    setHistory(prev => [...prev, trimmed])
    setHistoryIndex(-1)

    const parts = trimmed.split(' ')
    const command = parts[0].toLowerCase()
    const args = parts.slice(1)

    // Procesar comandos
    switch (command) {
      case 'help':
        addLine('output', 'Comandos disponibles:')
        addLine('output', '  help          — muestra esta ayuda')
        addLine('output', '  ls            — lista las páginas')
        addLine('output', '  cd <página>   — navega a una página')
        addLine('output', '  whoami        — información del usuario')
        addLine('output', '  clear         — limpia la terminal')
        addLine('output', '  snake         — juego de la serpiente')
        addLine('output', '  sudo <cmd>    — no puedes hacer eso')
        break

      case 'ls':
        addLine('output', 'home  cv  proyectos  contacto')
        break

      case 'cd':
        if (args.length === 0) {
          addLine('output', 'uso: cd <página>')
        } else {
          const dest = args[0].toLowerCase()
          const routes: { [key: string]: string } = {
            '~': '/',
            'home': '/',
            'cv': '/cv',
            'proyectos': '/proyectos',
            'contacto': '/contacto',
          }
          if (routes[dest]) {
            navigate(routes[dest])
          } else {
            addLine('output', `cd: no existe la carpeta '${dest}'`)
          }
        }
        break

      case 'whoami':
        addLine('output', `${profile.name} — ${profile.role}`)
        break

      case 'clear':
        setLines([])
        break

      case 'snake':
        setGameActive(true)
        break

      case 'sudo':
        addLine('output', 'Buen intento 😏')
        break

      default:
        if (command !== '') {
          addLine('output', `comando no encontrado: ${command}. Prueba 'help'.`)
        }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newInput = e.target.value
    setInput(newInput)
    setSelectionStart(e.target.selectionStart || 0)
    setLastTypingTime(Date.now())
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input)
      setInput('')
      setSelectionStart(0)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setLastTypingTime(Date.now())
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1
        setHistoryIndex(newIndex)
        const newInput = history[history.length - 1 - newIndex]
        setInput(newInput)
        // Posicionar cursor al final
        setTimeout(() => {
          if (inputRef.current) {
            inputRef.current.selectionStart = newInput.length
            inputRef.current.selectionEnd = newInput.length
            setSelectionStart(newInput.length)
          }
        }, 0)
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setLastTypingTime(Date.now())
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        const newInput = history[history.length - 1 - newIndex]
        setInput(newInput)
        // Posicionar cursor al final
        setTimeout(() => {
          if (inputRef.current) {
            inputRef.current.selectionStart = newInput.length
            inputRef.current.selectionEnd = newInput.length
            setSelectionStart(newInput.length)
          }
        }, 0)
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setInput('')
        setSelectionStart(0)
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      setLastTypingTime(Date.now())
      // Dejar que el input maneje el movimiento, luego capturar la posición
      setTimeout(() => {
        if (inputRef.current) {
          setSelectionStart(inputRef.current.selectionStart || 0)
        }
      }, 0)
    } else {
      // Cualquier otra tecla
      setLastTypingTime(Date.now())
    }
  }

  const handleInputFocus = () => {
    setHasFocus(true)
    setIsBlinking(true)
  }

  const handleInputBlur = () => {
    setHasFocus(false)
    setIsBlinking(false)
  }

  if (gameActive) {
    return <SnakeGame onExit={() => setGameActive(false)} />
  }

  return (
    <div className="notfound-container">
      <div className="notfound-header">
        <p className="notfound-title titulo-1">404</p>
        <p className="notfound-subtitle texto">Esta ruta no existe… todavía.</p>
      </div>

      <div className="terminal-window">
        <div className="terminal-bar">
          <div className="terminal-dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
          <span className="terminal-title">404.sh</span>
          <div className="terminal-spacer"></div>
        </div>

        <div className="terminal-content" ref={outputRef} role="region" aria-live="polite" aria-label="Salida de la terminal">
          {lines.map((line, idx) => (
            <div key={idx} className={`terminal-line terminal-${line.type}`}>
              {line.type === 'prompt' && <span className="prompt">pablo@portfolio:~$</span>}
              <span className="line-content">{line.content}</span>
            </div>
          ))}

          <div
            className="terminal-input-line"
            ref={terminalInputLineRef}
            onClick={() => inputRef.current?.focus()}
            role="textbox"
            tabIndex={-1}
          >
            <label htmlFor="terminal-input" className="sr-only">
              Escribe un comando
            </label>
            <input
              id="terminal-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              className="terminal-input"
              autoFocus
              spellCheck="false"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
            />
            <span className="prompt">pablo@portfolio:~$ </span>
            <span className="terminal-text">{input.substring(0, selectionStart)}</span>
            {hasFocus && (
              <span
                className={`terminal-cursor ${isBlinking ? 'blinking' : ''}`}
              >
                {input[selectionStart] || ' '}
              </span>
            )}
            <span className="terminal-text">{input.substring(selectionStart + (input[selectionStart] ? 1 : 0))}</span>
          </div>
        </div>
      </div>

      <div className="notfound-footer">
        <a href="/" className="btn" onClick={(e) => { e.preventDefault(); navigate('/') }}>
          Ir a la página principal
        </a>
      </div>
    </div>
  )
}

export default NotFound
