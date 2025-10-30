import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Home/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/menu',
    name: 'menu',
    component: () => import('@/views/Food/MenuView.vue'),
  },
  {
    path: '/food/:foodId',
    name: 'food-detail',
    component: () => import('@/views/Food/FoodDetail.vue'),
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/Authentication/LoginView.vue'),
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/Authentication/RegisterView.vue'),
  },
  {
    path: '/info',
    name: 'info',
    component: () => import('@/views/Customer/InfoView.vue'),
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/views/Cart/CartView.vue'),
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('@/views/Checkout/CheckoutView.vue'),
  },
  {
    path: '/order',
    name: 'order',
    component: () => import('@/views/Order/OrderView.vue'),
  },
  {
    path: '/finish-checkout',
    name: 'finish-checkout',
    component: () => import('@/views/Checkout/FinishCheckoutView.vue'),
  },

  //Not Found Page
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/layout/NotFound.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  linkActiveClass: 'active',
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

export default router
