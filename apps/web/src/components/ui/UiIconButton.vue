<script setup lang="ts">
// Icon-only button. `label` is required: it becomes aria-label and the tooltip text.
import UiTooltip from './UiTooltip.vue'

const props = withDefaults(
  defineProps<{ label: string; size?: 'sm' | 'md'; variant?: 'ghost' | 'secondary'; tooltip?: boolean }>(),
  { size: 'md', variant: 'ghost', tooltip: true },
)
</script>

<template>
  <UiTooltip :content="props.label" :disabled="!props.tooltip">
    <button
      type="button"
      :aria-label="props.label"
      :class="[
        'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control transition-colors duration-150',
        'pointer-coarse:size-11 disabled:cursor-not-allowed disabled:opacity-50',
        props.size === 'sm' ? 'size-8' : 'size-9',
        props.variant === 'ghost'
          ? 'text-fg-muted hover:bg-surface-2 hover:text-fg'
          : 'border border-border-strong bg-surface text-fg hover:bg-surface-2',
      ]"
    >
      <slot />
    </button>
  </UiTooltip>
</template>
