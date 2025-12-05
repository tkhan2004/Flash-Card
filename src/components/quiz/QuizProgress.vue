<template>
  <div class="quiz-progress">
    <div class="quiz-progress__info">
      <span class="quiz-progress__text">
        Câu {{ currentQuestion }} / {{ totalQuestions }}
      </span>
      <span class="quiz-progress__percentage">
        {{ progressPercentage }}%
      </span>
    </div>
    <div class="quiz-progress__bar">
      <div
        class="quiz-progress__fill"
        :style="{ width: `${progressPercentage}%` }"
      ></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentQuestion: {
    type: Number,
    required: true
  },
  totalQuestions: {
    type: Number,
    required: true
  }
})

const progressPercentage = computed(() => {
  if (props.totalQuestions === 0) return 0
  return Math.round((props.currentQuestion / props.totalQuestions) * 100)
})
</script>

<style scoped>
.quiz-progress {
  width: 100%;
}

.quiz-progress__info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-2);
}

.quiz-progress__text {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
}

.quiz-progress__percentage {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary);
}

.quiz-progress__bar {
  width: 100%;
  height: 8px;
  background-color: var(--color-border);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.quiz-progress__fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-primary-light));
  border-radius: var(--radius-full);
  transition: width 0.5s ease-out;
}
</style>
