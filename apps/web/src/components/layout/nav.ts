import type { Component } from 'vue'
import { FileCode2, FolderKanban, ImagePlus, LayoutDashboard, Lightbulb, Palette, Settings } from 'lucide-vue-next'

export interface NavItem {
  to: string
  label: string
  icon: Component
}

export const mainNav: NavItem[] = [
  { to: '/', label: 'Tổng quan', icon: LayoutDashboard },
  { to: '/du-an', label: 'Dự án', icon: FolderKanban },
  { to: '/plan', label: 'Plan & Idea', icon: Lightbulb },
  { to: '/gdd', label: 'GDD & REA', icon: FileCode2 },
  { to: '/gen-anh', label: 'Gen ảnh', icon: ImagePlus },
]

export const footerNav: NavItem[] = [
  { to: '/cai-dat', label: 'Cài đặt', icon: Settings },
  { to: '/design', label: 'Design system', icon: Palette },
]
