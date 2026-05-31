import { motion, AnimatePresence } from 'framer-motion'
import type { GameEvent } from '../types'

interface Props {
  event: GameEvent
}

function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    daily: '📋 日常',
    crisis: '🚨 危机',
    power: '⚔️ 权力',
    international: '🌍 国际',
    absurd: '🎭 荒诞',
    personal: '💭 私人',
  }
  return labels[type] || type
}

export function MicroEventCard({ event }: Props) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={event.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        style={styles.card}
      >
        <div style={styles.header}>
          <span style={styles.typeBadge}>{getTypeLabel(event.type)}</span>
        </div>
        <h3 style={styles.title}>{event.title}</h3>
        <p style={styles.text}>{event.text}</p>
        {event.effects && (
          <p style={styles.hint}>局势在悄然变化...</p>
        )}
      </motion.div>
    </AnimatePresence>
  )
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: 'rgba(25, 25, 35, 0.92)',
    borderRadius: '16px',
    padding: '20px',
    maxWidth: '500px',
    margin: '0 auto',
    borderLeft: '3px solid rgba(255, 255, 255, 0.15)',
  },
  header: {
    marginBottom: '8px',
  },
  typeBadge: {
    fontSize: '12px',
    color: '#999',
    background: 'rgba(255,255,255,0.08)',
    padding: '3px 10px',
    borderRadius: '12px',
  },
  title: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#eee',
    margin: '0 0 8px',
  },
  text: {
    fontSize: '14px',
    lineHeight: 1.7,
    color: '#bbb',
    margin: 0,
  },
  hint: {
    fontSize: '12px',
    color: '#666',
    margin: '10px 0 0',
    fontStyle: 'italic',
  },
}
