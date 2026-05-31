import { motion } from 'framer-motion'
import { useGameStore } from '../stores/gameStore'
import { getEnding } from '../engine/endings'

export function Ending() {
  const { endingType, currentRound, eventHistory, resetGame } = useGameStore()
  const setPhase = useGameStore((s) => s.setPhase)

  if (!endingType) return null

  const ending = getEnding(endingType)

  const handleRestart = () => {
    resetGame()
    setPhase('home')
  }

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={styles.content}
      >
        <div style={styles.icon}>{ending.isGood ? '👑' : '💀'}</div>
        <h1 style={styles.title}>{ending.title}</h1>
        <p style={styles.description}>{ending.description}</p>

        <div style={styles.stats}>
          <div style={styles.stat}>
            <span style={styles.statValue}>{currentRound}</span>
            <span style={styles.statLabel}>执政回合</span>
          </div>
          <div style={styles.stat}>
            <span style={styles.statValue}>{eventHistory.length}</span>
            <span style={styles.statLabel}>决策次数</span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={styles.button}
          onClick={handleRestart}
        >
          再来一局
        </motion.button>
      </motion.div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    padding: '20px',
  },
  content: {
    textAlign: 'center',
    maxWidth: '400px',
  },
  icon: {
    fontSize: '64px',
    marginBottom: '20px',
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#fff',
    margin: '0 0 16px',
  },
  description: {
    fontSize: '15px',
    lineHeight: '1.7',
    color: '#ccc',
    margin: '0 0 30px',
  },
  stats: {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px',
    marginBottom: '30px',
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  statValue: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#4fc3f7',
  },
  statLabel: {
    fontSize: '12px',
    color: '#888',
    marginTop: '4px',
  },
  button: {
    background: 'linear-gradient(135deg, #e94560 0%, #c23152 100%)',
    border: 'none',
    borderRadius: '12px',
    padding: '14px 40px',
    color: '#fff',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(233, 69, 96, 0.4)',
  },
}
