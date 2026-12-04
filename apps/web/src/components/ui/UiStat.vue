<script setup lang="ts">
// KPI value. `delta` is a percentage; `goodWhen` says which direction is good
// (e.g. churn going down is good), so color never depends on sign alone.
import { computed } from 'vue'
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{ label: string; value: string; delta?: number; goodWhen?: 'up' | 'down'; hint?: string }>(),
  { goodWhen: 'up' },
)

const trend = computed(() => {
  if (props.delta === undefined) return null
  if (props.delta === 0) return { icon: Minus, cls: 'text-fg-muted', text: '0%' }
  const up = props.delta > 0
  const good = up === (props.goodWhen === 'up')
  return {
    icon: up ? ArrowUpRight : ArrowDownRight,
    cls: good ? 'text-success' : 'text-danger',
    text: `${up ? '+' : ''}${props.delta}%`,
  }
})
</script>

<template>
  <div class="min-w-0">
    <p class="truncate text-xs text-fg-muted">{{ props.label }}</p>
    <p class="tabular mt-1 text-xl font-semibold tracking-tight text-fg">{{ props.value }}</p>
    <p v-if="trend || props.hint" class="mt-1 flex items-center gap-1 text-2xs">
      <span v-if="trend" :class="['tabular inline-flex items-center font-medium', trend.cls]">
        <component :is="trend.icon" class="size-3.5" aria-hidden="true" />
        {{ trend.text }}
      </span>
      <span v-if="props.hint" class="text-fg-subtle">{{ props.hint }}</span>
    </p>
  </div>
</template>
