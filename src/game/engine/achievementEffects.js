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
    else value = combine === 'min' ? Math.min(value, def.effect.value) : Math.max(value, def.effect.value)
  }
  return value
}
