<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { DialogContent, DialogOverlay, DialogPortal, DialogRoot, DialogTitle } from 'reka-ui'
import { Menu } from 'lucide-vue-next'
import SideNav from './SideNav.vue'
import ThemeToggle from './ThemeToggle.vue'
import UiBadge from '@/components/ui/UiBadge.vue'

const route = useRoute()
const title = computed(() => (route.meta.title as string) ?? 'Barry PM')
const drawer = ref(false)
</script>

<template>
  <div class="min-h-dvh lg:grid lg:grid-cols-[232px_1fr]">
    <a
      href="#main"
      class="sr-only z-50 rounded-control bg-primary px-3 py-2 text-primary-fg focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >Bỏ qua điều hướng</a
    >

    <!-- Desktop sidebar -->
    <aside class="sticky top-0 hidden h-dvh border-r border-border bg-surface lg:block">
      <SideNav />
    </aside>

    <!-- Mobile drawer -->
    <DialogRoot v-model:open="drawer">
      <DialogPortal>
        <DialogOverlay class="fixed inset-0 z-40 bg-overlay lg:hidden" />
        <DialogContent class="drawer fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] border-r border-border bg-surface lg:hidden">
          <DialogTitle class="sr-only">Điều hướng</DialogTitle>
          <SideNav @navigate="drawer = false" />
        </DialogContent>
      </DialogPortal>
    </DialogRoot>

    <div class="flex min-w-0 flex-col">
      <header
        class="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-bg/90 px-3 backdrop-blur sm:px-6"
      >
        <button
          type="button"
          aria-label="Mở điều hướng"
          class="inline-flex size-9 cursor-pointer items-center justify-center rounded-control text-fg-muted hover:bg-surface-2 hover:text-fg lg:hidden pointer-coarse:size-11"
          @click="drawer = true"
        >
          <Menu class="size-5" aria-hidden="true" />
        </button>
        <h1 class="min-w-0 truncate text-base font-semibold text-fg">{{ title }}</h1>
        <div class="ml-auto flex items-center gap-1.5">
          <span class="hidden sm:block"><UiBadge tone="neutral" dot>Agent chưa kết nối</UiBadge></span>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" class="mx-auto w-full max-w-[1280px] flex-1 px-3 py-5 sm:px-6 sm:py-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.drawer[data-state='open'] { animation: drawer-in 220ms var(--ease-out); }
.drawer[data-state='closed'] { animation: drawer-in 160ms var(--ease-out) reverse; }
@keyframes drawer-in { from { transform: translateX(-100%); } }
</style>
