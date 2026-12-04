<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { footerNav, mainNav, type NavItem } from './nav'

const emit = defineEmits<{ navigate: [] }>()

const linkClass =
  'group flex h-9 items-center gap-3 rounded-control px-3 text-sm font-medium text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg pointer-coarse:h-11'
const activeClass = '!bg-primary-soft !text-primary-soft-fg'

function isExact(item: NavItem) {
  return item.to === '/'
}
</script>

<template>
  <nav class="flex h-full flex-col" aria-label="Điều hướng chính">
    <RouterLink to="/" class="flex h-14 shrink-0 items-center gap-2.5 px-4" @click="emit('navigate')">
      <span
        class="flex size-8 items-center justify-center rounded-control bg-primary text-sm font-bold text-primary-fg"
        aria-hidden="true"
        >B</span
      >
      <span class="text-base font-semibold tracking-tight text-fg">Barry PM</span>
    </RouterLink>

    <ul class="flex flex-1 flex-col gap-0.5 px-2 py-2">
      <li v-for="item in mainNav" :key="item.to">
        <RouterLink
          :to="item.to"
          :class="linkClass"
          :active-class="isExact(item) ? '' : activeClass"
          :exact-active-class="activeClass"
          @click="emit('navigate')"
        >
          <component :is="item.icon" class="size-[18px] shrink-0" aria-hidden="true" />
          {{ item.label }}
        </RouterLink>
      </li>
    </ul>

    <ul class="flex flex-col gap-0.5 border-t border-border px-2 py-2">
      <li v-for="item in footerNav" :key="item.to">
        <RouterLink :to="item.to" :class="linkClass" :active-class="activeClass" @click="emit('navigate')">
          <component :is="item.icon" class="size-[18px] shrink-0" aria-hidden="true" />
          {{ item.label }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
