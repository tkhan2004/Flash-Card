<template>
  <div class="quiz-view">
    <div class="container">
      <!-- Header with Progress and Timer -->
      <div class="quiz-view__header">
        <QuizProgress
          :current-question="quizDataStore.currentQuestionIndex + 1"
          :total-questions="quizDataStore.totalQuestions"
        />
        <QuizTimer
          v-if="quizDataStore.isTimerEnabled"
          @timeout="handleTimeout"
          @warning="handleWarning"
        />
      </div>

      <!-- TOEIC Mode: Passage View -->
      <PassageView
        v-if="quizDataStore.quizMode === 'toeic-reading' && currentPassage"
        :passage="currentPassage"
        :passage-index="quizDataStore.currentPassageIndex"
        :passage-number="quizDataStore.currentPassageIndex + 1"
        :user-answers="currentPassageAnswers"
        @answer-selected="handlePassageAnswer"
      />

      <!-- Standard Mode: Question Card -->
      <QuestionCard
        v-else-if="quizDataStore.quizMode === 'standard' && quizDataStore.currentQuestion"
        :question="quizDataStore.currentQuestion"
        :question-number="quizDataStore.currentQuestionIndex + 1"
        :total-questions="quizDataStore.totalQuestions"
        :selected-answer="quizDataStore.currentUserAnswer"
        @answer-selected="handleAnswerSelected"
      />

      <!-- Navigation -->
      <div class="quiz-view__navigation">
        <AppButton
          variant="secondary"
          :disabled="quizDataStore.currentQuestionIndex === 0"
          @click="handlePrevious"
        >
          ← Câu trước
        </AppButton>

        <AppButton
          v-if="quizDataStore.currentQuestionIndex < quizDataStore.totalQuestions - 1"
          variant="primary"
          :disabled="!quizDataStore.isCurrentQuestionAnswered"
          @click="handleNext"
        >
          Câu tiếp →
        </AppButton>

        <AppButton
          v-else
          variant="primary"
          :disabled="!quizDataStore.isCurrentQuestionAnswered"
          @click="handleFinish"
        >
          Hoàn thành
        </AppButton>
      </div>

      <!-- Question Navigator -->
      <div class="quiz-view__navigator">
        <h3>Danh sách câu hỏi</h3>
        <div class="quiz-view__navigator-grid">
          <button
            v-for="(question, index) in quizDataStore.questions"
            :key="index"
            :class="[
              'quiz-view__navigator-item',
              {
                'quiz-view__navigator-item--current': index === quizDataStore.currentQuestionIndex,
                'quiz-view__navigator-item--answered': index in quizDataStore.userAnswers
              }
            ]"
            @click="handleGoToQuestion(index)"
          >
            {{ index + 1 }}
          </button>
        </div>
      </div>

      <!-- Warning Modal -->
      <AppModal v-model="showWarning" title="Cảnh báo thời gian">
        <div class="quiz-view__warning">
          <p>Còn {{ warningMinutes }} phút!</p>
          <AppButton variant="primary" @click="showWarning = false">
            Tiếp tục
          </AppButton>
        </div>
      </AppModal>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useQuizDataStore } from '../stores/quizData'
import QuestionCard from '../components/quiz/QuestionCard.vue'
import PassageView from '../components/quiz/PassageView.vue'
import QuizProgress from '../components/quiz/QuizProgress.vue'
import QuizTimer from '../components/quiz/QuizTimer.vue'
import AppButton from '../components/common/AppButton.vue'
import AppModal from '../components/common/AppModal.vue'

const router = useRouter()
const quizDataStore = useQuizDataStore()

const showWarning = ref(false)
const warningMinutes = ref(5)

// TOEIC mode computed properties
const currentPassage = computed(() => {
  if (quizDataStore.quizMode === 'toeic-reading' && quizDataStore.passages.length > 0) {
    return quizDataStore.passages[quizDataStore.currentPassageIndex]
  }
  return null
})

const currentPassageAnswers = computed(() => {
  return quizDataStore.passageAnswers[quizDataStore.currentPassageIndex] || {}
})

// Standard mode handlers
const handleAnswerSelected = (answerIndex) => {
  quizDataStore.answerQuestion(quizDataStore.currentQuestionIndex, answerIndex)
}

// TOEIC mode handlers
const handlePassageAnswer = (questionIndex, answerIndex) => {
  if (!quizDataStore.passageAnswers[quizDataStore.currentPassageIndex]) {
    quizDataStore.passageAnswers[quizDataStore.currentPassageIndex] = {}
  }
  quizDataStore.passageAnswers[quizDataStore.currentPassageIndex][questionIndex] = answerIndex
  quizDataStore.saveProgress()
}

const handleNext = () => {
  quizDataStore.nextQuestion()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handlePrevious = () => {
  quizDataStore.previousQuestion()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handleGoToQuestion = (index) => {
  quizDataStore.goToQuestion(index)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handleFinish = () => {
  quizDataStore.stopTimer()
  quizDataStore.completeQuiz()
  router.push({ name: 'results' })
}

const handleTimeout = () => {
  // Auto-submit khi hết giờ
  handleFinish()
}

const handleWarning = (minutes) => {
  warningMinutes.value = minutes
  showWarning.value = true
}
</script>

<style scoped>
.quiz-view {
  min-height: 100vh;
  padding: var(--spacing-8) 0;
  background-color: var(--color-background);
}

.quiz-view__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-8);
  flex-wrap: wrap;
}

.quiz-view__warning {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
}

.quiz-view__warning p {
  margin: 0;
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-warning);
}

.quiz-view__navigation {
  display: flex;
  justify-content: space-between;
  gap: var(--spacing-4);
  margin-top: var(--spacing-8);
}

.quiz-view__navigator {
  margin-top: var(--spacing-12);
  padding: var(--spacing-6);
  background-color: var(--color-surface);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
}

.quiz-view__navigator h3 {
  margin: 0 0 var(--spacing-4) 0;
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.quiz-view__navigator-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(50px, 1fr));
  gap: var(--spacing-3);
}

.quiz-view__navigator-item {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-background-secondary);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--transition-base);
}

.quiz-view__navigator-item:hover {
  background-color: var(--color-background-tertiary);
  border-color: var(--color-primary);
  transform: scale(1.05);
}

.quiz-view__navigator-item--current {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
  color: white;
}

.quiz-view__navigator-item--answered {
  background-color: var(--color-success-light);
  border-color: var(--color-success);
  color: var(--color-success);
}

.quiz-view__navigator-item--answered.quiz-view__navigator-item--current {
  background-color: var(--color-primary);
  color: white;
}

@media (max-width: 768px) {
  .quiz-view__navigation {
    flex-direction: column;
  }
  
  .quiz-view__navigator-grid {
    grid-template-columns: repeat(auto-fill, minmax(40px, 1fr));
  }
}
</style>
