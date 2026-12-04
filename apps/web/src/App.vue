<script setup lang="ts">
// Phase 0 placeholder: confirms the SPA and /api are wired.
// Real layout and design system come in Phase 1.
import { onMounted, ref } from 'vue'

const api = ref<'đang kiểm tra' | 'ok' | 'lỗi'>('đang kiểm tra')

onMounted(async () => {
  try {
    const r = await fetch('/api/health')
    api.value = r.ok ? 'ok' : 'lỗi'
  } catch {
    api.value = 'lỗi'
  }
})
</script>

<template>
  <main class="mx-auto max-w-xl p-8">
    <h1 class="text-2xl font-semibold">Barry PM</h1>
    <p class="mt-2">Khung dự án đã chạy. API: {{ api }}</p>
  </main>
</template>
