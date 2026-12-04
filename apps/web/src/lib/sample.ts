// Sample data for the Phase 1 wireframe. Replaced by API data in Phase 2.
import type { Phase } from './phases'
import type { BadgeTone } from '@/components/ui/UiBadge.vue'

export interface SampleProject {
  id: string
  name: string
  genre: string
  phase: Phase
  blocked?: boolean
  status: { label: string; tone: BadgeTone }
  kpi: { label: string; value: string; delta: number }
  updated: string
  owner: string
}

export const sampleProjects: SampleProject[] = [
  {
    id: 'bao',
    name: 'Bánh Bao',
    genre: 'Merge · Casual',
    phase: 'Live',
    status: { label: 'Ổn định', tone: 'success' },
    kpi: { label: 'D1', value: '41,2%', delta: 2.1 },
    updated: '2 giờ trước',
    owner: 'Duy',
  },
  {
    id: 'meo',
    name: 'Mèo Mướp',
    genre: 'Puzzle · Hyper',
    phase: 'Soft launch',
    status: { label: 'Theo dõi', tone: 'warning' },
    kpi: { label: 'D1', value: '33,8%', delta: -3.4 },
    updated: 'Hôm qua',
    owner: 'Linh',
  },
  {
    id: 'song',
    name: 'Sóng Thần',
    genre: 'Idle · Simulation',
    phase: 'Production',
    blocked: true,
    status: { label: 'Đang chặn', tone: 'danger' },
    kpi: { label: 'Sprint', value: '6/14', delta: 0 },
    updated: '3 ngày trước',
    owner: 'Tú',
  },
  {
    id: 'dau',
    name: 'Hạt Đậu',
    genre: 'Runner · Casual',
    phase: 'Prototype',
    status: { label: 'Đang làm', tone: 'info' },
    kpi: { label: 'Build', value: 'v0.4', delta: 0 },
    updated: '5 giờ trước',
    owner: 'Duy',
  },
]

export const sampleUpdates = [
  { project: 'Bánh Bao', text: 'Ra bản 1.8.2: sửa crash màn 40, thêm sự kiện Tết.', time: '2 giờ trước', tone: 'success' as BadgeTone },
  { project: 'Mèo Mướp', text: 'D1 giảm 3,4% sau khi đổi tutorial. Cần A/B lại.', time: 'Hôm qua', tone: 'warning' as BadgeTone },
  { project: 'Sóng Thần', text: 'Chờ art pack nhân vật, trễ 3 ngày.', time: '3 ngày trước', tone: 'danger' as BadgeTone },
]
