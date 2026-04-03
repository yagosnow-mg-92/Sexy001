import { useState, useEffect, useRef } from 'react'
import { preliminaries, penetrationPositions } from './data/positions'
import './App.css'

function App() {
  const [gameState, setGameState] = useState('names') // names, playing, result
  const [manName, setManName] = useState('')
  const [womanName, setWomanName] = useState('')
  const [currentPlayer, setCurrentPlayer] = useState('man')
  const [currentPhase, setCurrentPhase] = useState('preliminaries')
  const [spinning, setSpinning] = useState(false)
  const [selectedPosition, setSelectedPosition] = useState(null)
  const [rotation, setRotation] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [round, setRound] = useState(1)
  const wheelRef = useRef(null)

  const currentPositions = currentPhase === 'preliminaries' ? preliminaries : penetrationPositions

  const startGame = () => {
    if (manName.trim() && womanName.trim()) {
      setGameState('playing')
    }
  }

  const spinWheel = () => {
    if (spinning) return
    setSpinning(true)
    setShowResult(false)
    setSelectedPosition(null)

    const spins = 5 + Math.random() * 5
    const extraDegrees = Math.random() * 360
    const totalRotation = rotation + spins * 360 + extraDegrees
    setRotation(totalRotation)

    setTimeout(() => {
      const normalizedRotation = totalRotation % 360
      const segmentSize = 360 / currentPositions.length
      const selectedIndex = Math.floor((360 - normalizedRotation) / segmentSize) % currentPositions.length
      const position = currentPositions[selectedIndex]
      
      setSelectedPosition(position)
      setSpinning(false)
      setShowResult(true)
    }, 4000)
  }

  const nextTurn = () => {
    if (currentPlayer === 'man') {
      setCurrentPlayer('woman')
    } else {
      setCurrentPlayer('man')
      setRound(round + 1)
    }
    setShowResult(false)
    setSelectedPosition(null)
  }

  const switchPhase = (phase) => {
    setCurrentPhase(phase)
    setShowResult(false)
    setSelectedPosition(null)
    setRotation(0)
  }

  const resetGame = () => {
    setGameState('names')
    setManName('')
    setWomanName('')
    setCurrentPlayer('man')
    setCurrentPhase('preliminaries')
    setSpinning(false)
    setSelectedPosition(null)
    setRotation(0)
    setShowResult(false)
    setRound(1)
  }

  useEffect(() => {
    if (wheelRef.current) {
      wheelRef.current.style.transform = `rotate(${rotation}deg)`
    }
  }, [rotation])

  if (gameState === 'names') {
    return (
      <div className="app names-screen">
        <div className="background-effects">
          <div className="glow glow-1"></div>
          <div className="glow glow-2"></div>
          <div className="glow glow-3"></div>
        </div>
        
        <div className="names-container">
          <h1 className="title">
            <span className="title-icon">🎰</span>
            Roleta do Prazer
            <span className="title-icon">🎰</span>
          </h1>
          <p className="subtitle">O jogo mais safado para casais</p>
          
          <div className="names-form">
            <div className="input-group">
              <label>👨 Nome do Homem</label>
              <input
                type="text"
                value={manName}
                onChange={(e) => setManName(e.target.value)}
                placeholder="Digite o nome dele..."
              />
            </div>
            
            <div className="input-group">
              <label>👩 Nome da Mulher</label>
              <input
                type="text"
                value={womanName}
                onChange={(e) => setWomanName(e.target.value)}
                placeholder="Digite o nome dela..."
              />
            </div>
            
            <button 
              className="btn-start"
              onClick={startGame}
              disabled={!manName.trim() || !womanName.trim()}
            >
              <span>Começar o Jogo</span>
              <div className="btn-glow"></div>
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (gameState === 'playing') {
    const currentName = currentPlayer === 'man' ? manName : womanName
    const playerIcon = currentPlayer === 'man' ? '👨' : '👩'

    return (
      <div className="app playing-screen">
        <div className="background-effects">
          <div className="glow glow-1"></div>
          <div className="glow glow-2"></div>
          <div className="glow glow-3"></div>
        </div>

        <div className="game-header">
          <div className="round-badge">Rodada {round}</div>
          <div className="phase-toggle">
            <button 
              className={`phase-btn ${currentPhase === 'preliminaries' ? 'active' : ''}`}
              onClick={() => switchPhase('preliminaries')}
            >
              🍆 Preliminares
            </button>
            <button 
              className={`phase-btn ${currentPhase === 'penetration' ? 'active' : ''}`}
              onClick={() => switchPhase('penetration')}
            >
              💋 Penetração
            </button>
          </div>
        </div>

        <div className="game-content">
          <div className="player-turn">
            <span className="player-icon">{playerIcon}</span>
            <h2>{currentName}</h2>
            <p>{currentPlayer === 'man' ? 'Sua vez de girar!' : 'Agora é sua vez!'}</p>
          </div>

          <div className="wheel-container">
            <div className="wheel-pointer"></div>
            <div className="wheel" ref={wheelRef}>
              <div className="wheel-inner">
                {currentPositions.map((pos, index) => (
                  <div 
                    key={pos.id} 
                    className="wheel-segment"
                    style={{
                      transform: `rotate(${(360 / currentPositions.length) * index}deg)`,
                      backgroundColor: index % 2 === 0 ? '#ff2d75' : '#8b0045'
                    }}
                  >
                    <span className="segment-icon">{pos.icon}</span>
                  </div>
                ))}
              </div>
              <div className="wheel-center">
                <span className="wheel-center-icon">
                  {currentPhase === 'preliminaries' ? '🔥' : '💦'}
                </span>
              </div>
            </div>
          </div>

          {!showResult && (
            <button 
              className={`spin-btn ${spinning ? 'spinning' : ''}`}
              onClick={spinWheel}
              disabled={spinning}
            >
              <span>{spinning ? 'Girando...' : 'GIRAR!'}</span>
              <div className="btn-shine"></div>
            </button>
          )}

          {showResult && selectedPosition && (
            <div className="result-card">
              <div className="result-header">
                <span className="result-icon">{selectedPosition.icon}</span>
                <h3>{selectedPosition.name}</h3>
              </div>
              <div className="result-content">
                <img 
                  src={selectedPosition.image} 
                  alt={selectedPosition.name}
                  className="result-image"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=400&h=300&fit=crop'
                  }}
                />
                <p className="result-description">{selectedPosition.description}</p>
              </div>
              <button className="next-btn" onClick={nextTurn}>
                Próximo Turno →
              </button>
            </div>
          )}
        </div>

        <button className="reset-btn" onClick={resetGame}>
          🔄 Reiniciar
        </button>
      </div>
    )
  }

  return null
}

export default App
