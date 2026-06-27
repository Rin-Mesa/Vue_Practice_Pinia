import { createRouter, createWebHistory } from 'vue-router'

import CounterStore from '../components/CounterStore.vue'
import ThemeStore from '../components/ThemeStore.vue'
import UserStore from '../components/UserStore.vue'
import TodoStore from '../components/TodoStore.vue'
import CartStore from '../components/cartStore.vue'

const routes = [
  {
    path: '/',
    redirect: '/counter',
  },

  {
    path: '/counter',
    component: CounterStore,
  },
  {
    path: '/user',
    component: UserStore,
  },
  {
    path: '/todo',
    component: TodoStore,
  },
  {
    path: '/cart',
    component: CartStore,
  },
  {
    path: '/theme',
    component: ThemeStore,
  },

  {
    path: '/:pathMatch(.*)*',
    redirect: '/counter',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
