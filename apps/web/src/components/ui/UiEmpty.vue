<script setup lang="ts">
// Empty state: says what is missing and offers the next action.
import type { Component } from 'vue'

defineProps<{ title: string; description?: string; icon?: Component }>()
</script>

<template>
  <div class="flex flex-col items-center px-6 py-10 text-center">
    <div v-if="icon" class="mb-3 flex size-10 items-center justify-center rounded-panel bg-surface-2 text-fg-muted">
      <component :is="icon" class="size-5" aria-hidden="true" />
    </div>
    <p class="text-sm font-semibold text-fg">{{ title }}</p>
    <p v-if="description" class="mt-1 max-w-sm text-xs text-fg-muted">{{ description }}</p>
    <div v-if="$slots.default" class="mt-4"><slot /></div>
  </div>
</template>
