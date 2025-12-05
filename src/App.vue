<template>
  <div id="app">
    <RouterView />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useUserSessionStore } from './stores/userSession'
import { useQuizDataStore } from './stores/quizData'
import { useRouter } from 'vue-router'

const userSessionStore = useUserSessionStore()
const quizDataStore = useQuizDataStore()
const router = useRouter()

// Khôi phục session khi app khởi động
onMounted(() => {
  // Load API Key từ localStorage
  const hasApiKey = userSessionStore.loadApiKey()
  
  // Load quiz progress từ localStorage
  const hasProgress = quizDataStore.loadProgress()
  
  // Nếu có cả API Key và progress, redirect đến quiz
  if (hasApiKey && hasProgress && quizDataStore.questions.length > 0) {
    if (!quizDataStore.isCompleted) {
      router.push({ name: 'quiz' })
    } else {
      router.push({ name: 'results' })
    }
  } else if (hasApiKey) {
    // Nếu chỉ có API Key, redirect đến input
    router.push({ name: 'input' })
  }
  // Nếu không có gì, ở lại welcome page
})
</script>

<style>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
