<script setup lang="ts">
import { TabsContent, TabsIndicator, TabsList, TabsRoot, TabsTrigger } from 'reka-ui'

const model = defineModel<string>()
defineProps<{ tabs: { value: string; label: string; count?: number }[] }>()
</script>

<template>
  <TabsRoot v-model="model">
    <TabsList class="relative flex gap-1 overflow-x-auto border-b border-border">
      <TabsTrigger
        v-for="t in tabs"
        :key="t.value"
        :value="t.value"
        class="flex h-10 shrink-0 cursor-pointer items-center gap-1.5 px-3 text-sm font-medium text-fg-muted transition-colors hover:text-fg data-[state=active]:text-fg"
      >
        {{ t.label }}
        <span v-if="t.count !== undefined" class="tabular rounded-full bg-surface-2 px-1.5 text-2xs text-fg-muted">{{
          t.count
        }}</span>
      </TabsTrigger>
      <TabsIndicator
        class="absolute bottom-0 left-0 h-0.5 w-(--reka-tabs-indicator-size) translate-x-(--reka-tabs-indicator-position) rounded-full bg-primary transition-[width,translate] duration-200"
      />
    </TabsList>
    <TabsContent v-for="t in tabs" :key="t.value" :value="t.value" class="pt-4 outline-none">
      <slot :name="t.value" />
    </TabsContent>
  </TabsRoot>
</template>
