<script setup lang="ts">
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuRoot,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from 'reka-ui'
import type { Component } from 'vue'
import { Check } from 'lucide-vue-next'

export interface MenuItem {
  label: string
  icon?: Component
  danger?: boolean
  separatorBefore?: boolean
  /** Shows a check mark; use for single-choice menus (e.g. theme). */
  checked?: boolean
  onSelect?: () => void
}

defineProps<{ items: MenuItem[]; align?: 'start' | 'end' }>()
</script>

<template>
  <DropdownMenuRoot>
    <DropdownMenuTrigger as-child>
      <slot />
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent
        :align="align ?? 'end'"
        :side-offset="4"
        class="z-50 min-w-44 rounded-panel border border-border bg-surface p-1 shadow-pop"
      >
        <template v-for="item in items" :key="item.label">
          <DropdownMenuSeparator v-if="item.separatorBefore" class="my-1 h-px bg-border" />
          <DropdownMenuItem
            :class="[
              'flex h-8 cursor-pointer items-center gap-2 rounded-control px-2 text-sm outline-none select-none pointer-coarse:h-11',
              item.danger ? 'text-danger data-[highlighted]:bg-danger-soft' : 'text-fg data-[highlighted]:bg-surface-2',
            ]"
            @select="item.onSelect?.()"
          >
            <component :is="item.icon" v-if="item.icon" class="size-4 opacity-80" aria-hidden="true" />
            {{ item.label }}
            <Check v-if="item.checked" class="ml-auto size-4 text-primary" aria-label="Đang chọn" />
          </DropdownMenuItem>
        </template>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>
