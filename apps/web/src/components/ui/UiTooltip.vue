<script setup lang="ts">
import { TooltipContent, TooltipPortal, TooltipRoot, TooltipTrigger } from 'reka-ui'

defineProps<{ content: string; side?: 'top' | 'right' | 'bottom' | 'left'; disabled?: boolean }>()
</script>

<template>
  <TooltipRoot :disabled="disabled" :delay-duration="300">
    <TooltipTrigger as-child>
      <slot />
    </TooltipTrigger>
    <TooltipPortal>
      <TooltipContent
        :side="side ?? 'bottom'"
        :side-offset="6"
        class="z-50 rounded-control bg-fg px-2 py-1 text-2xs font-medium text-bg shadow-pop"
      >
        {{ content }}
      </TooltipContent>
    </TooltipPortal>
  </TooltipRoot>
</template>
