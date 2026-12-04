<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from 'reka-ui'

const model = defineModel<boolean>()
defineProps<{ id?: string; label?: string }>()
</script>

<template>
  <SwitchRoot
    :id="id"
    v-model="model"
    :aria-label="label"
    class="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full bg-border-strong transition-colors duration-150 data-[state=checked]:bg-primary"
  >
    <SwitchThumb
      class="block size-4 translate-x-0.5 rounded-full bg-white shadow-sm transition-transform duration-150 data-[state=checked]:translate-x-[18px]"
    />
  </SwitchRoot>
</template>
