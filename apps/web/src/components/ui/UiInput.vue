<script setup lang="ts">
import { computed } from 'vue'

const model = defineModel<string>()
const props = defineProps<{ invalid?: boolean; multiline?: boolean; rows?: number }>()

// Native v-model needs a real <input>/<textarea> tag, so both branches share one class list.
const cls = computed(() => [
  'w-full rounded-control border bg-surface px-3 text-base text-fg placeholder:text-fg-subtle sm:text-sm',
  'transition-colors duration-150 outline-none',
  'focus:border-primary focus:ring-2 focus:ring-primary/25',
  'disabled:cursor-not-allowed disabled:bg-surface-2 disabled:opacity-70',
  props.multiline ? 'min-h-24 resize-y py-2' : 'h-9 pointer-coarse:h-11',
  props.invalid ? 'border-danger focus:border-danger focus:ring-danger/25' : 'border-border-strong',
])
</script>

<template>
  <textarea v-if="props.multiline" v-model="model" :rows="props.rows ?? 4" :aria-invalid="props.invalid || undefined" :class="cls" />
  <input v-else v-model="model" :aria-invalid="props.invalid || undefined" :class="cls" />
</template>
