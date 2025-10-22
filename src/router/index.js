import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/components/HomeView.vue'
import Auth from '@/components/AuthPage.vue'
import Register from '@/components/RegisterPage.vue'
import CustomerList from '@/components/CustomerList.vue'
import StockList from '@/components/StockList.vue';
import InvestmentList from '@/components/InvestmentList.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/auth', name: 'Auth', component: Auth },
  { path: '/register', name: 'Register', component: Register },
  { path: '/customer-list', name: 'CustomerList', component: CustomerList },
  { path: '/stock-list', name: 'StockList', component: StockList },
  { path: '/investment-list', name: 'InvestmentList', component: InvestmentList },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
