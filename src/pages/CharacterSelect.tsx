import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../stores/gameStore'
import { useNationStore } from '../stores/nationStore'

interface CharMeta {
  id: string
  name: string
  country: string
  era: string
  style: string
  difficulty: number
  emoji: string
  quote: string
  desc: string
}

const characters: CharMeta[] = [
  { id: 'stalin', name: '斯大林', country: '苏联', era: '1924-1953', style: '恐惧统治', difficulty: 4, emoji: '🔴', quote: '一个人的死是悲剧，一百万人的死是统计数字。', desc: '秘密警察效率极高，但人人自危。每5回合自动清洗。忠诚度显示永远是"极高"。' },
  { id: 'hitler', name: '希特勒', country: '德国', era: '1933-1945', style: '狂热独裁', difficulty: 5, emoji: '⚫', quote: '如果撒一个弥天大谎，人们反而更容易相信。', desc: '初始支持率极高，但决策越来越脱离现实。亲自干预军事指挥，前线效率-20%。' },
  { id: 'polpot', name: '波尔布特', country: '柬埔寨', era: '1975-1979', style: '极端乌托邦', difficulty: 5, emoji: '💀', quote: '只要你还留着一个人，问题就还在。', desc: '彻底消灭城市和知识分子，回归农业原始社会。所有现代经济指标重置为零。' },
  { id: 'amin', name: '阿明', country: '乌干达', era: '1971-1979', style: '荒诞暴君', difficulty: 5, emoji: '🦁', quote: '我是非洲最英俊的总统。', desc: '决策随机性+50%，但有些荒诞决策反而有效。个人魅力高但治国能力为零。' },
  { id: 'saddam', name: '萨达姆', country: '伊拉克', era: '1979-2003', style: '部落平衡术', difficulty: 4, emoji: '🗡️', quote: '有些人说话是因为有话要说，有些人说话是因为必须说。', desc: '在逊尼派、什叶派、库尔德人之间维持微妙平衡。石油收入支撑一切。' },
  { id: 'ceausescu', name: '齐奥塞斯库', country: '罗马尼亚', era: '1965-1989', style: '家族王朝', difficulty: 4, emoji: '👑', quote: '人民的幸福就是我的幸福。', desc: '可以任命亲属为顾问，亲属忠诚度100%但能力随机偏低。花巨资建造大理石宫殿。' },
  { id: 'chun', name: '全斗焕', country: '韩国', era: '1980-1988', style: '军事强人', difficulty: 4, emoji: '🎖️', quote: '历史会给我公正的评价。', desc: '军方忠诚度初始极高，但知识分子和学生永久敌对。靠镇压上台，每逢纪念日触发抗议。' },
  { id: 'mugabe', name: '穆加贝', country: '津巴布韦', era: '1980-2017', style: '从解放者到暴君', difficulty: 4, emoji: '🌍', quote: '只有上帝能让我下台。', desc: '初期声望极高，但逐渐滑向独裁。土地问题是核心矛盾，经济持续恶化但拒绝承认。' },
  { id: 'shah', name: '巴列维', country: '伊朗', era: '1941-1979', style: '西化改革者', difficulty: 4, emoji: '🏛️', quote: '波斯的荣光将在我手中复兴。', desc: '经济现代化+但传统势力愤怒。石油收入让决策者产生幻觉。秘密警察高效但制造大量敌人。' },
  { id: 'mengistu', name: '门格斯图', country: '埃塞俄比亚', era: '1977-1991', style: '红色恐怖', difficulty: 4, emoji: '☭', quote: '革命不是请客吃饭。', desc: '用马克思主义包装军事独裁。苏联援助支撑一切，苏联解体就是末日。饥荒与军费并存。' },
  { id: 'mussolini', name: '墨索里尼', country: '意大利', era: '1922-1943', style: '法西斯表演家', difficulty: 3, emoji: '🦅', quote: '宁可当一天的狮子，也不当一百年的绵羊。', desc: '用民族主义狂热和政治表演维持统治。个人魅力高但军事决策灾难性。' },
  { id: 'franco', name: '佛朗哥', country: '西班牙', era: '1939-1975', style: '谨慎独裁', difficulty: 2, emoji: '✝️', quote: '我只对历史负责。', desc: '不搞大规模扩张，专注内部稳定。在大国之间左右逢源但不冒险。社会压抑但经济缓慢增长。' },
  { id: 'tito', name: '铁托', country: '南斯拉夫', era: '1945-1980', style: '不结盟大师', difficulty: 3, emoji: '⭐', quote: '我不怕任何人，只怕历史的审判。', desc: '同时从美苏两边获得援助，国际声望+30。民族多元国家，每10回合爆发一次民族矛盾。' },
  { id: 'marcos', name: '马科斯', country: '菲律宾', era: '1965-1986', style: '掠夺型家族', difficulty: 3, emoji: '💰', quote: '菲律宾就是我的家。', desc: '国库和个人账户共享，可以挪用国库但经济持续恶化。夫人伊梅尔达每5回合触发奢侈需求。' },
  { id: 'suharto', name: '苏哈托', country: '印尼', era: '1967-1998', style: '新秩序', difficulty: 3, emoji: '🌴', quote: '稳定是一切发展的基础。', desc: '用经济稳定换取政治服从，GDP增长+35%。腐败指数永久上升，但短期看不出问题。' },
  { id: 'mobutu', name: '蒙博托', country: '扎伊尔', era: '1965-1997', style: '掠夺式统治', difficulty: 3, emoji: '🐆', quote: '在我之前没有扎伊尔，在我之后也不会有。', desc: '国家就是你的钱包，国库和个人账户完全共享。用部族忠诚维持统治，效率低下但稳定。' },
  { id: 'pinochet', name: '皮诺切特', country: '智利', era: '1973-1990', style: '经济自由+政治恐怖', difficulty: 3, emoji: '🦅', quote: '我不是独裁者，我是国家的守护者。', desc: '用芝加哥学派改革经济，GDP增长+。用军靴踩政治，人权记录极差。' },
  { id: 'bokassa', name: '博卡萨', country: '中非', era: '1966-1979', style: '皇帝梦', difficulty: 3, emoji: '👑', quote: '我是拿破仑的继承人。', desc: '花巨资给自己加冕，个人虚荣驱动决策。模仿拿破仑，但资源有限。极度奢侈与极度贫困并存。' },
  { id: 'assad', name: '阿萨德', country: '叙利亚', era: '1970-2000', style: '少数派统治', difficulty: 3, emoji: '🕌', quote: '选择只有两个：要么我们，要么混乱。', desc: '作为什叶派分支统治多数逊尼派。靠军队和家族控制，安全机构无处不在。' },
  { id: 'trujillo', name: '特鲁希略', country: '多米尼加', era: '1930-1961', style: '家族暴政', difficulty: 3, emoji: '🏝️', quote: '多米尼加就是特鲁希略，特鲁希略就是多米尼加。', desc: '国家就是家族企业。个人崇拜到极致，到处立雕像。用暴力维持秩序。' },
  { id: 'park', name: '朴正熙', country: '韩国', era: '1961-1979', style: '发展型独裁', difficulty: 3, emoji: '🔵', quote: '让我们生活得好起来，哪怕一天也好。', desc: '经济增长速度+40%，但民众政治权利被压制。可以指定"重点产业"获得额外增长。' },
  { id: 'gaddafi', name: '卡扎菲', country: '利比亚', era: '1969-2011', style: '革命永动机', difficulty: 5, emoji: '🟢', quote: '我不是领袖，我是革命的象征。', desc: '永远在"革命"，制度每隔几年彻底重置。没有正式政府职位，权力完全靠个人关系。' },
  { id: 'castro', name: '卡斯特罗', country: '古巴', era: '1959-2008', style: '永不妥协', difficulty: 3, emoji: '🇨🇺', quote: '历史将宣判我无罪。', desc: '美国制裁下维持独立。靠意志力和苏联援助存活。医疗和教育成就突出但经济受限。' },
  { id: 'salazar', name: '萨拉查', country: '葡萄牙', era: '1932-1968', style: '沉默独裁', difficulty: 2, emoji: '🔇', quote: '我不关心权力，我只关心责任。', desc: '不搞大规模恐怖，靠秘密警察精准打击。社会表面平静，反对派被无声消失。经济增长缓慢但稳定。' },
  { id: 'mubarak', name: '穆巴拉克', country: '埃及', era: '1981-2011', style: '稳定独裁', difficulty: 2, emoji: '🏜️', quote: '稳定是埃及最大的财富。', desc: '用"反恐"和"稳定"换取西方默认。美国每年固定军援，但被绑定外交政策。' },
  { id: 'stroessner', name: '斯特罗斯纳', country: '巴拉圭', era: '1954-1989', style: '永久戒严', difficulty: 2, emoji: '🟢', quote: '没有我，巴拉圭什么都不是。', desc: '用"反共"换取西方默认。社会极度封闭，信息管控严格。与巴西关系密切。' },
  { id: 'leekuanyew', name: '李光耀', country: '新加坡', era: '1959-1990', style: '贤能威权', difficulty: 2, emoji: '🏙️', quote: '我不关心人们是否喜欢我，我只关心他们是否遵守规则。', desc: '高效治理+严格社会控制。经济增长极快但个人自由受限。用精英主义维持统治合法性。' },
  { id: 'roosevelt', name: '罗斯福', country: '美国', era: '1933-1945', style: '改革者魅力', difficulty: 2, emoji: '🗽', quote: '我们唯一需要恐惧的，是恐惧本身。', desc: '初始民众支持+25%，但每10回合下降10%。可以连续执政无任期限制。外交技能效果+40%。' },
]

function getCharacterInitialAttrs(id: string): Record<string, number> {
  const base: Record<string, number> = {
    militaryLoyalty: 60, bureaucraticEfficiency: 50, secretPolice: 50, successorPrep: 30,
    publicSupport: 50, intellectuals: 50, religiousForces: 50, foreignCapital: 50,
    economy: 60, militaryStrength: 50, internationalPrestige: 50, informationControl: 50,
  }

  const overrides: Record<string, Record<string, number>> = {
    stalin: { militaryLoyalty: 75, bureaucraticEfficiency: 40, secretPolice: 80, successorPrep: 20, publicSupport: 60, intellectuals: 25, religiousForces: 30, foreignCapital: 40, economy: 55, militaryStrength: 70, internationalPrestige: 50, informationControl: 75 },
    hitler: { militaryLoyalty: 70, bureaucraticEfficiency: 55, secretPolice: 70, successorPrep: 15, publicSupport: 80, intellectuals: 30, religiousForces: 35, foreignCapital: 45, economy: 65, militaryStrength: 75, internationalPrestige: 40, informationControl: 70 },
    polpot: { militaryLoyalty: 65, bureaucraticEfficiency: 20, secretPolice: 75, successorPrep: 10, publicSupport: 45, intellectuals: 5, religiousForces: 10, foreignCapital: 10, economy: 20, militaryStrength: 40, internationalPrestige: 10, informationControl: 80 },
    amin: { militaryLoyalty: 50, bureaucraticEfficiency: 25, secretPolice: 55, successorPrep: 10, publicSupport: 55, intellectuals: 20, religiousForces: 40, foreignCapital: 30, economy: 40, militaryStrength: 45, internationalPrestige: 25, informationControl: 40 },
    saddam: { militaryLoyalty: 60, bureaucraticEfficiency: 45, secretPolice: 70, successorPrep: 25, publicSupport: 50, intellectuals: 30, religiousForces: 40, foreignCapital: 55, economy: 65, militaryStrength: 65, internationalPrestige: 35, informationControl: 65 },
    ceausescu: { militaryLoyalty: 55, bureaucraticEfficiency: 40, secretPolice: 65, successorPrep: 35, publicSupport: 40, intellectuals: 25, religiousForces: 35, foreignCapital: 30, economy: 45, militaryStrength: 50, internationalPrestige: 35, informationControl: 60 },
    chun: { militaryLoyalty: 75, bureaucraticEfficiency: 55, secretPolice: 60, successorPrep: 30, publicSupport: 40, intellectuals: 20, religiousForces: 45, foreignCapital: 55, economy: 60, militaryStrength: 65, internationalPrestige: 40, informationControl: 55 },
    mugabe: { militaryLoyalty: 55, bureaucraticEfficiency: 40, secretPolice: 55, successorPrep: 20, publicSupport: 60, intellectuals: 30, religiousForces: 45, foreignCapital: 35, economy: 45, militaryStrength: 50, internationalPrestige: 40, informationControl: 50 },
    shah: { militaryLoyalty: 60, bureaucraticEfficiency: 50, secretPolice: 70, successorPrep: 25, publicSupport: 45, intellectuals: 35, religiousForces: 30, foreignCapital: 65, economy: 70, militaryStrength: 55, internationalPrestige: 50, informationControl: 60 },
    mengistu: { militaryLoyalty: 55, bureaucraticEfficiency: 30, secretPolice: 65, successorPrep: 15, publicSupport: 35, intellectuals: 15, religiousForces: 30, foreignCapital: 25, economy: 30, militaryStrength: 50, internationalPrestige: 20, informationControl: 55 },
    mussolini: { militaryLoyalty: 55, bureaucraticEfficiency: 45, secretPolice: 50, successorPrep: 20, publicSupport: 60, intellectuals: 35, religiousForces: 55, foreignCapital: 45, economy: 50, militaryStrength: 55, internationalPrestige: 45, informationControl: 55 },
    franco: { militaryLoyalty: 65, bureaucraticEfficiency: 50, secretPolice: 55, successorPrep: 35, publicSupport: 45, intellectuals: 30, religiousForces: 65, foreignCapital: 45, economy: 50, militaryStrength: 50, internationalPrestige: 40, informationControl: 55 },
    tito: { militaryLoyalty: 60, bureaucraticEfficiency: 55, secretPolice: 50, successorPrep: 30, publicSupport: 55, intellectuals: 45, religiousForces: 40, foreignCapital: 55, economy: 55, militaryStrength: 55, internationalPrestige: 65, informationControl: 45 },
    marcos: { militaryLoyalty: 55, bureaucraticEfficiency: 40, secretPolice: 55, successorPrep: 25, publicSupport: 50, intellectuals: 35, religiousForces: 50, foreignCapital: 50, economy: 55, militaryStrength: 50, internationalPrestige: 40, informationControl: 50 },
    suharto: { militaryLoyalty: 65, bureaucraticEfficiency: 55, secretPolice: 60, successorPrep: 30, publicSupport: 50, intellectuals: 35, religiousForces: 50, foreignCapital: 55, economy: 60, militaryStrength: 55, internationalPrestige: 50, informationControl: 55 },
    mobutu: { militaryLoyalty: 55, bureaucraticEfficiency: 30, secretPolice: 55, successorPrep: 20, publicSupport: 45, intellectuals: 25, religiousForces: 45, foreignCapital: 40, economy: 40, militaryStrength: 45, internationalPrestige: 30, informationControl: 45 },
    pinochet: { militaryLoyalty: 70, bureaucraticEfficiency: 55, secretPolice: 70, successorPrep: 25, publicSupport: 40, intellectuals: 25, religiousForces: 45, foreignCapital: 55, economy: 55, militaryStrength: 60, internationalPrestige: 35, informationControl: 60 },
    bokassa: { militaryLoyalty: 45, bureaucraticEfficiency: 25, secretPolice: 45, successorPrep: 15, publicSupport: 40, intellectuals: 20, religiousForces: 40, foreignCapital: 35, economy: 35, militaryStrength: 35, internationalPrestige: 20, informationControl: 40 },
    assad: { militaryLoyalty: 60, bureaucraticEfficiency: 45, secretPolice: 70, successorPrep: 30, publicSupport: 40, intellectuals: 30, religiousForces: 35, foreignCapital: 45, economy: 50, militaryStrength: 55, internationalPrestige: 35, informationControl: 65 },
    trujillo: { militaryLoyalty: 60, bureaucraticEfficiency: 45, secretPolice: 65, successorPrep: 25, publicSupport: 45, intellectuals: 20, religiousForces: 50, foreignCapital: 40, economy: 50, militaryStrength: 50, internationalPrestige: 30, informationControl: 60 },
    park: { militaryLoyalty: 70, bureaucraticEfficiency: 65, secretPolice: 55, successorPrep: 30, publicSupport: 55, intellectuals: 40, religiousForces: 45, foreignCapital: 60, economy: 65, militaryStrength: 60, internationalPrestige: 45, informationControl: 55 },
    gaddafi: { militaryLoyalty: 55, bureaucraticEfficiency: 35, secretPolice: 60, successorPrep: 15, publicSupport: 65, intellectuals: 30, religiousForces: 55, foreignCapital: 45, economy: 60, militaryStrength: 50, internationalPrestige: 40, informationControl: 50 },
    castro: { militaryLoyalty: 65, bureaucraticEfficiency: 50, secretPolice: 55, successorPrep: 35, publicSupport: 60, intellectuals: 40, religiousForces: 30, foreignCapital: 20, economy: 40, militaryStrength: 50, internationalPrestige: 55, informationControl: 60 },
    salazar: { militaryLoyalty: 55, bureaucraticEfficiency: 60, secretPolice: 60, successorPrep: 30, publicSupport: 45, intellectuals: 35, religiousForces: 65, foreignCapital: 40, economy: 50, militaryStrength: 45, internationalPrestige: 40, informationControl: 55 },
    mubarak: { militaryLoyalty: 60, bureaucraticEfficiency: 50, secretPolice: 55, successorPrep: 30, publicSupport: 45, intellectuals: 40, religiousForces: 50, foreignCapital: 60, economy: 55, militaryStrength: 55, internationalPrestige: 50, informationControl: 50 },
    stroessner: { militaryLoyalty: 60, bureaucraticEfficiency: 45, secretPolice: 60, successorPrep: 25, publicSupport: 40, intellectuals: 25, religiousForces: 55, foreignCapital: 40, economy: 45, militaryStrength: 45, internationalPrestige: 30, informationControl: 60 },
    leekuanyew: { militaryLoyalty: 55, bureaucraticEfficiency: 80, secretPolice: 50, successorPrep: 45, publicSupport: 60, intellectuals: 55, religiousForces: 45, foreignCapital: 70, economy: 75, militaryStrength: 40, internationalPrestige: 60, informationControl: 65 },
    roosevelt: { militaryLoyalty: 55, bureaucraticEfficiency: 65, secretPolice: 30, successorPrep: 40, publicSupport: 75, intellectuals: 60, religiousForces: 45, foreignCapital: 60, economy: 45, militaryStrength: 55, internationalPrestige: 70, informationControl: 35 },
  }

  return overrides[id] || base
}

export function CharacterSelect() {
  const selectCharacter = useGameStore((s) => s.selectCharacter)
  const resetAttributes = useNationStore((s) => s.resetAttributes)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const setPhase = useGameStore((s) => s.setPhase)

  const handleSelect = (id: string) => {
    const initialAttrs = getCharacterInitialAttrs(id)
    resetAttributes(initialAttrs)
    selectCharacter(id)
  }

  const selectedChar = characters.find((c) => c.id === selectedId)

  return (
    <div style={styles.container}>
      {/* 顶栏 */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => setPhase('home')}>
          ← 返回
        </button>
        <h1 style={styles.title}>选择领袖（{characters.length}人）</h1>
        <div style={{ width: 48 }} />
      </div>

      {/* 人物列表 */}
      <div style={styles.list}>
        {characters.map((char, index) => (
          <motion.div
            key={char.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: Math.min(index * 0.03, 0.5) }}
            style={{
              ...styles.card,
              borderColor: selectedId === char.id ? '#e94560' : 'rgba(255,255,255,0.1)',
            }}
            onClick={() => setSelectedId(char.id)}
            onDoubleClick={() => handleSelect(char.id)}
          >
            <div style={styles.cardMain}>
              <span style={styles.emoji}>{char.emoji}</span>
              <div style={styles.cardInfo}>
                <div style={styles.cardTop}>
                  <span style={styles.charName}>{char.name}</span>
                  <span style={styles.difficulty}>
                    {'★'.repeat(char.difficulty) + '☆'.repeat(5 - char.difficulty)}
                  </span>
                </div>
                <span style={styles.charMeta}>{char.country} · {char.era}</span>
                <span style={styles.charStyle}>{char.style}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 详情区 */}
      <AnimatePresence>
        {selectedChar && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            style={styles.detail}
          >
            <div style={styles.detailHeader}>
              <span style={styles.detailName}>{selectedChar.emoji} {selectedChar.name}</span>
              <button style={styles.detailClose} onClick={() => setSelectedId(null)}>✕</button>
            </div>
            <p style={styles.detailQuote}>"{selectedChar.quote}"</p>
            <p style={styles.detailDesc}>{selectedChar.desc}</p>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={styles.startBtn}
              onClick={() => handleSelect(selectedChar.id)}
            >
              选择 {selectedChar.name}，开始执政
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    height: '100vh',
    background: 'linear-gradient(180deg, #0f0f1a 0%, #1a1a2e 40%, #16213e 100%)',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
    flexShrink: 0,
  },
  backBtn: {
    background: 'none',
    border: 'none',
    color: '#4fc3f7',
    fontSize: '14px',
    cursor: 'pointer',
    padding: '8px',
  },
  title: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#fff',
    margin: 0,
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginBottom: '12px',
    flex: 1,
    overflowY: 'auto',
  },
  card: {
    background: 'rgba(30, 30, 30, 0.9)',
    borderRadius: '12px',
    padding: '10px 14px',
    cursor: 'pointer',
    border: '2px solid',
    transition: 'border-color 0.2s',
    flexShrink: 0,
  },
  cardMain: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  emoji: {
    fontSize: '24px',
    flexShrink: 0,
  },
  cardInfo: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '1px',
  },
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  charName: {
    fontSize: '15px',
    fontWeight: 'bold',
    color: '#fff',
  },
  difficulty: {
    fontSize: '11px',
    color: '#ffc107',
    letterSpacing: '1px',
  },
  charMeta: {
    fontSize: '11px',
    color: '#888',
  },
  charStyle: {
    fontSize: '12px',
    color: '#4fc3f7',
  },
  detail: {
    background: 'rgba(20, 20, 30, 0.95)',
    borderRadius: '14px',
    padding: '14px',
    marginTop: 'auto',
    flexShrink: 0,
  },
  detailHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  detailName: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#fff',
  },
  detailClose: {
    background: 'rgba(255,255,255,0.1)',
    border: 'none',
    borderRadius: '50%',
    width: '28px',
    height: '28px',
    color: '#aaa',
    fontSize: '14px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
  },
  detailQuote: {
    fontSize: '13px',
    color: '#aaa',
    fontStyle: 'italic',
    margin: '0 0 8px',
    lineHeight: '1.5',
  },
  detailDesc: {
    fontSize: '13px',
    color: '#ccc',
    margin: '0 0 12px',
    lineHeight: '1.5',
  },
  startBtn: {
    width: '100%',
    background: 'linear-gradient(135deg, #e94560 0%, #c23152 100%)',
    border: 'none',
    borderRadius: '10px',
    padding: '12px',
    color: '#fff',
    fontSize: '15px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(233, 69, 96, 0.3)',
  },
}
