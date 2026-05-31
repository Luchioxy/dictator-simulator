import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { NationAttributes, NationAttributeKey } from '../types'

const initialAttributes: NationAttributes = {
  militaryLoyalty: 60,
  bureaucraticEfficiency: 50,
  secretPolice: 50,
  successorPrep: 30,
  publicSupport: 50,
  intellectuals: 50,
  religiousForces: 50,
  foreignCapital: 50,
  economy: 60,
  militaryStrength: 50,
  internationalPrestige: 50,
  informationControl: 50,
}

interface NationState {
  attributes: NationAttributes
  setAttribute: (key: NationAttributeKey, value: number) => void
  applyEffects: (effects: Partial<NationAttributes>) => void
  resetAttributes: (attrs?: Partial<NationAttributes>) => void
  getAttribute: (key: NationAttributeKey) => number
}

export const useNationStore = create<NationState>()(
  persist(
    (set, get) => ({
      attributes: { ...initialAttributes },

      setAttribute: (key, value) =>
        set((state) => ({
          attributes: {
            ...state.attributes,
            [key]: Math.max(0, Math.min(100, value)),
          },
        })),

      applyEffects: (effects) =>
        set((state) => {
          const newAttrs = { ...state.attributes }
          for (const [key, value] of Object.entries(effects)) {
            if (key in newAttrs && value !== undefined) {
              const attrKey = key as NationAttributeKey
              newAttrs[attrKey] = Math.max(0, Math.min(100, newAttrs[attrKey] + value))
            }
          }
          return { attributes: newAttrs }
        }),

      resetAttributes: (attrs) =>
        set({
          attributes: attrs
            ? { ...initialAttributes, ...attrs }
            : { ...initialAttributes },
        }),

      getAttribute: (key) => get().attributes[key],
    }),
    { name: 'nation-store' }
  )
)
