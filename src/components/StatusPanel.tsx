import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNationStore } from '../stores/nationStore'
import { attributeGroups, getAttributeLabel, attributeNames, getAttrColor, isNearDanger } from '../engine/display'

interface Props {
  embedded?: boolean
}

export function StatusPanel({ embedded = false }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const attributes = useNationStore((s) => s.attributes)

  const content = (
    <>
      {attributeGroups.map((group) => (
        <div key={group.name} style={styles.group}>
          <h3 style={styles.groupTitle}>
            {group.icon} {group.name}
          </h3>
          {group.keys.map((key) => {
            const value = attributes[key]
            const label = getAttributeLabel(key, value)
            const color = getAttrColor(key, value)
            const danger = isNearDanger(key, value)
            return (
              <div key={key} style={styles.attr}>
                <span style={styles.attrName}>{attributeNames[key]}</span>
                <span style={styles.attrValue}>
                  {danger && <span style={styles.warn}>⚠️</span>}
                  {label}
                  <span style={{ ...styles.attrNum, color }}>{value}</span>
                </span>
              </div>
            )
          })}
        </div>
      ))}
    </>
  )

  // 嵌入模式：直接显示内容，不带容器和折叠按钮
  if (embedded) {
    return <div>{content}</div>
  }

  // 独立模式：带折叠按钮
  return (
    <div style={styles.container}>
      <button style={styles.toggle} onClick={() => setIsOpen(!isOpen)}>
        <span>📊 国家状态</span>
        <span style={styles.arrow}>{isOpen ? '▲' : '▼'}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={styles.content}
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '500px',
    margin: '8px auto',
  },
  toggle: {
    width: '100%',
    background: 'rgba(40, 40, 50, 0.9)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    padding: '10px 14px',
    color: '#fff',
    fontSize: '13px',
    cursor: 'pointer',
    textAlign: 'left',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  arrow: {
    fontSize: '11px',
    color: '#888',
  },
  content: {
    overflow: 'hidden',
    background: 'rgba(25, 25, 35, 0.95)',
    borderRadius: '0 0 10px 10px',
    marginTop: '-8px',
    padding: '8px 12px 10px',
  },
  group: {
    marginBottom: '10px',
  },
  groupTitle: {
    fontSize: '12px',
    color: '#888',
    margin: '0 0 6px',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
    paddingBottom: '4px',
  },
  attr: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '3px 0',
  },
  attrName: {
    fontSize: '12px',
    color: '#777',
  },
  attrValue: {
    fontSize: '12px',
    color: '#ddd',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  attrNum: {
    fontSize: '12px',
    fontWeight: 'bold',
    marginLeft: '6px',
    minWidth: '24px',
    textAlign: 'right',
  },
  warn: {
    fontSize: '11px',
  },
}
