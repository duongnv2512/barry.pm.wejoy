<script setup lang="ts">
import { FileSearch, Plus } from 'lucide-vue-next'
import UiPanel from '@/components/ui/UiPanel.vue'
import UiStat from '@/components/ui/UiStat.vue'
import UiBadge from '@/components/ui/UiBadge.vue'
import UiButton from '@/components/ui/UiButton.vue'
import UiPhaseTrack from '@/components/ui/UiPhaseTrack.vue'
import UiProgress from '@/components/ui/UiProgress.vue'
import { sampleProjects, sampleUpdates } from '@/lib/sample'
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <p class="text-sm text-fg-muted">4 dự án · cập nhật 2 giờ trước</p>
      <div class="flex gap-2">
        <UiButton size="sm"><FileSearch class="size-4" aria-hidden="true" />Chạy REA</UiButton>
        <UiButton size="sm" variant="primary"><Plus class="size-4" aria-hidden="true" />Thêm dự án</UiButton>
      </div>
    </div>

    <!-- KPI strip: one panel, divided cells, not four floating cards -->
    <section
      aria-label="Chỉ số chính"
      class="grid grid-cols-2 divide-border rounded-panel border border-border bg-surface md:grid-cols-4 md:divide-x [&>*]:p-4 max-md:[&>*:nth-child(-n+2)]:border-b max-md:[&>*:nth-child(odd)]:border-r max-md:[&>*]:border-border"
    >
      <UiStat label="Dự án đang chạy" value="4" hint="1 live, 1 soft launch" />
      <UiStat label="DAU (tổng)" value="128.400" :delta="4.2" hint="so với tuần trước" />
      <UiStat label="Doanh thu 7 ngày" value="$18.920" :delta="-1.8" hint="so với tuần trước" />
      <UiStat label="Việc đang chặn" value="3" :delta="50" good-when="down" hint="so với tuần trước" />
    </section>

    <div class="grid gap-5 xl:grid-cols-[1fr_340px]">
      <UiPanel title="Dự án" description="Sắp theo cập nhật mới nhất" :padded="false">
        <template #actions><UiButton size="sm" variant="ghost">Xem tất cả</UiButton></template>
        <ul class="divide-y divide-border">
          <li
            v-for="p in sampleProjects"
            :key="p.id"
            class="grid cursor-pointer grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3 transition-colors hover:bg-surface-2 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.6fr)_88px_110px]"
          >
            <div class="min-w-0">
              <p class="truncate text-sm font-semibold text-fg">{{ p.name }}</p>
              <p class="truncate text-xs text-fg-muted">{{ p.genre }} · {{ p.owner }}</p>
            </div>
            <UiBadge :tone="p.status.tone" dot class="justify-self-end md:order-last">{{ p.status.label }}</UiBadge>
            <UiPhaseTrack :phase="p.phase" :blocked="p.blocked" class="col-span-2 md:col-span-1" />
            <div class="hidden text-right md:block">
              <p class="tabular text-sm font-semibold text-fg">{{ p.kpi.value }}</p>
              <p class="text-2xs text-fg-subtle">{{ p.kpi.label }}</p>
            </div>
          </li>
        </ul>
      </UiPanel>

      <div class="flex flex-col gap-5">
        <UiPanel title="Cập nhật mới" :padded="false">
          <ol class="divide-y divide-border">
            <li v-for="u in sampleUpdates" :key="u.text" class="flex gap-3 px-4 py-3">
              <span
                :class="[
                  'mt-1.5 size-2 shrink-0 rounded-full',
                  { success: 'bg-success', warning: 'bg-accent', danger: 'bg-danger' }[u.tone as 'success'],
                ]"
                aria-hidden="true"
              />
              <div class="min-w-0">
                <p class="text-xs text-fg-muted">
                  <span class="font-semibold text-fg">{{ u.project }}</span> · {{ u.time }}
                </p>
                <p class="mt-0.5 text-sm text-fg">{{ u.text }}</p>
              </div>
            </li>
          </ol>
        </UiPanel>

        <UiPanel title="Job đang chạy">
          <div class="flex flex-col gap-4">
            <UiProgress label="REA · Mèo Mướp 2.1.0.apk" :value="64" />
            <UiProgress label="Gen ảnh · icon sự kiện Tết" />
          </div>
        </UiPanel>
      </div>
    </div>

    <p class="text-2xs text-fg-subtle">Dữ liệu mẫu để duyệt bố cục. Phase 2 sẽ nối dữ liệu thật.</p>
  </div>
</template>
