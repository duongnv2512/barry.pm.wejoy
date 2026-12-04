<script setup lang="ts">
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from 'reka-ui'
import { X } from 'lucide-vue-next'

const open = defineModel<boolean>('open')
defineProps<{ title: string; description?: string; size?: 'sm' | 'md' | 'lg' }>()
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger v-if="$slots.trigger" as-child>
      <slot name="trigger" />
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay class="dialog-overlay fixed inset-0 z-40 bg-overlay" />
      <DialogContent
        :class="[
          'dialog-content fixed z-50 flex max-h-[90dvh] flex-col border border-border bg-surface shadow-pop',
          'inset-x-0 bottom-0 rounded-t-dialog sm:inset-auto sm:top-1/2 sm:left-1/2 sm:w-[calc(100vw-2rem)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-dialog',
          size === 'lg' ? 'sm:max-w-2xl' : size === 'sm' ? 'sm:max-w-sm' : 'sm:max-w-lg',
        ]"
      >
        <header class="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div>
            <DialogTitle class="text-base font-semibold text-fg">{{ title }}</DialogTitle>
            <DialogDescription v-if="description" class="mt-1 text-xs text-fg-muted">{{ description }}</DialogDescription>
          </div>
          <DialogClose
            aria-label="Đóng"
            class="-mr-1 inline-flex size-8 cursor-pointer items-center justify-center rounded-control text-fg-muted hover:bg-surface-2 hover:text-fg pointer-coarse:size-11"
          >
            <X class="size-4" aria-hidden="true" />
          </DialogClose>
        </header>
        <div class="overflow-y-auto px-5 py-4"><slot /></div>
        <footer v-if="$slots.footer" class="flex flex-wrap justify-end gap-2 border-t border-border px-5 py-3">
          <slot name="footer" />
        </footer>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

<style scoped>
.dialog-overlay[data-state='open'] { animation: fade-in 160ms var(--ease-out); }
.dialog-overlay[data-state='closed'] { animation: fade-in 120ms var(--ease-out) reverse; }
.dialog-content[data-state='open'] { animation: pop-in 200ms var(--ease-out); }
.dialog-content[data-state='closed'] { animation: pop-in 120ms var(--ease-out) reverse; }
@keyframes fade-in { from { opacity: 0; } }
@keyframes pop-in { from { opacity: 0; transform: translateY(8px); } }
@media (min-width: 640px) {
  @keyframes pop-in { from { opacity: 0; transform: translate(-50%, calc(-50% + 6px)) scale(0.98); } }
}
</style>
