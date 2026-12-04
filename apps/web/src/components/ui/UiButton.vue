<script setup lang="ts">
import { Loader2 } from 'lucide-vue-next'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const props = withDefaults(
  defineProps<{
    variant?: Variant
    size?: Size
    loading?: boolean
    disabled?: boolean
    block?: boolean
    as?: string | object
    type?: 'button' | 'submit' | 'reset'
  }>(),
  { variant: 'secondary', size: 'md', as: 'button', type: 'button' },
)

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-primary-fg hover:bg-primary-hover',
  secondary: 'bg-surface text-fg border border-border-strong hover:bg-surface-2',
  ghost: 'text-fg-muted hover:bg-surface-2 hover:text-fg',
  danger: 'bg-danger text-white hover:bg-danger-hover dark:text-[#1a0b0a]',
}
const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-9 px-3.5 text-sm gap-2',
  lg: 'h-11 px-5 text-base gap-2',
}
</script>

<template>
  <component
    :is="props.as"
    :type="props.as === 'button' ? props.type : undefined"
    :disabled="props.as === 'button' ? props.disabled || props.loading : undefined"
    :aria-busy="props.loading || undefined"
    :class="[
      'inline-flex shrink-0 items-center justify-center rounded-control font-medium whitespace-nowrap select-none',
      'cursor-pointer transition-colors duration-150 pointer-coarse:min-h-11',
      'disabled:cursor-not-allowed disabled:opacity-50',
      variants[props.variant],
      sizes[props.size],
      props.block && 'w-full',
    ]"
  >
    <Loader2 v-if="props.loading" class="size-4 animate-spin" aria-hidden="true" />
    <slot />
  </component>
</template>
