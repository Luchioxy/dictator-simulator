import { motion } from 'framer-motion'
import type { AdvisorAdvice } from '../types'

interface AdvisorBubbleProps {
  advice: AdvisorAdvice
  delay?: number
}

export function AdvisorBubble({ advice, delay = 0 }: AdvisorBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay }}
      style={styles.bubble}
    >
      <div style={styles.header}>
        <span style={styles.name}>{advice.advisorName}</span>
        <span style={styles.role}>{advice.advisorRole}</span>
      </div>
      <p style={styles.text}>"{advice.text}"</p>
    </motion.div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  bubble: {
    background: 'rgba(60, 60, 60, 0.8)',
    borderRadius: '12px',
    padding: '12px 14px',
    marginBottom: '8px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px',
  },
  name: {
    fontSize: '13px',
    fontWeight: 'bold',
    color: '#4fc3f7',
  },
  role: {
    fontSize: '11px',
    color: '#888',
  },
  text: {
    fontSize: '13px',
    lineHeight: '1.5',
    color: '#ccc',
    margin: 0,
    fontStyle: 'italic',
  },
}
