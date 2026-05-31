import { motion, AnimatePresence } from 'framer-motion'
import type { GameEvent } from '../types'

interface EventCardProps {
  event: GameEvent
  onChoose: (optionIndex: number) => void
}

export function EventCard({ event, onChoose }: EventCardProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={event.id}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.25 }}
        style={styles.card}
      >
        <div style={styles.header}>
          <span style={styles.typeBadge}>{getTypeLabel(event.type)}</span>
        </div>

        <h2 style={styles.title}>{event.title}</h2>

        <p style={styles.text}>{event.text}</p>

        <div style={styles.options}>
          {event.options.map((option, index) => (
            <motion.button
              key={index}
              whileTap={{ scale: 0.97, backgroundColor: 'rgba(233,69,96,0.15)' }}
              style={styles.option}
              onClick={() => onChoose(index)}
            >
              <span style={styles.optionIndex}>{String.fromCharCode(65 + index)}</span>
              <span style={styles.optionText}>{option.text}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    daily: '📋 日常政务',
    crisis: '🚨 社会危机',
    power: '⚔️ 权力斗争',
    international: '🌍 国际事件',
    absurd: '🎭 荒诞时刻',
    personal: '💭 个人时刻',
  }
  return labels[type] || type
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: 'rgba(25, 25, 35, 0.98)',
    borderRadius: '16px',
    padding: '18px',
    maxWidth: '500px',
    margin: '0 auto',
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
  },
  header: {
    marginBottom: '10px',
  },
  typeBadge: {
    fontSize: '12px',
    color: '#888',
    display: 'block',
  },
  title: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#fff',
    margin: '0 0 12px',
    lineHeight: '1.3',
  },
  text: {
    fontSize: '14px',
    lineHeight: '1.7',
    color: '#ccc',
    margin: '0 0 18px',
  },
  options: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  option: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    padding: '14px',
    color: '#fff',
    fontSize: '14px',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'all 0.15s',
    width: '100%',
  },
  optionIndex: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '24px',
    height: '24px',
    borderRadius: '6px',
    background: 'rgba(233,69,96,0.2)',
    color: '#e94560',
    fontSize: '12px',
    fontWeight: 'bold',
    flexShrink: 0,
  },
  optionText: {
    flex: 1,
  },
}
