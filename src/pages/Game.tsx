import { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../stores/gameStore'
import { useNationStore } from '../stores/nationStore'
import { EventCard } from '../components/EventCard'
import { MicroEventCard } from '../components/MicroEventCard'
import { AdvisorBubble } from '../components/AdvisorBubble'
import { EffectOverlay } from '../components/EffectOverlay'
import { StatusPanel } from '../components/StatusPanel'
import { SkillPanel } from '../components/SkillPanel'
import {
  getNextMainEvent,
  applyOptionEffects,
  applyMicroEffects,
  recordEvent,
  isMainEventRound,
  getMicroEvents,
  TOTAL_ROUNDS,
} from '../engine/events'
import { checkEnding } from '../engine/endings'
import type { GameEvent, NationAttributes, EndingType } from '../types'

// 加载指定回合的事件，返回 { event, isMicro } 或 { ending }
function loadRound(round: number): { event: GameEvent; isMicro: boolean } | { ending: EndingType } {
  const ending = checkEnding()
  if (ending) return { ending }

  if (isMainEventRound(round)) {
    const event = getNextMainEvent()
    if (!event) return { ending: 'overthrown' as EndingType }
    return { event, isMicro: false }
  } else {
    const micros = getMicroEvents()
    if (micros.length > 0) {
      return { event: micros[0], isMicro: true }
    }
    // 兜底：微事件池空了就给主事件
    const event = getNextMainEvent()
    if (!event) return { ending: 'overthrown' as EndingType }
    return { event, isMicro: false }
  }
}

export function Game() {
  const { currentRound, selectedCharacter, nextRound, triggerEnding, tickCooldowns, resetGame } = useGameStore()

  // 初始加载第一个事件
  const initial = loadRound(currentRound)
  const hasEnding = 'ending' in initial

  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(hasEnding ? null : initial.event)
  const [showingMicro, setShowingMicro] = useState(hasEnding ? false : initial.isMicro)
  const [showResult, setShowResult] = useState(false)
  const [resultNarrative, setResultNarrative] = useState('')
  const [effectDeltas, setEffectDeltas] = useState<Partial<NationAttributes>>({})
  const [showDeltas, setShowDeltas] = useState(false)
  const [microStep, setMicroStep] = useState<'show' | 'done'>('show')
  const [showRules, setShowRules] = useState(false)
  const [bottomTab, setBottomTab] = useState<'status' | 'skills'>('status')
  const [showIntro, setShowIntro] = useState(true)

  // 如果初始就触发了结局（用 useEffect 避免渲染期间的副作用）
  useEffect(() => {
    if (hasEnding && !useGameStore.getState().isGameOver) {
      triggerEnding(initial.ending as EndingType)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // 推进到下一回合并加载事件
  const advanceRound = useCallback(() => {
    // 检查是否已到最后一回合
    const currentRound = useGameStore.getState().currentRound
    if (currentRound >= TOTAL_ROUNDS) {
      // 最后一回合结束后强制检测结局
      const ending = checkEnding()
      if (ending) {
        triggerEnding(ending)
      } else {
        // 没达到任何结局条件 → 默认"功成身退"或"被推翻"
        const attrs = useNationStore.getState().attributes
        const goodCount = Object.values(attrs).filter((v) => v >= 55).length
        triggerEnding(goodCount >= 5 ? 'good_retirement' : 'overthrown')
      }
      return
    }

    nextRound()
    const newRound = useGameStore.getState().currentRound
    const result = loadRound(newRound)

    if ('ending' in result) {
      triggerEnding(result.ending)
      return
    }

    setCurrentEvent(result.event)
    setShowingMicro(result.isMicro)
    setMicroStep('show')
    setShowResult(false)
    setResultNarrative('')
    setShowDeltas(false)
    setEffectDeltas({})
  }, [nextRound, triggerEnding])

  // 主事件：选择选项
  const handleChoose = useCallback((optionIndex: number) => {
    if (!currentEvent || showResult) return

    const option = currentEvent.options[optionIndex]
    const deltas = applyOptionEffects(option)
    recordEvent(currentEvent, optionIndex)
    tickCooldowns()

    setResultNarrative(option.narrative)
    setShowResult(true)
    setEffectDeltas(deltas)
    setShowDeltas(true)
  }, [currentEvent, showResult, tickCooldowns])

  // 主事件结果：点击继续
  const handleContinue = useCallback(() => {
    advanceRound()
  }, [advanceRound])

  // 微事件：点击推进
  const handleMicroAdvance = useCallback(() => {
    if (!currentEvent || !showingMicro) return

    if (microStep === 'show') {
      const deltas = applyMicroEffects(currentEvent)
      recordEvent(currentEvent)
      setEffectDeltas(deltas)
      setShowDeltas(true)
      setMicroStep('done')
    } else {
      advanceRound()
    }
  }, [currentEvent, showingMicro, microStep, advanceRound])

  if (!selectedCharacter) {
    return <div style={styles.loading}>加载中...</div>
  }

  // 游戏介绍页面
  if (showIntro) {
    return (
      <div style={styles.introContainer}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={styles.introCard}
        >
          <h1 style={styles.introTitle}>{selectedCharacter.name}</h1>
          <p style={styles.introMeta}>{selectedCharacter.country} · {selectedCharacter.era}</p>
          <p style={styles.introQuote}>&ldquo;{selectedCharacter.quote}&rdquo;</p>

          <div style={styles.introSection}>
            <h3 style={styles.introSectionTitle}>🎮 游戏规则</h3>
            <p style={styles.introText}>你将执政 <strong>10 个回合</strong>，面对各种事件做出决策。</p>
            <p style={styles.introText}>每回合交替出现<strong>主事件</strong>（需要选择）和<strong>微事件</strong>（自动发生）。</p>
            <p style={styles.introText}>你的每个选择都会影响 12 个国家属性。</p>
          </div>

          <div style={styles.introSection}>
            <h3 style={styles.introSectionTitle}>🎯 胜利条件</h3>
            <p style={styles.introText}>第 8 回合起，12 个属性中有 <strong>7 个以上 ≥ 55</strong> → 功成身退</p>
          </div>

          <div style={styles.introSection}>
            <h3 style={styles.introSectionTitle}>💀 失败条件</h3>
            <p style={styles.introText}>军忠/民支/经济 任一 ≤ 10 → 政变推翻</p>
            <p style={styles.introText}>密警 ≤ 15 且 军忠 ≤ 30 → 被暗杀</p>
            <p style={styles.introText}>4 个以上属性 ≤ 20 → 疯狂</p>
            <p style={styles.introText}>国声 ≤ 15 且 经济 ≤ 25 → 流亡海外</p>
          </div>

          <div style={styles.introSection}>
            <h3 style={styles.introSectionTitle}>💡 提示</h3>
            <p style={styles.introText}>第 5 回合后开始检测结局，属性接近危险值时会显示 ⚠️</p>
            <p style={styles.introText}>底部可切换查看「国家状态」和「技能」</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={styles.introStartBtn}
            onClick={() => setShowIntro(false)}
          >
            开始执政
          </motion.button>
        </motion.div>
      </div>
    )
  }

  if (!currentEvent) {
    return <div style={styles.loading}>加载中...</div>
  }

  const progress = Math.min(currentRound / TOTAL_ROUNDS, 1)
  const progressPercent = Math.round(progress * 100)

  return (
    <div style={styles.container}>
      {/* 顶部信息栏 + 进度条 */}
      <div style={styles.topBar}>
        <div style={styles.topInfo}>
          <button style={styles.homeBtn} onClick={() => { resetGame(); useGameStore.getState().setPhase('home') }}>
            ← 主页
          </button>
          <span style={styles.round}>第{currentRound}回合</span>
          <span style={styles.reign}>执政第{currentRound}年</span>
          <span style={styles.character}>{selectedCharacter.name}</span>
          <button style={styles.rulesBtn} onClick={() => setShowRules(!showRules)}>
            ❓
          </button>
        </div>
        <div style={styles.progressBar}>
          <motion.div
            style={styles.progressFill}
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <span style={styles.progressText}>{currentRound}/{TOTAL_ROUNDS}</span>
      </div>

      {/* 游戏规则浮层 */}
      {showRules && (
        <div style={styles.rulesOverlay} onClick={() => setShowRules(false)}>
          <div style={styles.rulesCard} onClick={(e) => e.stopPropagation()}>
            <h3 style={styles.rulesTitle}>📖 游戏规则</h3>

            <div style={styles.rulesSection}>
              <h4 style={styles.rulesSectionTitle}>🎯 胜利条件</h4>
              <p style={styles.rulesText}>第8回合起，12个属性中有<strong>7个以上 ≥ 55</strong> → 功成身退</p>
            </div>

            <div style={styles.rulesSection}>
              <h4 style={styles.rulesSectionTitle}>💀 失败条件（第5回合后检测）</h4>
              <p style={styles.rulesText}>⚠️ 军方忠诚 ≤ 10 → <strong>政变推翻</strong></p>
              <p style={styles.rulesText}>⚠️ 民众支持 ≤ 10 → <strong>政变推翻</strong></p>
              <p style={styles.rulesText}>⚠️ 经济状况 ≤ 10 → <strong>政变推翻</strong></p>
              <p style={styles.rulesText}>⚠️ 秘密警察 ≤ 15 且 军忠 ≤ 30 → <strong>被暗杀</strong></p>
              <p style={styles.rulesText}>⚠️ 4个以上属性 ≤ 20 → <strong>疯狂</strong></p>
              <p style={styles.rulesText}>⚠️ 国声 ≤ 15 且 经济 ≤ 25 → <strong>流亡海外</strong></p>
            </div>

            <div style={styles.rulesSection}>
              <h4 style={styles.rulesSectionTitle}>📋 属性说明</h4>
              <p style={styles.rulesText}>属性范围 0-100，用模糊描述显示（如"基本忠诚"）</p>
              <p style={styles.rulesText}>国家状态面板中可查看具体数值</p>
              <p style={styles.rulesText}>接近危险阈值时会显示 ⚠️ 警告</p>
            </div>

            <button style={styles.rulesClose} onClick={() => setShowRules(false)}>知道了</button>
          </div>
        </div>
      )}

      {/* 属性变化显示 */}
      <EffectOverlay deltas={effectDeltas} visible={showDeltas} />

      {/* 事件区域 */}
      <div style={styles.eventArea}>
        {showResult ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={styles.result}
            onClick={handleContinue}
          >
            <p style={styles.resultText}>{resultNarrative}</p>
            <p style={styles.continue}>点击继续执政 →</p>
          </motion.div>
        ) : showingMicro ? (
          <div onClick={handleMicroAdvance} style={styles.microClickArea}>
            <MicroEventCard event={currentEvent} />
            <p style={styles.microHint}>
              {microStep === 'show' ? '点击继续 →' : '点击推进 →'}
            </p>
          </div>
        ) : (
          <>
            <EventCard event={currentEvent} onChoose={handleChoose} />
            {currentEvent.advisorAdvice.length > 0 && (
              <div style={styles.advisors}>
                {currentEvent.advisorAdvice.map((advice, i) => (
                  <AdvisorBubble key={i} advice={advice} delay={i * 0.2} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* 底部面板 - 标签页切换 */}
      <div style={styles.bottomPanels}>
        <div style={styles.tabBar}>
          <button
            style={bottomTab === 'status' ? styles.tabActive : styles.tab}
            onClick={() => setBottomTab('status')}
          >
            📊 国家状态
          </button>
          <button
            style={bottomTab === 'skills' ? styles.tabActive : styles.tab}
            onClick={() => setBottomTab('skills')}
          >
            🎯 技能
          </button>
        </div>
        <div style={styles.tabContent}>
          {bottomTab === 'status' ? <StatusPanel embedded /> : <SkillPanel embedded />}
        </div>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
  },
  loading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    color: '#fff',
    fontSize: '18px',
  },
  topBar: {
    padding: '10px 16px',
    background: 'rgba(0,0,0,0.3)',
    borderRadius: '12px',
    marginBottom: '12px',
    flexShrink: 0,
  },
  topInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  round: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#4fc3f7',
  },
  reign: {
    fontSize: '13px',
    color: '#aaa',
  },
  character: {
    fontSize: '14px',
    color: '#fff',
  },
  progressBar: {
    height: '4px',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '2px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #4fc3f7, #e94560)',
    borderRadius: '2px',
  },
  progressText: {
    display: 'block',
    textAlign: 'right',
    fontSize: '11px',
    color: '#666',
    marginTop: '4px',
  },
  eventArea: {
    flex: 1,
    marginBottom: '12px',
    overflowY: 'auto',
  },
  microClickArea: {
    cursor: 'pointer',
  },
  microHint: {
    textAlign: 'center',
    fontSize: '12px',
    color: '#666',
    marginTop: '10px',
    fontStyle: 'italic',
  },
  advisors: {
    maxWidth: '500px',
    margin: '12px auto 0',
  },
  result: {
    background: 'rgba(30, 30, 30, 0.95)',
    borderRadius: '16px',
    padding: '24px',
    maxWidth: '500px',
    margin: '0 auto',
    textAlign: 'center',
    cursor: 'pointer',
  },
  resultText: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#ddd',
    margin: '0 0 16px',
  },
  continue: {
    fontSize: '13px',
    color: '#666',
    margin: 0,
  },
  bottomPanels: {
    flexShrink: 0,
  },
  tabBar: {
    display: 'flex',
    gap: '0',
    marginBottom: '0',
  },
  tab: {
    flex: 1,
    background: 'rgba(30, 30, 40, 0.8)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderBottom: 'none',
    borderRadius: '10px 10px 0 0',
    padding: '10px',
    color: '#888',
    fontSize: '13px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  tabActive: {
    flex: 1,
    background: 'rgba(40, 40, 50, 0.95)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderBottom: 'none',
    borderRadius: '10px 10px 0 0',
    padding: '10px',
    color: '#fff',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  tabContent: {
    background: 'rgba(40, 40, 50, 0.95)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderTop: 'none',
    borderRadius: '0 0 10px 10px',
    padding: '10px 12px',
    maxHeight: '30vh',
    overflowY: 'auto',
  },
  homeBtn: {
    background: 'none',
    border: 'none',
    color: '#4fc3f7',
    fontSize: '13px',
    cursor: 'pointer',
    padding: '4px 8px',
    flexShrink: 0,
  },
  rulesBtn: {
    background: 'rgba(255,255,255,0.1)',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: '50%',
    width: '28px',
    height: '28px',
    fontSize: '14px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
    flexShrink: 0,
  },
  rulesOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.7)',
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  rulesCard: {
    background: 'rgba(20, 20, 35, 0.98)',
    borderRadius: '16px',
    padding: '20px',
    maxWidth: '400px',
    width: '100%',
    maxHeight: '80vh',
    overflowY: 'auto',
  },
  rulesTitle: {
    fontSize: '18px',
    color: '#fff',
    margin: '0 0 16px',
    textAlign: 'center',
  },
  rulesSection: {
    marginBottom: '14px',
  },
  rulesSectionTitle: {
    fontSize: '14px',
    color: '#4fc3f7',
    margin: '0 0 8px',
  },
  rulesText: {
    fontSize: '13px',
    color: '#bbb',
    margin: '0 0 4px',
    lineHeight: '1.5',
  },
  rulesClose: {
    width: '100%',
    background: 'rgba(255,255,255,0.1)',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: '8px',
    padding: '10px',
    color: '#fff',
    fontSize: '14px',
    cursor: 'pointer',
    marginTop: '8px',
  },
  introContainer: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  introCard: {
    background: 'rgba(20, 20, 35, 0.95)',
    borderRadius: '16px',
    padding: '24px',
    maxWidth: '420px',
    width: '100%',
  },
  introTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#fff',
    margin: '0 0 4px',
    textAlign: 'center',
  },
  introMeta: {
    fontSize: '14px',
    color: '#888',
    margin: '0 0 12px',
    textAlign: 'center',
  },
  introQuote: {
    fontSize: '14px',
    color: '#aaa',
    fontStyle: 'italic',
    margin: '0 0 20px',
    textAlign: 'center',
    lineHeight: '1.5',
  },
  introSection: {
    marginBottom: '16px',
  },
  introSectionTitle: {
    fontSize: '15px',
    color: '#4fc3f7',
    margin: '0 0 8px',
  },
  introText: {
    fontSize: '13px',
    color: '#bbb',
    margin: '0 0 4px',
    lineHeight: '1.5',
  },
  introStartBtn: {
    width: '100%',
    background: 'linear-gradient(135deg, #e94560 0%, #c23152 100%)',
    border: 'none',
    borderRadius: '12px',
    padding: '16px',
    color: '#fff',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(233, 69, 96, 0.3)',
    marginTop: '8px',
  },
}
