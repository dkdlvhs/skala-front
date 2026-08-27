import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/WeatherHomeView.vue'),
    },
    {
      path: '/weather/:cityId',
      name: 'weather-detail',
      component: () => import('@/views/WeatherDetailView.vue'),
    },
    {
      path: '/select-count',
      name: 'select-count',
      component: () => import('@/views/SelectCountView.vue'),
    },
    {
      path: '/search-ranking',
      redirect: '/select-count',
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/WeatherAboutView.vue'),
    },
    {
      path: '/examples',
      name: 'examples',
      component: () => import ('@/views/ExampleView.vue'),
    },
    {
      path: '/examples/mockup',
      name: 'weather-mockup',
      component: () => import ('@/WeatherMockup.vue'),
    },
    {
      path: '/examples/composition',
      name: 'weather-composition',
      component: () => import ('@/WeatherComposition.vue'),
    },
    {
      path: '/examples/component-split',
      name: 'weather-component-split',
      component: () => import ('@/WeatherParent.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

export default router
