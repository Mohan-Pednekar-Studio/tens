// Earned effects are derived only from the registry and the current save.
import { ACHIEVEMENTS_FEATURE, ACHIEVEMENT_DEFINITIONS, ACHIEVEMENT_EFFECT_KINDS } from '../layers.js'

// Index once; rate getters run for every engine tick, including long offline replays.
const definitionsByKind = Object.create(null)
for (const def of ACHIEVEMENT_DEFINITIONS) {
  if (def.effect) (definitionsByKind[def.effect.kind] ??= []).push(def)
}

// Seeded Sprints and competitive runs use their isolated base effects.
export const getAchievementEffect = (state, kind) => {
  const { base, combine } = ACHIEVEMENT_EFFECT_KINDS[kind]
  if (!ACHIEVEMENTS_FEATURE.enabled || state?.runLevers) return base
  let value = base
  for (const def of definitionsByKind[kind] ?? []) {
    if (!state?.achievements?.earned?.[def.id]) continue
    if (combine === 'add') value += def.effect.value
    else if (combine === 'multiply') value *= def.effect.value
    else value = combine === 'min' ? Math.min(value, def.effect.value) : Math.max(value, def.effect.value)
  }
  return value
}

// The first tier already has its separate global level-base reward. Only
// tiers 02–10 earn an independent own-output credit.
export const getTierAchievementOutputMultiplier = (state, tierId) => {
  const kind = `${tierId}Output`
  return Object.hasOwn(ACHIEVEMENT_EFFECT_KINDS, kind) ? getAchievementEffect(state, kind) : 1
}

// Challenge milestone rewards change only the cadence of their own tier.
export const getTierAchievementDeliveryMultiplier = (state, tierId) => {
  if (!ACHIEVEMENTS_FEATURE.enabled || state?.runLevers) return 1
  switch (tierId) {
    case 'tier01': return getAchievementEffect(state, 'tier01Delivery')
    case 'tier05': return getAchievementEffect(state, 'tier05Delivery')
    case 'tier08': return getAchievementEffect(state, 'tier08Delivery')
    default: return 1
  }
}
