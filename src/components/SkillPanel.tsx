import { motion } from 'framer-motion'
import { useGameStore } from '../stores/gameStore'
import type { Skill } from '../types'

interface Props {
  embedded?: boolean
}

export function SkillPanel({ embedded = false }: Props) {
  const character = useGameStore((s) => s.selectedCharacter)
  const skillCooldowns = useGameStore((s) => s.skillCooldowns)
  const useSkill = useGameStore((s) => s.useSkill)

  if (!character) return null

  const content = (
    <div style={styles.skills}>
      {character.skills.map((skill) => {
        const cooldown = skillCooldowns[skill.id] ?? 0
        const available = isSkillAvailable(skill, cooldown)
        return (
          <motion.button
            key={skill.id}
            whileHover={available ? { scale: 1.02 } : {}}
            whileTap={available ? { scale: 0.98 } : {}}
            style={{
              ...styles.skill,
              opacity: available ? 1 : 0.5,
              cursor: available ? 'pointer' : 'not-allowed',
            }}
            onClick={() => available && useSkill(skill.id)}
            disabled={!available}
          >
            <div style={styles.skillHeader}>
              <span style={styles.skillName}>{skill.name}</span>
              <span style={styles.cooldown}>{getSkillCooldownText(skill, cooldown)}</span>
            </div>
            <p style={styles.skillDesc}>{skill.description}</p>
            <p style={styles.skillCost}>代价：{skill.cost}</p>
          </motion.button>
        )
      })}
    </div>
  )

  if (embedded) {
    return <div>{content}</div>
  }

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>🎯 技能</h3>
      {content}
    </div>
  )
}

function isSkillAvailable(skill: Skill, cooldown: number): boolean {
  if (skill.isOneTime && cooldown === -1) return false
  if (cooldown > 0) return false
  return true
}

function getSkillCooldownText(skill: Skill, cooldown: number): string {
  if (skill.isOneTime && cooldown === -1) return '已使用'
  if (cooldown > 0) return `冷却中 ${cooldown}回合`
  return '就绪'
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '500px',
    margin: '10px auto',
  },
  title: {
    fontSize: '14px',
    color: '#aaa',
    margin: '0 0 8px',
  },
  skills: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  skill: {
    background: 'rgba(40, 40, 40, 0.9)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '10px',
    padding: '12px',
    color: '#fff',
    textAlign: 'left',
    transition: 'all 0.2s',
  },
  skillHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px',
  },
  skillName: {
    fontSize: '14px',
    fontWeight: 'bold',
  },
  cooldown: {
    fontSize: '11px',
    color: '#888',
  },
  skillDesc: {
    fontSize: '12px',
    color: '#bbb',
    margin: '0 0 4px',
  },
  skillCost: {
    fontSize: '11px',
    color: '#f44336',
    margin: 0,
  },
}
