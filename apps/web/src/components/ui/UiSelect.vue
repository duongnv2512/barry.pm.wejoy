<script setup lang="ts">
import {
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from 'reka-ui'
import { Check, ChevronDown } from 'lucide-vue-next'

const model = defineModel<string>()
defineProps<{ options: { value: string; label: string }[]; placeholder?: string; id?: string; invalid?: boolean }>()
</script>

<template>
  <SelectRoot v-model="model">
    <SelectTrigger
      :id="id"
      :aria-invalid="invalid || undefined"
      :class="[
        'inline-flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-control border bg-surface px-3 text-base text-fg sm:text-sm',
        'pointer-coarse:h-11 data-[placeholder]:text-fg-subtle outline-none focus:border-primary focus:ring-2 focus:ring-primary/25',
        invalid ? 'border-danger' : 'border-border-strong',
      ]"
    >
      <SelectValue :placeholder="placeholder ?? 'Chọn…'" />
      <ChevronDown class="size-4 text-fg-subtle" aria-hidden="true" />
    </SelectTrigger>
    <SelectPortal>
      <SelectContent
        position="popper"
        :side-offset="4"
        class="z-50 max-h-72 min-w-(--reka-select-trigger-width) overflow-hidden rounded-panel border border-border bg-surface shadow-pop"
      >
        <SelectViewport class="p-1">
          <SelectItem
            v-for="o in options"
            :key="o.value"
            :value="o.value"
            class="relative flex h-8 cursor-pointer items-center rounded-control pr-2 pl-7 text-sm text-fg outline-none select-none data-[highlighted]:bg-surface-2 pointer-coarse:h-11"
          >
            <SelectItemIndicator class="absolute left-2 inline-flex">
              <Check class="size-4 text-primary" aria-hidden="true" />
            </SelectItemIndicator>
            <SelectItemText>{{ o.label }}</SelectItemText>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
