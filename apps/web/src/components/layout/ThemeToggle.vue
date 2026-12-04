<script setup lang="ts">
import { computed } from 'vue'
import { Monitor, Moon, Sun } from 'lucide-vue-next'
import { useTheme, type ThemeMode } from '@/composables/useTheme'
import UiMenu, { type MenuItem } from '@/components/ui/UiMenu.vue'

const { mode, setMode } = useTheme()

const labels: Record<ThemeMode, string> = { system: 'Theo hệ thống', light: 'Sáng', dark: 'Tối' }
const icons = { system: Monitor, light: Sun, dark: Moon }

const items = computed<MenuItem[]>(() =>
  (Object.keys(labels) as ThemeMode[]).map((m) => ({
    label: labels[m],
    checked: mode.value === m,
    icon: icons[m],
    onSelect: () => setMode(m),
  })),
)
</script>

<template>
  <UiMenu :items="items">
    <button
      type="button"
      :aria-label="`Giao diện: ${labels[mode]}`"
      class="inline-flex size-9 cursor-pointer items-center justify-center rounded-control text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg pointer-coarse:size-11"
    >
      <component :is="icons[mode]" class="size-[18px]" aria-hidden="true" />
    </button>
  </UiMenu>
</template>
