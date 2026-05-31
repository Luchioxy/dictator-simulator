import type { GameEvent, NationAttributes, NationAttributeKey, EventOption, EventTrigger } from '../types'
import generalEvents from '../data/events/general.json'
import microEvents from '../data/events/micro.json'
import { useGameStore } from '../stores/gameStore'
import { useNationStore } from '../stores/nationStore'

// 事件池
const allMainEvents: GameEvent[] = generalEvents as unknown as GameEvent[]
const allMicroEvents: GameEvent[] = microEvents as unknown as GameEvent[]

// 短剧本总回合数
export const TOTAL_ROUNDS = 10

// 检查事件触发条件是否满足
function checkTrigger(trigger: EventTrigger | undefined, attrs: NationAttributes): boolean {
  if (!trigger) return true

  // min 条件：当前值必须 >= min
  if (trigger.min) {
    for (const [key, val] of Object.entries(trigger.min)) {
      if (attrs[key as NationAttributeKey] < val) return false
    }
  }

  // max 条件：当前值必须 <= max
  if (trigger.max) {
    for (const [key, val] of Object.entries(trigger.max)) {
      if (attrs[key as NationAttributeKey] > val) return false
    }
  }

  return true
}

// 获取当前人物的专属事件
function getCharacterEvents(): GameEvent[] {
  const char = useGameStore.getState().selectedCharacter
  if (!char) return []

  return char.eventChain.map((chain) => ({
    id: chain.id,
    title: chain.title,
    text: chain.description,
    type: 'power' as const,
    options: [
      {
        text: '强硬处理',
        effects: { militaryLoyalty: 10, publicSupport: -10 } as Partial<NationAttributes>,
        narrative: '你选择了强硬。有些人满意了，有些人愤怒了。',
      },
      {
        text: '温和应对',
        effects: { publicSupport: 10, militaryLoyalty: -5 } as Partial<NationAttributes>,
        narrative: '你选择了温和。有些人松了口气，有些人觉得你软弱。',
      },
      {
        text: '拖延不决',
        effects: { bureaucraticEfficiency: -5 } as Partial<NationAttributes>,
        narrative: '你选择了拖延。问题没有消失，只是被推迟了。',
      },
    ],
    advisorAdvice: [
      { advisorName: '秘密警察负责人', advisorRole: '安全', text: '必须果断行动！', suggestedOptionIndex: 0, isHonest: true },
      { advisorName: '总统府幕僚长', advisorRole: '内政', text: '慎重考虑，不要冲动。', suggestedOptionIndex: 1, isHonest: true },
    ],
    isCharacterEvent: true,
    characterId: char.id,
    triggerRound: chain.triggerRound,
  }))
}

// 加权随机选择
function weightedPick<T extends { weight?: number }>(items: T[]): T {
  const totalWeight = items.reduce((sum, item) => sum + (item.weight ?? 1), 0)
  let rand = Math.random() * totalWeight
  for (const item of items) {
    rand -= item.weight ?? 1
    if (rand <= 0) return item
  }
  return items[items.length - 1]
}

// 判断本回合是主事件还是微事件
// 节奏：主-微-主-微-主-微-主-微-主-微（交替，5主5微，主事件在奇数回合）
const ROUND_PATTERN: ('micro' | 'main')[] = [
  'main', 'micro', 'main', 'micro', 'main',
  'micro', 'main', 'micro', 'main', 'micro',
]

export function isMainEventRound(round: number): boolean {
  const idx = (round - 1) % ROUND_PATTERN.length
  return ROUND_PATTERN[idx] === 'main'
}

// 获取主事件
export function getNextMainEvent(): GameEvent | null {
  const { currentRound, selectedCharacter, eventHistory } = useGameStore.getState()
  const attrs = useNationStore.getState().attributes

  // 优先检查专属事件（按回合触发）
  if (selectedCharacter) {
    const charEvents = getCharacterEvents()
    const triggeredEvent = charEvents.find(
      (e) => e.triggerRound === currentRound && !eventHistory.some((h) => h.eventId === e.id)
    )
    if (triggeredEvent) return triggeredEvent
  }

  // 过滤：已触发的排除，条件不满足的排除
  const triggeredIds = new Set(eventHistory.map((h) => h.eventId))
  const candidates = allMainEvents.filter((e) => {
    if (triggeredIds.has(e.id)) return false
    return checkTrigger(e.trigger, attrs)
  })

  // 如果没有候选（全触发完了），从全部池子里选条件满足的
  let pool = candidates.length > 0
    ? candidates
    : allMainEvents.filter((e) => checkTrigger(e.trigger, attrs))

  // 兜底：优先选无触发条件的事件，最后才选第一个
  if (pool.length === 0) {
    pool = allMainEvents.filter((e) => !e.trigger)
    if (pool.length === 0) pool = allMainEvents
  }

  return weightedPick(pool)
}

// 获取微事件（1-2个）
export function getMicroEvents(): GameEvent[] {
  const { eventHistory } = useGameStore.getState()
  const attrs = useNationStore.getState().attributes

  const triggeredIds = new Set(eventHistory.map((h) => h.eventId))

  // 过滤条件满足的微事件
  const candidates = allMicroEvents.filter((e) => {
    if (triggeredIds.has(e.id)) return false
    return checkTrigger(e.trigger, attrs)
  })

  let pool = candidates.length > 0
    ? candidates
    : allMicroEvents.filter((e) => checkTrigger(e.trigger, attrs))

  // 兜底：优先选无触发条件的微事件
  if (pool.length === 0) {
    pool = allMicroEvents.filter((e) => !e.trigger)
    if (pool.length === 0) pool = allMicroEvents
  }

  // 随机选 1 个
  const idx = Math.floor(Math.random() * pool.length)
  return [pool[idx]]
}

// 计算属性变化量（考虑 clamp）
export function computeDeltas(effects: Partial<NationAttributes>): Partial<NationAttributes> {
  const attrs = useNationStore.getState().attributes
  const deltas: Partial<NationAttributes> = {}
  for (const [key, value] of Object.entries(effects)) {
    if (key in attrs && value !== undefined) {
      const attrKey = key as NationAttributeKey
      const current = attrs[attrKey]
      const newVal = Math.max(0, Math.min(100, current + value))
      const delta = newVal - current
      if (delta !== 0) deltas[attrKey] = delta
    }
  }
  return deltas
}

// 应用选项效果（主事件用），返回实际变化量
export function applyOptionEffects(option: EventOption): Partial<NationAttributes> {
  const deltas = computeDeltas(option.effects)
  const { applyEffects } = useNationStore.getState()
  applyEffects(option.effects)
  return deltas
}

// 应用微事件效果，返回实际变化量
export function applyMicroEffects(event: GameEvent): Partial<NationAttributes> {
  if (!event.effects) return {}
  const deltas = computeDeltas(event.effects)
  const { applyEffects } = useNationStore.getState()
  applyEffects(event.effects)
  return deltas
}

// 记录事件历史
export function recordEvent(event: GameEvent, optionIndex?: number): void {
  const { addEventHistory, currentRound } = useGameStore.getState()

  if (event.isMicro) {
    // 微事件记录
    addEventHistory({
      round: currentRound,
      eventId: event.id,
      eventTitle: event.title,
      chosenOptionIndex: -1,
      chosenOptionText: '(微事件)',
      effects: event.effects ?? {},
      narrative: event.text,
    })
  } else if (optionIndex !== undefined) {
    const option = event.options[optionIndex]
    addEventHistory({
      round: currentRound,
      eventId: event.id,
      eventTitle: event.title,
      chosenOptionIndex: optionIndex,
      chosenOptionText: option.text,
      effects: option.effects,
      narrative: option.narrative,
    })
  }
}
