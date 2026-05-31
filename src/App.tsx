import { useGameStore } from './stores/gameStore'
import { Home } from './pages/Home'
import { CharacterSelect } from './pages/CharacterSelect'
import { Game } from './pages/Game'
import { Ending } from './pages/Ending'

function App() {
  const phase = useGameStore((s) => s.phase)

  switch (phase) {
    case 'home':
      return <Home />
    case 'character_select':
      return <CharacterSelect />
    case 'playing':
      return <Game />
    case 'ending':
      return <Ending />
    default:
      return <Home />
  }
}

export default App
