import { createRouter, createWebHistory } from 'vue-router'
import NotFound from '@/views/NotFound.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{ path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound }],
})
