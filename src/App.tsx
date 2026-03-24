import { useState } from 'react'
import { Game } from './components/Game'
import { IcelandGame } from './components/IcelandGame'
import './App.css'

type GameMode = 'world' | 'iceland' | null

function GameMenu({ onSelect }: { onSelect: (mode: GameMode) => void }) {
  return (
    <main className="app menu">
      <div className="menu-content">
        <div className="menu-header">
          <h1 className="menu-title">🌍 Daily Games</h1>
          <p className="menu-subtitle">Choose your challenge for today</p>
        </div>
        <div className="menu-cards">
          <button className="menu-card" onClick={() => onSelect('world')}>
            <span className="menu-card-icon">🌍</span>
            <div className="menu-card-text">
              <h2>WorldMap</h2>
              <p>Guess the country of the day in 6 tries</p>
            </div>
            <span className="menu-card-arrow">→</span>
          </button>
          <button className="menu-card" onClick={() => onSelect('iceland')}>
            <span className="menu-card-icon">🧊</span>
            <div className="menu-card-text">
              <h2>Iceland</h2>
              <p>Find Icelandic waterfalls on the map</p>
            </div>
            <span className="menu-card-arrow">→</span>
          </button>
        </div>
      </div>
    </main>
  )
}

export default function App() {
  const [mode, setMode] = useState<GameMode>(null)

  if (mode === 'world') {
    return (
      <main className="app">
        <Game onBack={() => setMode(null)} />
      </main>
    )
  }

  if (mode === 'iceland') {
    return (
      <main className="app">
        <IcelandGame onBack={() => setMode(null)} />
      </main>
    )
  }

  return <GameMenu onSelect={setMode} />
}
