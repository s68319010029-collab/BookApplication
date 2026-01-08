import { createRouter, createWebHistory } from '@ionic/vue-router';
import BookList from '../views/BookList.vue';
import Bookcard2 from '../views/Bookcard2.vue';
import Productlist from '../components/Productlist.vue';
const routes = [
  {
    path: '/',
    redirect: '/BookList'
  },
  {
    path: '/BookList',
    name: 'BookList',
    component: BookList
  },
  {
    path: '/Bookcard2',
    name: 'BookCardBug',
    component: Bookcard2
  },
 
  {
    path: '/book/:id',
    name: 'BookDetail',
    component: () => import('@/views/BookDetail.vue'),
  },
  {
    path: '/Productlist',
    name: 'ProductList',
    component: Productlist
  },
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})
export default router
