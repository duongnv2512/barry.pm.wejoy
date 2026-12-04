<script setup lang="ts">
import { SearchX } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import UiPanel from '@/components/ui/UiPanel.vue'
import UiEmpty from '@/components/ui/UiEmpty.vue'
import UiButton from '@/components/ui/UiButton.vue'
</script>

<template>
  <UiPanel>
    <UiEmpty :icon="SearchX" title="Không có trang này" description="Đường dẫn sai hoặc trang đã bị đổi tên.">
      <UiButton :as="RouterLink" to="/" variant="primary">Về Tổng quan</UiButton>
    </UiEmpty>
  </UiPanel>
</template>
