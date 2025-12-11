<template>
  <div class="answer-review">
    <h3 class="answer-review__title">Xem lại đáp án</h3>
    
    <div class="answer-review__list">
      <div
        v-for="(question, index) in questions"
        :key="index"
        class="answer-review__item"
      >
        <div class="answer-review__header">
          <span class="answer-review__number">Câu {{ index + 1 }}</span>
          <span
            :class="[
              'answer-review__badge',
              isCorrect(index) ? 'answer-review__badge--correct' : 'answer-review__badge--incorrect'
            ]"
          >
            {{ isCorrect(index) ? 'Đúng' : 'Sai' }}
          </span>
        </div>

        <p class="answer-review__question">{{ question.question }}</p>

        <div class="answer-review__options">
          <div
            v-for="(option, optionIndex) in question.options"
            :key="optionIndex"
            :class="[
              'answer-review__option',
              {
                'answer-review__option--correct': question.correctAnswer === optionIndex,
                'answer-review__option--user': userAnswers[index] === optionIndex,
                'answer-review__option--wrong': userAnswers[index] === optionIndex && question.correctAnswer !== optionIndex
              }
            ]"
          >
            <span class="answer-review__option-label">{{ String.fromCharCode(65 + optionIndex) }}</span>
            <span class="answer-review__option-text">{{ option }}</span>
            
            <span v-if="question.correctAnswer === optionIndex" class="answer-review__option-icon">
              ✓ Đáp án đúng
            </span>
            <span v-else-if="userAnswers[index] === optionIndex" class="answer-review__option-icon">
              ✗ Bạn đã chọn
            </span>
          </div>
        </div>

        <div v-if="question.explanation" class="answer-review__explanation">
          <strong>Giải thích:</strong> {{ question.explanation }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  questions: {
    type: Array,
    required: true
  },
  userAnswers: {
    type: Object,
    required: true
  }
})

const isCorrect = (questionIndex) => {
  const question = props.questions[questionIndex]
  const userAnswer = props.userAnswers[questionIndex]
  return question.correctAnswer === userAnswer
}
</script>

<style scoped>
.answer-review {
  background-color: var(--color-surface);
  border-radius: var(--radius-xl);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-lg);
}

.answer-review__title {
  margin: 0 0 var(--spacing-6) 0;
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

.answer-review__list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
}

.answer-review__item {
  padding: var(--spacing-6);
  background-color: var(--color-background-secondary);
  border-radius: var(--radius-lg);
  border-left: 4px solid var(--color-border);
}

.answer-review__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-4);
}

.answer-review__number {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.answer-review__badge {
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
}

.answer-review__badge--correct {
  background-color: var(--color-success-light);
  color: var(--color-success);
}

.answer-review__badge--incorrect {
  background-color: var(--color-error-light);
  color: var(--color-error);
}

.answer-review__question {
  margin: 0 0 var(--spacing-4) 0;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  line-height: var(--line-height-relaxed);
}

.answer-review__options {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-4);
}

.answer-review__option {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-3);
  background-color: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
}

.answer-review__option--correct {
  background-color: var(--color-success-light);
  border-color: var(--color-success);
}

.answer-review__option--wrong {
  background-color: var(--color-error-light);
  border-color: var(--color-error);
}

.answer-review__option--user:not(.answer-review__option--wrong) {
  border-color: var(--color-primary);
}

.answer-review__option-label {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-background-secondary);
  border-radius: 50%;
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-sm);
  color: var(--color-text-primary);
}

.answer-review__option--correct .answer-review__option-label {
  background-color: var(--color-success);
  color: white;
}

.answer-review__option--wrong .answer-review__option-label {
  background-color: var(--color-error);
  color: white;
}

.answer-review__option-text {
  flex: 1;
  font-size: var(--font-size-sm);
  color: var(--color-text-primary);
}

.answer-review__option-icon {
  flex-shrink: 0;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
}

.answer-review__option--correct .answer-review__option-icon {
  color: var(--color-success);
}

.answer-review__option--wrong .answer-review__option-icon {
  color: var(--color-error);
}

.answer-review__explanation {
  padding: var(--spacing-3);
  background-color: #fff9e6; /* Light yellow */
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
}

.answer-review__explanation strong {
  color: var(--color-info);
}

@media (max-width: 768px) {
  .answer-review {
    padding: var(--spacing-6);
  }
  
  .answer-review__item {
    padding: var(--spacing-4);
  }
}
</style>
