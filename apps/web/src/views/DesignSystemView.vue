<script setup lang="ts">
import { ref } from 'vue'
import { Copy, FolderPlus, MoreHorizontal, Pencil, Plus, Trash2, Upload } from 'lucide-vue-next'
import UiPanel from '@/components/ui/UiPanel.vue'
import UiButton from '@/components/ui/UiButton.vue'
import UiIconButton from '@/components/ui/UiIconButton.vue'
import UiBadge from '@/components/ui/UiBadge.vue'
import UiField from '@/components/ui/UiField.vue'
import UiInput from '@/components/ui/UiInput.vue'
import UiSelect from '@/components/ui/UiSelect.vue'
import UiSwitch from '@/components/ui/UiSwitch.vue'
import UiTabs from '@/components/ui/UiTabs.vue'
import UiDialog from '@/components/ui/UiDialog.vue'
import UiMenu, { type MenuItem } from '@/components/ui/UiMenu.vue'
import UiStat from '@/components/ui/UiStat.vue'
import UiPhaseTrack from '@/components/ui/UiPhaseTrack.vue'
import UiProgress from '@/components/ui/UiProgress.vue'
import UiEmpty from '@/components/ui/UiEmpty.vue'
import UiSkeleton from '@/components/ui/UiSkeleton.vue'
import { PHASES } from '@/lib/phases'

const colors = [
  { group: 'Nền & chữ', items: ['bg', 'surface', 'surface-2', 'border', 'border-strong', 'fg', 'fg-muted', 'fg-subtle'] },
  { group: 'Thương hiệu', items: ['primary', 'primary-soft', 'accent', 'accent-soft'] },
  { group: 'Trạng thái', items: ['success', 'success-soft', 'danger', 'danger-soft', 'info', 'info-soft'] },
]

const typeScale = [
  { cls: 'text-2xl font-semibold tracking-tight', name: '2xl · 32/40 · Tiêu đề trang lớn' },
  { cls: 'text-xl font-semibold tracking-tight', name: 'xl · 24/32 · Số KPI' },
  { cls: 'text-lg font-semibold', name: 'lg · 20/28 · Tiêu đề khối lớn' },
  { cls: 'text-base font-semibold', name: 'base · 16/24 · Tiêu đề màn hình' },
  { cls: 'text-sm', name: 'sm · 14/22 · Nội dung chính' },
  { cls: 'text-xs text-fg-muted', name: 'xs · 13/18 · Mô tả, nhãn' },
  { cls: 'text-2xs text-fg-subtle', name: '2xs · 12/16 · Chú thích, badge' },
]

const name = ref('')
const genre = ref<string>()
const notify = ref(true)
const tab = ref('overview')
const dialog = ref(false)
const loading = ref(false)

const menu: MenuItem[] = [
  { label: 'Sửa', icon: Pencil },
  { label: 'Nhân bản', icon: Copy },
  { label: 'Xoá dự án', icon: Trash2, danger: true, separatorBefore: true },
]

function fakeSave() {
  loading.value = true
  setTimeout(() => (loading.value = false), 1200)
}
</script>

<template>
  <div class="flex flex-col gap-5">
    <p class="max-w-2xl text-sm text-fg-muted">
      Mọi màn hình chỉ dùng các token và component dưới đây. Đổi giao diện sáng/tối bằng nút góc trên để kiểm tra.
    </p>

    <UiPanel title="Màu" description="Dùng theo vai trò, không dùng mã hex trực tiếp trong component">
      <div class="flex flex-col gap-5">
        <div v-for="g in colors" :key="g.group">
          <p class="mb-2 text-xs font-medium text-fg-muted">{{ g.group }}</p>
          <div class="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            <div v-for="c in g.items" :key="c" class="overflow-hidden rounded-control border border-border">
              <div class="h-12" :style="{ background: `var(--${c})` }" />
              <p class="truncate px-2 py-1.5 text-2xs font-medium text-fg">{{ c }}</p>
            </div>
          </div>
        </div>
      </div>
    </UiPanel>

    <div class="grid gap-5 lg:grid-cols-2">
      <UiPanel title="Chữ" description="Be Vietnam Pro · số dùng tabular">
        <ul class="flex flex-col gap-3">
          <li v-for="t in typeScale" :key="t.name">
            <p :class="t.cls">Dự án Bánh Bao đạt 41,2% D1</p>
            <p class="text-2xs text-fg-subtle">{{ t.name }}</p>
          </li>
        </ul>
      </UiPanel>

      <UiPanel title="Nút" description="Mỗi khu vực chỉ có một nút primary">
        <div class="flex flex-col gap-4">
          <div class="flex flex-wrap items-center gap-2">
            <UiButton variant="primary"><Plus class="size-4" aria-hidden="true" />Thêm dự án</UiButton>
            <UiButton><Upload class="size-4" aria-hidden="true" />Tải APK</UiButton>
            <UiButton variant="ghost">Huỷ</UiButton>
            <UiButton variant="danger">Xoá</UiButton>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <UiButton variant="primary" size="sm">Nhỏ</UiButton>
            <UiButton variant="primary">Vừa</UiButton>
            <UiButton variant="primary" size="lg">Lớn</UiButton>
            <UiButton variant="primary" :loading="loading" @click="fakeSave">Lưu thay đổi</UiButton>
            <UiButton disabled>Không khả dụng</UiButton>
          </div>
          <div class="flex items-center gap-1">
            <UiIconButton label="Thêm thư mục"><FolderPlus class="size-[18px]" aria-hidden="true" /></UiIconButton>
            <UiIconButton label="Sửa" variant="secondary"><Pencil class="size-[18px]" aria-hidden="true" /></UiIconButton>
            <UiMenu :items="menu">
              <button
                type="button"
                aria-label="Thêm thao tác"
                class="inline-flex size-9 cursor-pointer items-center justify-center rounded-control text-fg-muted hover:bg-surface-2 hover:text-fg"
              >
                <MoreHorizontal class="size-[18px]" aria-hidden="true" />
              </button>
            </UiMenu>
          </div>
        </div>
      </UiPanel>
    </div>

    <div class="grid gap-5 lg:grid-cols-2">
      <UiPanel title="Form" description="Nhãn luôn hiện, lỗi nằm ngay dưới ô">
        <div class="grid gap-4 sm:grid-cols-2">
          <UiField v-slot="{ id, describedBy }" label="Tên dự án" required help="Tên nội bộ, không cần trùng tên store.">
            <UiInput :id="id" v-model="name" :aria-describedby="describedBy" placeholder="Bánh Bao" />
          </UiField>
          <UiField v-slot="{ id }" label="Thể loại">
            <UiSelect
              :id="id"
              v-model="genre"
              :options="[
                { value: 'merge', label: 'Merge' },
                { value: 'puzzle', label: 'Puzzle' },
                { value: 'idle', label: 'Idle' },
              ]"
            />
          </UiField>
          <UiField v-slot="{ id, invalid, describedBy }" label="Package name" error="Sai định dạng. Ví dụ: com.wejoy.banhbao">
            <UiInput :id="id" :invalid="invalid" :aria-describedby="describedBy" model-value="banh bao" />
          </UiField>
          <div class="flex items-center justify-between gap-3 rounded-control border border-border px-3 py-2 sm:self-end">
            <label for="ds-notify" class="text-sm text-fg">Báo khi job xong</label>
            <UiSwitch id="ds-notify" v-model="notify" />
          </div>
          <UiField v-slot="{ id }" label="Ghi chú" class="sm:col-span-2">
            <UiInput :id="id" multiline placeholder="Mục tiêu sprint, rủi ro…" />
          </UiField>
        </div>
      </UiPanel>

      <UiPanel title="Tabs, dialog">
        <UiTabs
          v-model="tab"
          :tabs="[
            { value: 'overview', label: 'Tổng quan' },
            { value: 'metrics', label: 'Chỉ số' },
            { value: 'gdd', label: 'GDD', count: 3 },
          ]"
        >
          <template #overview><p class="text-sm text-fg-muted">Nội dung tab Tổng quan.</p></template>
          <template #metrics><p class="text-sm text-fg-muted">Nội dung tab Chỉ số.</p></template>
          <template #gdd><p class="text-sm text-fg-muted">3 tài liệu GDD.</p></template>
        </UiTabs>
        <div class="mt-5">
          <UiDialog v-model:open="dialog" title="Xoá dự án Sóng Thần?" description="Dữ liệu chỉ số và GDD sẽ bị xoá vĩnh viễn." size="sm">
            <template #trigger><UiButton variant="danger">Mở dialog xác nhận</UiButton></template>
            <p class="text-sm text-fg">Gõ tên dự án để xác nhận.</p>
            <template #footer>
              <UiButton variant="ghost" @click="dialog = false">Huỷ</UiButton>
              <UiButton variant="danger" @click="dialog = false">Xoá dự án</UiButton>
            </template>
          </UiDialog>
        </div>
      </UiPanel>
    </div>

    <UiPanel title="Dữ liệu dự án" description="Phase track là thành phần nhận diện riêng của Barry PM">
      <div class="grid gap-6 lg:grid-cols-2">
        <div class="flex flex-col gap-4">
          <UiPhaseTrack v-for="p in PHASES" :key="p" :phase="p" />
          <UiPhaseTrack phase="Production" blocked />
        </div>
        <div class="flex flex-col gap-5">
          <div class="grid grid-cols-2 gap-4">
            <UiStat label="DAU" value="128.400" :delta="4.2" hint="tuần trước" />
            <UiStat label="Tỉ lệ crash" value="0,42%" :delta="-12" good-when="down" hint="tuần trước" />
          </div>
          <div class="flex flex-wrap gap-2">
            <UiBadge>Nháp</UiBadge>
            <UiBadge tone="primary" dot>Đang chạy</UiBadge>
            <UiBadge tone="success" dot>Ổn định</UiBadge>
            <UiBadge tone="warning" dot>Theo dõi</UiBadge>
            <UiBadge tone="danger" dot>Đang chặn</UiBadge>
            <UiBadge tone="info">Prototype</UiBadge>
          </div>
          <UiProgress label="REA · decompile" :value="64" />
          <UiProgress label="Gen ảnh · đang chờ agent" />
        </div>
      </div>
    </UiPanel>

    <div class="grid gap-5 lg:grid-cols-2">
      <UiPanel title="Trạng thái trống">
        <UiEmpty :icon="FolderPlus" title="Chưa có dự án" description="Thêm dự án đầu tiên để bắt đầu theo dõi chỉ số.">
          <UiButton variant="primary"><Plus class="size-4" aria-hidden="true" />Thêm dự án</UiButton>
        </UiEmpty>
      </UiPanel>
      <UiPanel title="Đang tải">
        <div class="flex flex-col gap-3" aria-busy="true" aria-label="Đang tải">
          <UiSkeleton class="h-4 w-1/3" />
          <UiSkeleton class="h-8 w-1/2" />
          <UiSkeleton class="h-2 w-full" />
          <UiSkeleton class="h-2 w-5/6" />
          <UiSkeleton class="h-2 w-2/3" />
        </div>
      </UiPanel>
    </div>
  </div>
</template>
