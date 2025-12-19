import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import LoginPage from '../components/LoginPage.vue'
import SignUp from '../components/SignUp.vue'
import Dashboard from '../components/Dashboard.vue'
import DownloaderPage from '../components/DownloaderPage.vue'
import UserManagement from '../components/UserManagement.vue'
import DownloadsHistory from '../components/DownloadsHistory.vue'
import MusicPlayer from '../components/MusicPlayer.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginPage
  },
  {
    path: '/signup',
    name: 'SignUp',
    component: SignUp
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard
  },
  {
    path: '/downloader',
    name: 'Downloader',
    component: DownloaderPage
  },
  {
    path: '/downloads',
    name: 'DownloadsHistory',
    component: DownloadsHistory
  },
  {
    path: '/users',
    name: 'UserManagement',
    component: UserManagement
  },
  {
    path: '/music',
    name: 'MusicPlayer',
    component: MusicPlayer
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
