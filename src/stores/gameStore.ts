import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { GamePhase, Character, Advisor, EventHistoryEntry, EndingType, Skill } from '../types'
import { useNationStore } from './nationStore'

// 28个人物数据
import stalinData from '../data/characters/stalin.json'
import titoData from '../data/characters/tito.json'
import ceausescuData from '../data/characters/ceausescu.json'
import salazarData from '../data/characters/salazar.json'
import mussoliniData from '../data/characters/mussolini.json'
import hitlerData from '../data/characters/hitler.json'
import francoData from '../data/characters/franco.json'
import parkData from '../data/characters/park.json'
import chunData from '../data/characters/chun.json'
import marcosData from '../data/characters/marcos.json'
import suhartoData from '../data/characters/suharto.json'
import polpotData from '../data/characters/polpot.json'
import saddamData from '../data/characters/saddam.json'
import gaddafiData from '../data/characters/gaddafi.json'
import assadData from '../data/characters/assad.json'
import shahData from '../data/characters/shah.json'
import mubarakData from '../data/characters/mubarak.json'
import mobutuData from '../data/characters/mobutu.json'
import mugabeData from '../data/characters/mugabe.json'
import aminData from '../data/characters/amin.json'
import bokassaData from '../data/characters/bokassa.json'
import mengistuData from '../data/characters/mengistu.json'
import pinochetData from '../data/characters/pinochet.json'
import castroData from '../data/characters/castro.json'
import trujilloData from '../data/characters/trujillo.json'
import stroessnerData from '../data/characters/stroessner.json'
import leekuanyewData from '../data/characters/leekuanyew.json'
import rooseveltData from '../data/characters/roosevelt.json'

const characterMap: Record<string, Character> = {
  stalin: stalinData as unknown as Character,
  tito: titoData as unknown as Character,
  ceausescu: ceausescuData as unknown as Character,
  salazar: salazarData as unknown as Character,
  mussolini: mussoliniData as unknown as Character,
  hitler: hitlerData as unknown as Character,
  franco: francoData as unknown as Character,
  park: parkData as unknown as Character,
  chun: chunData as unknown as Character,
  marcos: marcosData as unknown as Character,
  suharto: suhartoData as unknown as Character,
  polpot: polpotData as unknown as Character,
  saddam: saddamData as unknown as Character,
  gaddafi: gaddafiData as unknown as Character,
  assad: assadData as unknown as Character,
  shah: shahData as unknown as Character,
  mubarak: mubarakData as unknown as Character,
  mobutu: mobutuData as unknown as Character,
  mugabe: mugabeData as unknown as Character,
  amin: aminData as unknown as Character,
  bokassa: bokassaData as unknown as Character,
  mengistu: mengistuData as unknown as Character,
  pinochet: pinochetData as unknown as Character,
  castro: castroData as unknown as Character,
  trujillo: trujilloData as unknown as Character,
  stroessner: stroessnerData as unknown as Character,
  leekuanyew: leekuanyewData as unknown as Character,
  roosevelt: rooseveltData as unknown as Character,
}

const defaultAdvisors: Advisor[] = [
  { id: 'adv_defense', name: '张将军', role: '国防部长', loyalty: 70, honesty: 60, competence: 75, isAlive: true },
  { id: 'adv_finance', name: '李部长', role: '财政部长', loyalty: 65, honesty: 70, competence: 80, isAlive: true },
  { id: 'adv_foreign', name: '王大使', role: '外交部长', loyalty: 60, honesty: 65, competence: 70, isAlive: true },
  { id: 'adv_police', name: '赵局长', role: '秘密警察负责人', loyalty: 75, honesty: 40, competence: 85, isAlive: true },
  { id: 'adv_propaganda', name: '刘主任', role: '宣传部长', loyalty: 70, honesty: 50, competence: 65, isAlive: true },
  { id: 'adv_chief', name: '陈幕僚', role: '总统府幕僚长', loyalty: 65, honesty: 60, competence: 70, isAlive: true },
]

interface GameState {
  phase: GamePhase
  currentRound: number
  currentReign: number
  totalReigns: number
  selectedCharacter: Character | null
  advisors: Advisor[]
  eventHistory: EventHistoryEntry[]
  isGameOver: boolean
  endingType: EndingType | null
  skillCooldowns: Record<string, number> // skillId -> remaining cooldown

  setPhase: (phase: GamePhase) => void
  selectCharacter: (id: string) => void
  nextRound: () => void
  addEventHistory: (entry: EventHistoryEntry) => void
  removeAdvisor: (id: string) => void
  triggerEnding: (type: EndingType) => void
  resetGame: () => void
  getCharacters: () => Character[]
  useSkill: (skillId: string) => boolean
  tickCooldowns: () => void
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      phase: 'home',
      currentRound: 1,
      currentReign: 1,
      totalReigns: 3,
      selectedCharacter: null,
      advisors: [...defaultAdvisors],
      eventHistory: [],
      isGameOver: false,
      endingType: null,
      skillCooldowns: {},

      setPhase: (phase) => set({ phase }),

      selectCharacter: (id) => {
        const char = characterMap[id]
        if (char) {
          const cooldowns: Record<string, number> = {}
          char.skills.forEach((s: Skill) => { cooldowns[s.id] = 0 })
          set({
            selectedCharacter: char,
            skillCooldowns: cooldowns,
            phase: 'playing',
            currentRound: 1,
            currentReign: 1,
            advisors: [...defaultAdvisors],
            eventHistory: [],
            isGameOver: false,
            endingType: null,
          })
        }
      },

      nextRound: () =>
        set((state) => {
          const newRound = state.currentRound + 1
          // 执政期 = 回合数（短剧本模式，不再分段）
          return { currentRound: newRound, currentReign: newRound }
        }),

      addEventHistory: (entry) =>
        set((state) => ({
          eventHistory: [...state.eventHistory, entry],
        })),

      removeAdvisor: (id) =>
        set((state) => ({
          advisors: state.advisors.map((a) =>
            a.id === id ? { ...a, isAlive: false } : a
          ),
        })),

      triggerEnding: (type) =>
        set({ isGameOver: true, endingType: type, phase: 'ending' }),

      resetGame: () =>
        set({
          phase: 'home',
          currentRound: 1,
          currentReign: 1,
          selectedCharacter: null,
          advisors: [...defaultAdvisors],
          eventHistory: [],
          isGameOver: false,
          endingType: null,
          skillCooldowns: {},
        }),

      getCharacters: () => Object.values(characterMap),

      useSkill: (skillId) => {
        const { selectedCharacter, skillCooldowns } = get()
        if (!selectedCharacter) return false

        const skill = selectedCharacter.skills.find((s) => s.id === skillId)
        if (!skill) return false

        const cooldown = skillCooldowns[skillId] ?? 0
        if (skill.isOneTime && cooldown === -1) return false
        if (cooldown > 0) return false

        // 应用效果
        const { applyEffects } = useNationStore.getState()
        applyEffects(skill.effects)
        if (skill.costEffects) applyEffects(skill.costEffects)

        // 更新冷却
        set((state) => ({
          skillCooldowns: {
            ...state.skillCooldowns,
            [skillId]: skill.isOneTime ? -1 : skill.cooldown,
          },
        }))

        return true
      },

      tickCooldowns: () =>
        set((state) => {
          const newCooldowns = { ...state.skillCooldowns }
          for (const [id, val] of Object.entries(newCooldowns)) {
            if (val > 0) newCooldowns[id] = val - 1
          }
          return { skillCooldowns: newCooldowns }
        }),
    }),
    { name: 'game-store' }
  )
)
