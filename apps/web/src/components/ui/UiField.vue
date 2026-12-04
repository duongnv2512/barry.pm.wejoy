<script setup lang="ts">
// Label + control + help/error. Pass the control in the default slot and give it
// the `id` from the slot props so the label and messages are linked.
import { useId } from 'vue'

const props = defineProps<{ label: string; help?: string; error?: string; required?: boolean }>()
const id = useId()
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label :for="id" class="text-xs font-medium text-fg">
      {{ props.label }}<span v-if="props.required" class="text-danger" aria-hidden="true"> *</span>
    </label>
    <slot
      :id="id"
      :invalid="!!props.error"
      :described-by="props.error ? `${id}-err` : props.help ? `${id}-help` : undefined"
    />
    <p v-if="props.error" :id="`${id}-err`" class="text-2xs text-danger" role="alert">{{ props.error }}</p>
    <p v-else-if="props.help" :id="`${id}-help`" class="text-2xs text-fg-subtle">{{ props.help }}</p>
  </div>
</template>
