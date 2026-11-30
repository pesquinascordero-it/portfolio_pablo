import { useState, useEffect, useRef } from 'react'
import './SnakeGame.css'

interface Position {
  x: number
  y: number
}

interface SnakeGameProps {
  onExit: () => void
}

function SnakeGame({ onExit }: SnakeGameProps) {
  const GRID_SIZE = 15
  const CELL_SIZE = 20
  const INITIAL_SPEED = 150

  const [snake, setSnake] = useState<Position[]>([
    { x: 7, y: 7 },
    { x: 6, y: 7 },
    { x: 5, y: 7 },
  ])
  const [food, setFood] = useState<Position>({ x: 10, y: 10 })
  const [direction, setDirection] = useState<Position>({ x: 1, y: 0 })
  const [nextDirection, setNextDirection] = useState<Position>({ x: 1, y: 0 })
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [speed, setSpeed] = useState(INITIAL_SPEED)
  const gameLoopRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const isMobileRef = useRef(window.innerWidth <= 768)

  // Generar nueva comida
  const generateFood = (): Position => {
    let newFood: Position
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      }
    } while (snake.some(seg => seg.x === newFood.x && seg.y === newFood.y))
    return newFood
  }

  // Game loop
  useEffect(() => {
    if (gameOver) return

    gameLoopRef.current = setInterval(() => {
      setSnake(prevSnake => {
        const head = prevSnake[0]
        const newHead = {
          x: (head.x + nextDirection.x + GRID_SIZE) % GRID_SIZE,
          y: (head.y + nextDirection.y + GRID_SIZE) % GRID_SIZE,
        }

        // Verificar colisión con el cuerpo
        if (prevSnake.some(seg => seg.x === newHead.x && seg.y === newHead.y)) {
          setGameOver(true)
          return prevSnake
        }

        let newSnake = [newHead, ...prevSnake]

        // Verificar si comió
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10)
          setFood(generateFood())
          // No remover la cola
        } else {
          // Remover la cola
          newSnake = newSnake.slice(0, -1)
        }

        setDirection(nextDirection)
        return newSnake
      })
    }, speed)

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current)
    }
  }, [gameOver, food, speed, nextDirection])

  // Controles de teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameOver && e.key === 'Enter') {
        // Reiniciar
        setSnake([
          { x: 7, y: 7 },
          { x: 6, y: 7 },
          { x: 5, y: 7 },
        ])
        setFood(generateFood())
        setDirection({ x: 1, y: 0 })
        setNextDirection({ x: 1, y: 0 })
        setScore(0)
        setGameOver(false)
        setSpeed(INITIAL_SPEED)
        return
      }

      if (gameOver && e.key === 'Escape') {
        onExit()
        return
      }

      if (gameOver) return

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (direction.y === 0) {
            setNextDirection({ x: 0, y: -1 })
            e.preventDefault()
          }
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          if (direction.y === 0) {
            setNextDirection({ x: 0, y: 1 })
            e.preventDefault()
          }
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (direction.x === 0) {
            setNextDirection({ x: -1, y: 0 })
            e.preventDefault()
          }
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (direction.x === 0) {
            setNextDirection({ x: 1, y: 0 })
            e.preventDefault()
          }
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [direction, gameOver, onExit])

  const handleDirectionButton = (dir: Position) => {
    if (!gameOver && direction.x + dir.x !== 0 && direction.y + dir.y !== 0) {
      setNextDirection(dir)
    }
  }

  return (
    <div className="snake-game-container">
      <div className="snake-game-header">
        <h2>🐍 Snake Game</h2>
        <p className="snake-score">Puntuación: {score}</p>
      </div>

      <div className="snake-game-wrapper">
        <div
          className="snake-grid"
          style={{
            width: GRID_SIZE * CELL_SIZE,
            height: GRID_SIZE * CELL_SIZE,
          }}
        >
          {/* Grid */}
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
            const x = idx % GRID_SIZE
            const y = Math.floor(idx / GRID_SIZE)
            const isSnake = snake.some(seg => seg.x === x && seg.y === y)
            const isFood = food.x === x && food.y === y

            return (
              <div
                key={idx}
                className={`snake-cell ${isSnake ? 'snake' : ''} ${isFood ? 'food' : ''}`}
                style={{
                  width: CELL_SIZE,
                  height: CELL_SIZE,
                  left: x * CELL_SIZE,
                  top: y * CELL_SIZE,
                }}
              />
            )
          })}
        </div>
      </div>

      {gameOver && (
        <div className="snake-game-over">
          <p>Game over — puntuación: {score}</p>
          <p className="snake-instructions">
            Pulsa <kbd>Enter</kbd> para jugar de nuevo o <kbd>Esc</kbd> para salir
          </p>
        </div>
      )}

      {/* Controles móviles */}
      {isMobileRef.current && !gameOver && (
        <div className="snake-mobile-controls">
          <button
            onClick={() => handleDirectionButton({ x: 0, y: -1 })}
            className="snake-btn snake-btn-up"
            aria-label="Arriba"
          >
            ↑
          </button>
          <div className="snake-btn-row">
            <button
              onClick={() => handleDirectionButton({ x: -1, y: 0 })}
              className="snake-btn snake-btn-left"
              aria-label="Izquierda"
            >
              ←
            </button>
            <button
              onClick={() => handleDirectionButton({ x: 0, y: 1 })}
              className="snake-btn snake-btn-down"
              aria-label="Abajo"
            >
              ↓
            </button>
            <button
              onClick={() => handleDirectionButton({ x: 1, y: 0 })}
              className="snake-btn snake-btn-right"
              aria-label="Derecha"
            >
              →
            </button>
          </div>
        </div>
      )}

      <div className="snake-instructions-text">
        Usa las <strong>flechas</strong> o <strong>WASD</strong> para moverte
      </div>
    </div>
  )
}

export default SnakeGame
