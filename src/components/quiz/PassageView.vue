<template>
  <div class="passage-view">
    <!-- Passage Header -->
    <div class="passage-view__header">
      <span class="passage-view__number">Passage {{ passageNumber }}</span>
      <span class="passage-view__question-range">Questions {{ questionRange }}</span>
    </div>

    <!-- Main Content: 2 columns -->
    <div class="passage-view__content">
      <!-- Left: Passage Text (Sticky) -->
      <div class="passage-view__passage">
        <h3>Reading Passage</h3>
        <div class="passage-view__text">
          {{ passage.passage }}
        </div>
      </div>

      <!-- Right: Questions -->
      <div class="passage-view__questions">
        <div
          v-for="(question, qIndex) in passage.questions"
          :key="qIndex"
          class="passage-question"
        >
          <div class="passage-question__header">
            <span class="passage-question__number">{{ questionNumber(qIndex) }}</span>
          </div>

          <p class="passage-question__text">{{ question.question }}</p>

          <div class="passage-question__options">
            <button
              v-for="(option, oIndex) in question.options"
              :key="oIndex"
              :class="[
                'passage-question__option',
                {
                  'passage-question__option--selected': isSelected(qIndex, oIndex),
                  'passage-question__option--correct': isAnswered(qIndex) && question.correctAnswer === oIndex,
                  'passage-question__option--incorrect': isAnswered(qIndex) && isSelected(qIndex, oIndex) && question.correctAnswer !== oIndex
                }
              ]"
              :disabled="isAnswered(qIndex)"
              @click="handleAnswer(qIndex, oIndex)"
            >
              <span class="passage-question__option-label">{{ String.fromCharCode(65 + oIndex) }}</span>
              <span class="passage-question__option-text">{{ option }}</span>
              
              <span v-if="isAnswered(qIndex) && question.correctAnswer === oIndex" class="passage-question__option-icon">✓</span>
              <span v-else-if="isAnswered(qIndex) && isSelected(qIndex, oIndex)" class="passage-question__option-icon">✗</span>
            </button>
          </div>

          <!-- Explanation -->
          <div v-if="isAnswered(qIndex) && question.explanation" class="passage-question__explanation">
            <strong>Giải thích:</strong> {{ question.explanation }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  passage: {
    type: Object,
    required: true
  },
  passageIndex: {
    type: Number,
    required: true
  },
  passageNumber: {
    type: Number,
    required: true
  },
  userAnswers: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['answer-selected'])

const questionRange = computed(() => {
  const start = props.passageIndex * props.passage.questions.length + 1
  const end = start + props.passage.questions.length - 1
  return `${start}-${end}`
})

const questionNumber = (qIndex) => {
  return props.passageIndex * props.passage.questions.length + qIndex + 1
}

const isSelected = (qIndex, oIndex) => {
  return props.userAnswers[qIndex] === oIndex
}

const isAnswered = (qIndex) => {
  return qIndex in props.userAnswers
}

const handleAnswer = (qIndex, oIndex) => {
  if (!isAnswered(qIndex)) {
    emit('answer-selected', qIndex, oIndex)
  }
}
</script>

<style scoped>
.passage-view {
  background-color: var(--color-surface);
  border-radius: var(--radius-xl);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-lg);
}

.passage-view__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-6);
  padding-bottom: var(--spacing-4);
  border-bottom: 2px solid var(--color-border);
}

.passage-view__number {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}

.passage-view__question-range {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
}

.passage-view__content {
  display: grid;
  grid-template-columns: 40% 1fr;
  gap: var(--spacing-8);
}

.passage-view__passage {
  position: sticky;
  top: var(--spacing-4);
  align-self: start;
  background-color: var(--color-background-secondary);
  padding: var(--spacing-6);
  border-radius: var(--radius-lg);
  max-height: 80vh;
  overflow-y: auto;
}

.passage-view__passage h3 {
  margin: 0 0 var(--spacing-4) 0;
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary);
}

.passage-view__text {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-primary);
  white-space: pre-wrap;
}

.passage-view__questions {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
}

.passage-question {
  padding: var(--spacing-6);
  background-color: var(--color-background-secondary);
  border-radius: var(--radius-lg);
  border-left: 4px solid var(--color-primary);
}

.passage-question__header {
  margin-bottom: var(--spacing-3);
}

.passage-question__number {
  display: inline-block;
  padding: var(--spacing-2) var(--spacing-4);
  background-color: var(--color-primary);
  color: white;
  border-radius: var(--radius-full);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-sm);
}

.passage-question__text {
  margin: 0 0 var(--spacing-4) 0;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  line-height: var(--line-height-relaxed);
}

.passage-question__options {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.passage-question__option {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-3);
  background-color: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-base);
  text-align: left;
}

.passage-question__option:hover:not(:disabled) {
  background-color: var(--color-background-tertiary);
  border-color: var(--color-primary);
  transform: translateX(4px);
}

.passage-question__option:disabled {
  cursor: not-allowed;
}

.passage-question__option--selected {
  background-color: var(--color-background-tertiary);
  border-color: var(--color-primary);
}

.passage-question__option--correct {
  background-color: #e8f0c8;
  border-color: #BBCB64;
  border-width: 3px;
}

.passage-question__option--incorrect {
  background-color: #ffd4d4;
  border-color: #CF0F0F;
  border-width: 3px;
}

.passage-question__option-label {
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

.passage-question__option--correct .passage-question__option-label {
  background-color: #BBCB64;
  color: white;
}

.passage-question__option--incorrect .passage-question__option-label {
  background-color: #CF0F0F;
  color: white;
}

.passage-question__option-text {
  flex: 1;
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
}

.passage-question__option-icon {
  flex-shrink: 0;
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
}

.passage-question__option--correct .passage-question__option-icon {
  color: #5a6b2e;
}

.passage-question__option--incorrect .passage-question__option-icon {
  color: #8a0a0a;
}

.passage-question__explanation {
  margin-top: var(--spacing-4);
  padding: var(--spacing-4);
  background-color: #fff9e6;
  border-left: 4px solid #F79A19;
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  color: #000000;
  line-height: var(--line-height-relaxed);
}

/* Mobile responsive */
@media (max-width: 1024px) {
  .passage-view__content {
    grid-template-columns: 1fr;
  }
  
  .passage-view__passage {
    position: relative;
    top: 0;
    max-height: none;
  }
}
</style>
