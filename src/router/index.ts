import { createRouter, createWebHistory } from 'vue-router'
import FighterDetail from '@/views/FighterDetail.vue'
import FighterList from '@/views/FighterList.vue'
import NotFound from '@/views/NotFound.vue'
import SquadView from '@/views/SquadView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'fighters', component: FighterList },
    {
      path: '/fighters/:id(\\d+)',
      name: 'fighter',
      component: FighterDetail,
      props: (route) => ({ id: Number(route.params.id) }),
    },
    { path: '/squad', name: 'squad', component: SquadView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
  ],
})
