<script setup lang="ts">
// The one block container. Title + optional description + actions slot; body below.
const props = withDefaults(
  defineProps<{ title?: string; description?: string; padded?: boolean }>(),
  { padded: true },
)
</script>

<template>
  <section class="rounded-panel border border-border bg-surface">
    <header
      v-if="props.title || $slots.actions"
      class="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 border-b border-border px-4 py-3"
    >
      <div class="min-w-0">
        <h2 class="text-sm font-semibold text-fg">{{ props.title }}</h2>
        <p v-if="props.description" class="mt-0.5 text-xs text-fg-muted">{{ props.description }}</p>
      </div>
      <div v-if="$slots.actions" class="flex items-center gap-2">
        <slot name="actions" />
      </div>
    </header>
    <div :class="props.padded && 'p-4'">
      <slot />
    </div>
  </section>
</template>
