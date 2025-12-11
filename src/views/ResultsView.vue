<template>
  <div class="results-view">
    <div class="container">
      <!-- Score Summary -->
      <ScoreSummary :score-data="quizDataStore.score" />

      <!-- Actions -->
      <div class="results-view__actions">
        <AppButton variant="secondary" @click="handleRestart">
          🔄 Làm lại
        </AppButton>
        <AppButton variant="primary" @click="handleNewQuiz">
          ➕ Tạo quiz mới
        </AppButton>
      </div>

      <!-- Answer Review -->
      <AnswerReview
        :questions="quizDataStore.questions"
        :user-answers="quizDataStore.userAnswers"
      />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useQuizDataStore } from '../stores/quizData'
import ScoreSummary from '../components/results/ScoreSummary.vue'
import AnswerReview from '../components/results/AnswerReview.vue'
import AppButton from '../components/common/AppButton.vue'

const router = useRouter()
const quizDataStore = useQuizDataStore()

const handleRestart = () => {
  quizDataStore.resetQuiz()
  router.push({ name: 'quiz' })
}

const handleNewQuiz = () => {
  quizDataStore.clearQuiz()
  router.push({ name: 'input' })
}
</script>

<style scoped>
.results-view {
  min-height: 100vh;
  padding: var(--spacing-8) 0;
  background: linear-gradient(135deg, #F79A19 0%, #FFE52A 100%);
}

.results-view__actions {
  display: flex;
  justify-content: center;
  gap: var(--spacing-4);
  margin: var(--spacing-8) 0;
}

@media (max-width: 768px) {
  .results-view__actions {
    flex-direction: column;
  }
}
</style>
