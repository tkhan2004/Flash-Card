// Vue Router Configuration

import { createRouter, createWebHistory } from 'vue-router'
import { useUserSessionStore } from '../stores/userSession'

// Lazy load views
const WelcomeView = () => import('../views/WelcomeView.vue')
const InputView = () => import('../views/InputView.vue')
const QuizView = () => import('../views/QuizView.vue')
const ResultsView = () => import('../views/ResultsView.vue')

const routes = [
    {
        path: '/',
        name: 'welcome',
        component: WelcomeView,
        meta: {
            requiresAuth: false
        }
    },
    {
        path: '/input',
        name: 'input',
        component: InputView,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: '/quiz',
        name: 'quiz',
        component: QuizView,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: '/results',
        name: 'results',
        component: ResultsView,
        meta: {
            requiresAuth: true
        }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// Navigation guard - Kiểm tra API Key
router.beforeEach((to, from, next) => {
    const userSessionStore = useUserSessionStore()

    // Nếu route yêu cầu auth và chưa có API Key
    if (to.meta.requiresAuth && !userSessionStore.hasApiKey) {
        next({ name: 'welcome' })
    } else {
        next()
    }
})

export default router
