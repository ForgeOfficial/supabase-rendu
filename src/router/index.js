import { createRouter, createWebHistory } from 'vue-router'
import {useAuthStore} from "@/stores/auth.js";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('../views/HomePage.vue'),
      name: 'Home',
      meta: { requiresAuth: false },
    },
    {
      path: '/create',
      component: () => import('../views/CreatePage.vue'),
      name: 'Create',
      meta: { requiresAuth: true },
    },
    {
      path: '/update/:id',
      component: () => import('../views/UpdatePage.vue'),
      name: 'Update',
      meta: { requiresAuth: true },
    },
    {
      path: '/login',
      component: () => import('../views/LoginPage.vue'),
      name: 'Login',
      meta: { requiresAuth: false },
    }
  ],
})

router.beforeEach((to, from) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.user) {
    return {
      path: '/login'
    }
  }
})
export default router
