<script setup lang="ts">
// Signature element: where a game sits in its lifecycle.
// Done phases are filled, the current one is filled + labelled, upcoming are outlined.
import { computed } from 'vue'
import { PHASES, type Phase } from '@/lib/phases'

const props = withDefaults(defineProps<{ phase: Phase; compact?: boolean; blocked?: boolean }>(), {
  compact: false,
})

const current = computed(() => PHASES.indexOf(props.phase))
</script>

<template>
  <div
    role="img"
    :aria-label="`Giai đoạn ${current + 1}/${PHASES.length}: ${props.phase}${props.blocked ? ', đang bị chặn' : ''}`"
  >
    <div class="flex gap-1">
      <span
        v-for="(p, i) in PHASES"
        :key="p"
        :class="[
          'rounded-full',
          props.compact ? 'h-1.5 flex-1' : 'h-2 flex-1',
          i < current && 'bg-primary/45',
          i === current && (props.blocked ? 'bg-accent' : 'bg-primary'),
          i > current && 'bg-surface-2 ring-1 ring-border ring-inset',
        ]"
      />
    </div>
    <div v-if="!props.compact" class="mt-1.5 flex justify-between text-2xs">
      <span :class="props.blocked ? 'font-medium text-accent-soft-fg' : 'font-medium text-primary-soft-fg'">
        {{ props.phase }}<template v-if="props.blocked"> · đang chặn</template>
      </span>
      <span class="tabular text-fg-subtle">{{ current + 1 }}/{{ PHASES.length }}</span>
    </div>
  </div>
</template>
