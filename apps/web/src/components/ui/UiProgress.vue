<script setup lang="ts">
// Determinate progress for jobs (REA, image gen). Omit `value` for indeterminate.
import { ProgressIndicator, ProgressRoot } from 'reka-ui'

const props = defineProps<{ value?: number; label: string; tone?: 'primary' | 'danger' }>()
</script>

<template>
  <div>
    <div class="mb-1 flex justify-between text-2xs">
      <span class="text-fg-muted">{{ props.label }}</span>
      <span v-if="props.value !== undefined" class="tabular font-medium text-fg">{{ props.value }}%</span>
    </div>
    <ProgressRoot
      :model-value="props.value ?? null"
      :aria-label="props.label"
      class="relative h-1.5 overflow-hidden rounded-full bg-surface-2"
    >
      <ProgressIndicator
        :class="[
          'h-full rounded-full transition-[width] duration-300',
          props.tone === 'danger' ? 'bg-danger' : 'bg-primary',
          props.value === undefined && 'progress-indeterminate w-1/3',
        ]"
        :style="props.value !== undefined ? { width: `${props.value}%` } : undefined"
      />
    </ProgressRoot>
  </div>
</template>

<style scoped>
.progress-indeterminate { animation: slide 1.2s var(--ease-out) infinite; }
@keyframes slide { from { transform: translateX(-100%); } to { transform: translateX(300%); } }
</style>
