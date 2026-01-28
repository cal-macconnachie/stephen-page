import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import BasicsView from '@/views/BasicsView.vue'
import ComponentsView from '@/views/ComponentsView.vue'
import StateView from '@/views/StateView.vue'
import AboutView from '@/views/AboutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/basics',
      name: 'basics',
      component: BasicsView,
    },
    {
      path: '/components',
      name: 'components',
      component: ComponentsView,
    },
    {
      path: '/state',
      name: 'state',
      component: StateView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
  ],
})

export default router
