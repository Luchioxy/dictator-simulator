import { motion } from 'framer-motion'
import { useGameStore } from '../stores/gameStore'

export function Home() {
  const setPhase = useGameStore((s) => s.setPhase)

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={styles.content}
      >
        <div style={styles.crown}>👑</div>
        <h1 style={styles.title}>独裁者模拟器</h1>
        <p style={styles.subtitle}>
          一个小时内，体验从掌权到落幕的完整弧光
        </p>

        <div style={styles.divider} />

        <div style={styles.features}>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>🌍</span>
            <span style={styles.featureText}>28位真实历史领袖</span>
          </div>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>📜</span>
            <span style={styles.featureText}>深度文字叙事</span>
          </div>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>🎭</span>
            <span style={styles.featureText}>黑色幽默讽刺</span>
          </div>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>⚔️</span>
            <span style={styles.featureText}>权力博弈决策</span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          style={styles.button}
          onClick={() => setPhase('character_select')}
        >
          选择领袖，开始执政 →
        </motion.button>

        <div style={styles.hint}>
          <p style={styles.hintText}>
            斯大林、朴正熙、卡扎菲……<br />
            每个决策都将影响国家的命运。<br />
            你能善终吗？
          </p>
        </div>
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
    background: 'linear-gradient(180deg, #0f0f1a 0%, #1a1a2e 40%, #16213e 100%)',
    padding: '24px 16px',
  },
  content: {
    textAlign: 'center',
    maxWidth: '380px',
    width: '100%',
  },
  crown: {
    fontSize: '56px',
    marginBottom: '12px',
    filter: 'drop-shadow(0 4px 12px rgba(255,193,7,0.3))',
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#fff',
    margin: '0 0 8px',
    letterSpacing: '2px',
  },
  subtitle: {
    fontSize: '14px',
    color: '#888',
    margin: '0 0 20px',
    lineHeight: '1.5',
  },
  divider: {
    width: '40px',
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #e94560, transparent)',
    margin: '0 auto 20px',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginBottom: '24px',
  },
  feature: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    padding: '12px 8px',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '12px',
  },
  featureIcon: {
    fontSize: '22px',
  },
  featureText: {
    fontSize: '12px',
    color: '#aaa',
  },
  button: {
    width: '100%',
    background: 'linear-gradient(135deg, #e94560 0%, #c23152 100%)',
    border: 'none',
    borderRadius: '12px',
    padding: '16px 24px',
    color: '#fff',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 4px 20px rgba(233, 69, 96, 0.3)',
    marginBottom: '20px',
  },
  hint: {
    padding: '0 16px',
  },
  hintText: {
    fontSize: '13px',
    color: '#555',
    lineHeight: '1.6',
    margin: 0,
  },
}
