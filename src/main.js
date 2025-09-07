import './assets/main.css'
import 'highlight.js/styles/github-dark.css'

import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import BlogList from '@/components/BlogList.vue'
import BlogPost from '@/components/BlogPost.vue'
import BlogEditor from '@/components/BlogEditor.vue'
import LoginForm from '@/components/LoginForm.vue'
import { useAuth } from '@/composables/useAuth'

const routes = [
  { path: '/', component: BlogList },
  { path: '/post/:slug', component: BlogPost, props: true },
  { path: '/login', component: LoginForm },
  { 
    path: '/editor', 
    component: BlogEditor,
    beforeEnter: (to, from, next) => {
      const { isLoggedIn } = useAuth()
      if (isLoggedIn.value) {
        next()
      } else {
        next('/login')
      }
    }
  },
  { 
    path: '/editor/:slug', 
    component: BlogEditor, 
    props: true,
    beforeEnter: (to, from, next) => {
      const { isLoggedIn } = useAuth()
      if (isLoggedIn.value) {
        next()
      } else {
        next('/login')
      }
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
