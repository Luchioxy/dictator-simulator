import { motion, AnimatePresence } from 'framer-motion'
import type { NationAttributes, NationAttributeKey } from '../types'

interface Props {
  deltas: Partial<NationAttributes>
  visible: boolean
}

const attributeNames: Record<NationAttributeKey, string> = {
  militaryLoyalty: '军忠',
  bureaucraticEfficiency: '官效',
  secretPolice: '密警',
  successorPrep: '继承',
  publicSupport: '民支',
  intellectuals: '知识',
  religiousForces: '宗教',
  foreignCapital: '外资',
  economy: '经济',
  militaryStrength: '军力',
  internationalPrestige: '国声',
  informationControl: '信控',
}

export function EffectOverlay({ deltas, visible }: Props) {
  const entries = Object.entries(deltas).filter(([, v]) => v !== 0)

  if (entries.length === 0) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          style={styles.container}
        >
          {entries.map(([key, value]) => {
            const name = attributeNames[key as NationAttributeKey]
            const num = value as number
            const isPositive = num > 0
            return (
              <motion.span
                key={key}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                style={{
                  ...styles.tag,
                  color: isPositive ? '#4caf50' : '#f44336',
                  borderColor: isPositive ? 'rgba(76,175,80,0.3)' : 'rgba(244,67,54,0.3)',
                }}
              >
                {name} {isPositive ? '+' : ''}{num}
              </motion.span>
            )
          })}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    justifyContent: 'center',
    padding: '10px 16px',
    maxWidth: '500px',
    margin: '0 auto 10px',
  },
  tag: {
    fontSize: '13px',
    fontWeight: 'bold',
    padding: '4px 10px',
    borderRadius: '12px',
    background: 'rgba(0,0,0,0.4)',
    border: '1px solid',
    display: 'inline-block',
  },
}
