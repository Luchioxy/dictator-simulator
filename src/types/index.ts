// ===== 核心类型定义 =====

// 属性系统
export interface NationAttributes {
  // 权力系统
  militaryLoyalty: number    // 军方忠诚
  bureaucraticEfficiency: number // 官僚效率
  secretPolice: number       // 秘密警察
  successorPrep: number      // 继承人准备

  // 社会系统
  publicSupport: number      // 民众支持
  intellectuals: number      // 知识分子
  religiousForces: number    // 宗教势力
  foreignCapital: number     // 外国资本

  // 国家系统
  economy: number            // 经济状况
  militaryStrength: number   // 军事实力
  internationalPrestige: number // 国际声望
  informationControl: number // 信息管控
}

// 属性键类型
export type NationAttributeKey = keyof NationAttributes

// 模糊描述
export interface AttributeDescription {
  min: number
  max: number
  label: string
  emoji: string
}

// 技能
export interface Skill {
  id: string
  name: string
  description: string
  cooldown: number        // 冷却回合数
  currentCooldown: number // 当前剩余冷却
  isOneTime: boolean      // 是否一次性
  effects: Partial<NationAttributes>
  cost: string            // 代价描述
  costEffects?: Partial<NationAttributes>
  condition?: string      // 使用条件描述
}

// 人物
export interface Character {
  id: string
  name: string
  country: string
  era: string
  rulingStyle: string
  rulingStyleDescription: string
  skills: Skill[]
  historicalBaggage: string
  baggageEffects: Partial<NationAttributes>
  obsession: string
  difficulty: number // 1-5
  quote: string
  eventChain: EventChainItem[]
}

// 事件链条目
export interface EventChainItem {
  id: string
  title: string
  triggerRound: number
  description: string
}

// 事件选项
export interface EventOption {
  text: string
  effects: Partial<NationAttributes>
  narrative: string
  unlockEvent?: string
}

// 事件触发条件
export interface EventTrigger {
  min?: Partial<NationAttributes>  // 属性下限（当前值 >= min 才触发）
  max?: Partial<NationAttributes>  // 属性上限（当前值 <= max 才触发）
}

// 事件
export interface GameEvent {
  id: string
  title: string
  text: string
  type: EventType
  options: EventOption[]
  advisorAdvice: AdvisorAdvice[]
  isCharacterEvent?: boolean
  characterId?: string
  triggerRound?: number
  trigger?: EventTrigger        // 条件触发（通用事件用）
  weight?: number              // 基础权重，默认 1
  isMicro?: boolean            // 标记为微事件
  effects?: Partial<NationAttributes> // 微事件的直接效果（无需选择）
}

export type EventType =
  | 'daily'       // 日常政务
  | 'crisis'      // 社会危机
  | 'power'       // 权力斗争
  | 'international' // 国际事件
  | 'absurd'      // 荒诞时刻
  | 'personal'    // 个人时刻

// 顾问建议
export interface AdvisorAdvice {
  advisorName: string
  advisorRole: string
  text: string
  suggestedOptionIndex: number
  isHonest: boolean  // 是否诚实（可能夹带私心）
}

// 顾问
export interface Advisor {
  id: string
  name: string
  role: string
  loyalty: number     // 忠诚度 0-100
  honesty: number     // 诚实度 0-100
  competence: number  // 能力值 0-100
  isAlive: boolean
}

// 游戏阶段
export type GamePhase =
  | 'home'
  | 'character_select'
  | 'playing'
  | 'exile'
  | 'restoration'
  | 'ending'

// 执政期
export interface Reign {
  reignNumber: number
  startRound: number
  endRound: number
  events: string[] // 事件ID列表
}

// 游戏状态
export interface GameState {
  phase: GamePhase
  currentRound: number
  currentReign: number
  totalReigns: number
  selectedCharacter: Character | null
  advisors: Advisor[]
  eventHistory: EventHistoryEntry[]
  isGameOver: boolean
  endingType: EndingType | null
}

// 事件历史记录
export interface EventHistoryEntry {
  round: number
  eventId: string
  eventTitle: string
  chosenOptionIndex: number
  chosenOptionText: string
  effects: Partial<NationAttributes>
  narrative: string
}

// 结局类型
export type EndingType =
  | 'good_retirement'    // 善终退休
  | 'exile_good'         // 流亡善终
  | 'exile_return'       // 流亡后复辟
  | 'trial'              // 审判
  | 'assassinated'       // 被暗杀
  | 'insane'             // 疯狂
  | 'overthrown'         // 被推翻

// 结局数据
export interface Ending {
  type: EndingType
  title: string
  description: string
  isGood: boolean
}

// 场景
export interface Scenario {
  id: string
  name: string
  description: string
  geography: string
  ideology: string
  historicalBurden: string
  economy: string
  era: string
  initialAttributes: Partial<NationAttributes>
}

// 存档
export interface SaveData {
  version: string
  timestamp: number
  gameState: GameState
  nationAttributes: NationAttributes
  characterId: string
}
