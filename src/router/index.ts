import { createRouter, createWebHistory } from 'vue-router'
import FighterList from '@/views/FighterList.vue'
import NotFound from '@/views/NotFound.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'fighters', component: FighterList },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
  ],
})
