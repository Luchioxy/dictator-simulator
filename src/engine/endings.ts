import type { EndingType, Ending } from '../types'
import { useNationStore } from '../stores/nationStore'
import { useGameStore } from '../stores/gameStore'

// 结局定义
export const endings: Record<EndingType, Ending> = {
  good_retirement: {
    type: 'good_retirement',
    title: '功成身退',
    description: '你在权力的巅峰选择了离开。回忆录里写满了你的丰功伟绩，虽然有些是真的。别墅的花园很漂亮，你终于有时间种花了。',
    isGood: true,
  },
  exile_good: {
    type: 'exile_good',
    title: '流亡海外',
    description: '你带着几箱黄金和一本护照，在某个热带国家的别墅里安度晚年。偶尔有记者来采访，你总是说\"我不后悔\"。',
    isGood: true,
  },
  exile_return: {
    type: 'exile_return',
    title: '王者归来',
    description: '流亡多年后，你回来了。国家比你离开时更糟，人们开始怀念你的时代。你重新掌权，但这次你知道，一切都不一样了。',
    isGood: true,
  },
  trial: {
    type: 'trial',
    title: '法庭审判',
    description: '你站在被告席上，听着检察官念出你的罪行。旁听席上坐满了你曾经镇压过的人。你为自己辩护：\"我所做的一切都是为了国家。\"法官没有被说服。',
    isGood: false,
  },
  assassinated: {
    type: 'assassinated',
    title: '暗杀',
    description: '那颗子弹来自你最信任的人。你倒下的时候，手里还握着今天的报纸，头版是你的照片和\"伟大领袖\"的标题。',
    isGood: false,
  },
  insane: {
    type: 'insane',
    title: '疯狂',
    description: '你开始相信自己是神。将军们面面相觑，医生被叫来了，但你说\"我没病，你们才有病\"。最后，你在一个白色房间里，对着镜子发表演讲。',
    isGood: false,
  },
  overthrown: {
    type: 'overthrown',
    title: '政变推翻',
    description: '坦克包围了总统府。你在地下室里听着外面的枪声，手里握着一把手枪。门被踹开了，进来的是你昨天还在宴会上敬酒的将军。',
    isGood: false,
  },
}

// 检查是否应该触发结局
export function checkEnding(): EndingType | null {
  const attrs = useNationStore.getState().attributes
  const { currentRound } = useGameStore.getState()

  // 短剧本模式：至少玩5回合才检测结局
  if (currentRound < 5) return null

  // 恶终条件（随时触发）
  if (attrs.militaryLoyalty <= 10) return 'overthrown'
  if (attrs.publicSupport <= 10) return 'overthrown'
  if (attrs.secretPolice <= 15 && attrs.militaryLoyalty <= 30) return 'assassinated'
  if (attrs.economy <= 10) return 'overthrown'

  // 疯狂条件：多个属性同时极低
  const lowCount = Object.values(attrs).filter((v) => v <= 20).length
  if (lowCount >= 4) return 'insane'

  // 流亡条件：部分属性极低但不是全部
  if (attrs.internationalPrestige <= 15 && attrs.economy <= 25) return 'exile_good'

  // 善终条件：至少8回合 + 大部分属性良好（短剧本适配）
  if (currentRound >= 8) {
    const goodCount = Object.values(attrs).filter((v) => v >= 55).length
    if (goodCount >= 7) return 'good_retirement'
  }

  return null
}

// 获取结局文本
export function getEnding(type: EndingType): Ending {
  return endings[type]
}
