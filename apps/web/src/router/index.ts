import { createRouter, createWebHistory } from 'vue-router'

const placeholder = () => import('@/views/PlaceholderView.vue')

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: () => import('@/views/OverviewView.vue'), meta: { title: 'Tổng quan' } },
    { path: '/du-an', component: placeholder, meta: { title: 'Dự án', phase: 2 } },
    { path: '/plan', component: placeholder, meta: { title: 'Plan & Idea', phase: 3 } },
    { path: '/gdd', component: placeholder, meta: { title: 'GDD & REA', phase: 5 } },
    { path: '/gen-anh', component: placeholder, meta: { title: 'Gen ảnh', phase: 5 } },
    { path: '/cai-dat', component: placeholder, meta: { title: 'Cài đặt', phase: 4 } },
    { path: '/design', component: () => import('@/views/DesignSystemView.vue'), meta: { title: 'Design system' } },
    { path: '/:pathMatch(.*)*', component: () => import('@/views/NotFoundView.vue'), meta: { title: 'Không tìm thấy' } },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  document.title = `${to.meta.title ?? 'Barry PM'} · Barry PM`
})
