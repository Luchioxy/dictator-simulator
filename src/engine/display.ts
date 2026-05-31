import type { NationAttributeKey, AttributeDescription } from '../types'

// 每个属性的模糊描述映射
const attributeDescriptions: Record<NationAttributeKey, AttributeDescription[]> = {
  militaryLoyalty: [
    { min: 0, max: 20, label: '密谋叛变', emoji: '⚔️' },
    { min: 21, max: 40, label: '暗流涌动', emoji: '🗡️' },
    { min: 41, max: 60, label: '表面服从', emoji: '🤐' },
    { min: 61, max: 80, label: '基本忠诚', emoji: '🎖️' },
    { min: 81, max: 100, label: '死心塌地', emoji: '⭐' },
  ],
  bureaucraticEfficiency: [
    { min: 0, max: 20, label: '全面瘫痪', emoji: '💀' },
    { min: 21, max: 40, label: '推诿扯皮', emoji: '🐌' },
    { min: 41, max: 60, label: '勉强运转', emoji: '⚙️' },
    { min: 61, max: 80, label: '高效执行', emoji: '✅' },
    { min: 81, max: 100, label: '令行禁止', emoji: '🚀' },
  ],
  secretPolice: [
    { min: 0, max: 20, label: '形同虚设', emoji: '👁️' },
    { min: 21, max: 40, label: '耳目不灵', emoji: '👂' },
    { min: 41, max: 60, label: '基本运作', emoji: '🔍' },
    { min: 61, max: 80, label: '无处不在', emoji: '🕵️' },
    { min: 81, max: 100, label: '天罗地网', emoji: '🌐' },
  ],
  successorPrep: [
    { min: 0, max: 20, label: '后继无人', emoji: '❓' },
    { min: 21, max: 40, label: '人选未定', emoji: '🤷' },
    { min: 41, max: 60, label: '初步培养', emoji: '👤' },
    { min: 61, max: 80, label: '接班就绪', emoji: '👔' },
    { min: 81, max: 100, label: '平稳过渡', emoji: '🤝' },
  ],
  publicSupport: [
    { min: 0, max: 20, label: '民怨沸腾', emoji: '🔥' },
    { min: 21, max: 40, label: '暗中不满', emoji: '😤' },
    { min: 41, max: 60, label: '表面平静', emoji: '😐' },
    { min: 61, max: 80, label: '基本支持', emoji: '👍' },
    { min: 81, max: 100, label: '万众拥戴', emoji: '🎉' },
  ],
  intellectuals: [
    { min: 0, max: 20, label: '全面敌对', emoji: '📕' },
    { min: 21, max: 40, label: '地下抵抗', emoji: '📝' },
    { min: 41, max: 60, label: '沉默观望', emoji: '📚' },
    { min: 61, max: 80, label: '有限合作', emoji: '🎓' },
    { min: 81, max: 100, label: '积极拥护', emoji: '🏆' },
  ],
  religiousForces: [
    { min: 0, max: 20, label: '公开对抗', emoji: '⛪' },
    { min: 21, max: 40, label: '暗中抵制', emoji: '📿' },
    { min: 41, max: 60, label: '保持中立', emoji: '🕊️' },
    { min: 61, max: 80, label: '有限合作', emoji: '🤝' },
    { min: 81, max: 100, label: '政教合一', emoji: '👑' },
  ],
  foreignCapital: [
    { min: 0, max: 20, label: '全面撤资', emoji: '🏃' },
    { min: 21, max: 40, label: '观望犹豫', emoji: '👀' },
    { min: 41, max: 60, label: '谨慎投资', emoji: '💰' },
    { min: 61, max: 80, label: '积极进入', emoji: '📈' },
    { min: 81, max: 100, label: '蜂拥而至', emoji: '🏦' },
  ],
  economy: [
    { min: 0, max: 20, label: '经济崩溃', emoji: '📉' },
    { min: 21, max: 40, label: '严重衰退', emoji: '💸' },
    { min: 41, max: 60, label: '增长乏力', emoji: '📊' },
    { min: 61, max: 80, label: '稳步增长', emoji: '📈' },
    { min: 81, max: 100, label: '繁荣昌盛', emoji: '💎' },
  ],
  militaryStrength: [
    { min: 0, max: 20, label: '不堪一击', emoji: '🏳️' },
    { min: 21, max: 40, label: '装备落后', emoji: '🔧' },
    { min: 41, max: 60, label: '基本防御', emoji: '🛡️' },
    { min: 61, max: 80, label: '区域强国', emoji: '⚔️' },
    { min: 81, max: 100, label: '军事大国', emoji: '🚀' },
  ],
  internationalPrestige: [
    { min: 0, max: 20, label: '国际弃儿', emoji: '🚫' },
    { min: 21, max: 40, label: '饱受批评', emoji: '📢' },
    { min: 41, max: 60, label: '存在感低', emoji: '😶' },
    { min: 61, max: 80, label: '受人尊重', emoji: '🌍' },
    { min: 81, max: 100, label: '举足轻重', emoji: '🌐' },
  ],
  informationControl: [
    { min: 0, max: 20, label: '信息失控', emoji: '📻' },
    { min: 21, max: 40, label: '谣言四起', emoji: '💬' },
    { min: 41, max: 60, label: '基本管控', emoji: '📰' },
    { min: 61, max: 80, label: '舆论统一', emoji: '📺' },
    { min: 81, max: 100, label: '信息铁幕', emoji: '🔇' },
  ],
}

// 属性中文名
export const attributeNames: Record<NationAttributeKey, string> = {
  militaryLoyalty: '军方忠诚',
  bureaucraticEfficiency: '官僚效率',
  secretPolice: '秘密警察',
  successorPrep: '继承人准备',
  publicSupport: '民众支持',
  intellectuals: '知识分子',
  religiousForces: '宗教势力',
  foreignCapital: '外国资本',
  economy: '经济状况',
  militaryStrength: '军事实力',
  internationalPrestige: '国际声望',
  informationControl: '信息管控',
}

// 属性分组
export const attributeGroups = [
  {
    name: '权力系统',
    icon: '👑',
    keys: ['militaryLoyalty', 'bureaucraticEfficiency', 'secretPolice', 'successorPrep'] as NationAttributeKey[],
  },
  {
    name: '社会系统',
    icon: '👥',
    keys: ['publicSupport', 'intellectuals', 'religiousForces', 'foreignCapital'] as NationAttributeKey[],
  },
  {
    name: '国家系统',
    icon: '🏛️',
    keys: ['economy', 'militaryStrength', 'internationalPrestige', 'informationControl'] as NationAttributeKey[],
  },
]

// 获取属性的模糊描述
export function getAttributeDescription(key: NationAttributeKey, value: number): AttributeDescription {
  const descriptions = attributeDescriptions[key]
  const desc = descriptions.find((d) => value >= d.min && value <= d.max)
  return desc || descriptions[descriptions.length - 1]
}

// 获取属性的模糊标签
export function getAttributeLabel(key: NationAttributeKey, value: number): string {
  const desc = getAttributeDescription(key, value)
  return `${desc.emoji} ${desc.label}`
}

// 危险阈值（低于此值触发失败结局）
export const DANGER_THRESHOLDS: Partial<Record<NationAttributeKey, number>> = {
  militaryLoyalty: 10,
  publicSupport: 10,
  economy: 10,
  secretPolice: 15,
  internationalPrestige: 15,
}

// 获取属性数字的颜色
export function getAttrColor(key: NationAttributeKey, value: number): string {
  const danger = DANGER_THRESHOLDS[key]
  if (danger !== undefined && value <= danger) return '#f44336'      // 红色：已在危险区
  if (danger !== undefined && value <= danger + 10) return '#ff9800' // 橙色：接近危险区
  if (value >= 70) return '#4caf50'   // 绿色：良好
  if (value >= 50) return '#aaa'      // 灰色：中等
  return '#ff9800'                     // 橙色：偏低
}

// 判断属性是否接近危险
export function isNearDanger(key: NationAttributeKey, value: number): boolean {
  const danger = DANGER_THRESHOLDS[key]
  if (danger === undefined) return false
  return value <= danger + 10
}
