import { computed, ref, watch } from 'vue'

export type ThemeMode = 'system' | 'light' | 'dark'

const STORAGE_KEY = 'barry-theme'
const media = window.matchMedia('(prefers-color-scheme: dark)')

const mode = ref<ThemeMode>((localStorage.getItem(STORAGE_KEY) as ThemeMode) || 'system')
const systemDark = ref(media.matches)
media.addEventListener('change', (e) => (systemDark.value = e.matches))

const isDark = computed(() => (mode.value === 'system' ? systemDark.value : mode.value === 'dark'))

function apply(dark: boolean, animate: boolean) {
  const root = document.documentElement
  if (animate) {
    root.classList.add('theme-transition')
    window.setTimeout(() => root.classList.remove('theme-transition'), 220)
  }
  root.classList.toggle('dark', dark)
}

apply(isDark.value, false)
watch(isDark, (d) => apply(d, true))
watch(mode, (m) => localStorage.setItem(STORAGE_KEY, m))

export function useTheme() {
  const order: ThemeMode[] = ['system', 'light', 'dark']
  return {
    mode,
    isDark,
    setMode: (m: ThemeMode) => (mode.value = m),
    cycle: () => (mode.value = order[(order.indexOf(mode.value) + 1) % order.length]),
  }
}
