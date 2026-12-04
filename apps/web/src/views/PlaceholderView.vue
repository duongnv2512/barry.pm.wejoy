<script setup lang="ts">
import { Hammer } from 'lucide-vue-next'
import { RouterLink, useRoute } from 'vue-router'
import UiPanel from '@/components/ui/UiPanel.vue'
import UiEmpty from '@/components/ui/UiEmpty.vue'
import UiButton from '@/components/ui/UiButton.vue'

const route = useRoute()
</script>

<template>
  <UiPanel>
    <UiEmpty
      :icon="Hammer"
      :title="`${route.meta.title} chưa có`"
      :description="`Màn hình này làm ở phase ${route.meta.phase}. Xem lộ trình trong docs/PLAN.md.`"
    >
      <UiButton :as="RouterLink" to="/">Về Tổng quan</UiButton>
    </UiEmpty>
  </UiPanel>
</template>
