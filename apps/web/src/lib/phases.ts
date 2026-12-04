// Game lifecycle phases, in order.
export const PHASES = ['Ý tưởng', 'Prototype', 'Production', 'Soft launch', 'Live'] as const
export type Phase = (typeof PHASES)[number]
