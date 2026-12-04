<script setup lang="ts">
export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'

const props = withDefaults(defineProps<{ tone?: BadgeTone; dot?: boolean }>(), { tone: 'neutral' })

const tones: Record<BadgeTone, { box: string; dot: string }> = {
  neutral: { box: 'bg-surface-2 text-fg-muted', dot: 'bg-fg-subtle' },
  primary: { box: 'bg-primary-soft text-primary-soft-fg', dot: 'bg-primary' },
  success: { box: 'bg-success-soft text-success-soft-fg', dot: 'bg-success' },
  warning: { box: 'bg-accent-soft text-accent-soft-fg', dot: 'bg-accent' },
  danger: { box: 'bg-danger-soft text-danger-soft-fg', dot: 'bg-danger' },
  info: { box: 'bg-info-soft text-info-soft-fg', dot: 'bg-info' },
}
</script>

<template>
  <span
    :class="[
      'inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-2xs font-medium whitespace-nowrap',
      tones[props.tone].box,
    ]"
  >
    <span v-if="props.dot" :class="['size-1.5 rounded-full', tones[props.tone].dot]" aria-hidden="true" />
    <slot />
  </span>
</template>
