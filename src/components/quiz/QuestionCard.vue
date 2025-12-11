<template>
  <div class="question-card">
    <div class="question-card__header">
      <span class="question-card__number">Câu {{ questionNumber }}</span>
      <span class="question-card__total">/ {{ totalQuestions }}</span>
    </div>

    <h2 class="question-card__question">{{ question.question }}</h2>

    <div class="question-card__options">
      <button
        v-for="(option, index) in question.options"
        :key="index"
        :class="[
          'question-card__option',
          {
            'question-card__option--selected': selectedAnswer === index,
            'question-card__option--correct': isAnswered && question.correctAnswer === index,
            'question-card__option--incorrect': isAnswered && selectedAnswer === index && question.correctAnswer !== index
          }
        ]"
        :disabled="isAnswered"
        @click="handleSelectAnswer(index)"
      >
        <span class="question-card__option-label">{{ String.fromCharCode(65 + index) }}</span>
        <span class="question-card__option-text">{{ option }}</span>
        
        <!-- Icon cho đúng/sai -->
        <span v-if="isAnswered && question.correctAnswer === index" class="question-card__option-icon">
          ✓
        </span>
        <span v-else-if="isAnswered && selectedAnswer === index && question.correctAnswer !== index" class="question-card__option-icon">
          ✗
        </span>
      </button>
    </div>

    <!-- Explanation -->
    <Transition name="fade">
      <div v-if="isAnswered && question.explanation" class="question-card__explanation">
        <div class="question-card__explanation-header">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
          </svg>
          <strong>Giải thích:</strong>
        </div>
        <p>{{ question.explanation }}</p>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  question: {
    type: Object,
    required: true
  },
  questionNumber: {
    type: Number,
    required: true
  },
  totalQuestions: {
    type: Number,
    required: true
  },
  selectedAnswer: {
    type: Number,
    default: null
  }
})

const emit = defineEmits(['answer-selected'])

const isAnswered = computed(() => props.selectedAnswer !== null && props.selectedAnswer !== undefined)

const handleSelectAnswer = (index) => {
  if (!isAnswered.value) {
    emit('answer-selected', index)
  }
}
</script>

<style scoped>
.question-card {
  background-color: var(--color-surface);
  border-radius: var(--radius-xl);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-lg);
  animation: slideInUp 0.4s ease-out;
}

.question-card__header {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-6);
}

.question-card__number {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}

.question-card__total {
  font-size: var(--font-size-base);
  color: var(--color-text-tertiary);
}

.question-card__question {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--spacing-6);
}

.question-card__options {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.question-card__option {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
  background-color: var(--color-background-secondary);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-base);
  text-align: left;
  position: relative;
}

.question-card__option:hover:not(:disabled) {
  background-color: var(--color-background-tertiary);
  border-color: var(--color-primary);
  transform: translateX(4px);
}

.question-card__option:disabled {
  cursor: not-allowed;
}

.question-card__option--selected {
  background-color: var(--color-background-tertiary);
  border-color: var(--color-primary);
}

.question-card__option--correct {
  background-color: #e8f0c8; /* Yellow-green nhạt */
  border-color: #BBCB64;
  border-width: 3px;
  animation: celebrate 0.4s ease-out;
}

.question-card__option--incorrect {
  background-color: #ffd4d4; /* Đỏ nhạt */
  border-color: #CF0F0F;
  border-width: 3px;
  animation: shake 0.5s ease-in-out;
}

.question-card__option-label {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: 50%;
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-sm);
  color: var(--color-text-primary);
  transition: all var(--transition-base);
}

.question-card__option--correct .question-card__option-label {
  background-color: #BBCB64; /* Yellow-green */
  border-color: #BBCB64;
  color: white;
}

.question-card__option--incorrect .question-card__option-label {
  background-color: #CF0F0F; /* Đỏ */
  border-color: #CF0F0F;
  color: white;
}

.question-card__option-text {
  flex: 1;
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  line-height: var(--line-height-relaxed);
}

/* Màu chữ đậm hơn cho đáp án đúng/sai để dễ đọc */
.question-card__option--correct .question-card__option-text {
  color: #065f46; /* Dark green for better contrast */
  font-weight: var(--font-weight-semibold);
}

.question-card__option--incorrect .question-card__option-text {
  color: #991b1b; /* Dark red for better contrast */
  font-weight: var(--font-weight-semibold);
}

.question-card__option-icon {
  flex-shrink: 0;
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
}

.question-card__option--correct .question-card__option-icon {
  color: #065f46; /* Dark green */
}

.question-card__option--incorrect .question-card__option-icon {
  color: #991b1b; /* Dark red */
}

.question-card__explanation {
  margin-top: var(--spacing-6);
  padding: var(--spacing-4);
  background-color: #dbeafe;
  border-left: 4px solid var(--color-info);
  border-radius: var(--radius-lg);
}

.question-card__explanation-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-2);
  color: var(--color-info);
}

.question-card__explanation p {
  margin: 0;
  font-size: var(--font-size-sm);
  color: #000000; /* Đen để dễ đọc */
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-relaxed);
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition-base);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .question-card {
    padding: var(--spacing-6);
  }
  
  .question-card__question {
    font-size: var(--font-size-lg);
  }
  
  .question-card__option {
    padding: var(--spacing-3);
  }
}
</style>
