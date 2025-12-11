<template>
  <div class="quiz-timer" :class="`quiz-timer--${colorClass}`">
    <div class="quiz-timer__icon">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    </div>
    <div class="quiz-timer__time">
      {{ formattedTime }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useQuizDataStore } from '../../stores/quizData'
import { formatTime, getTimeColor } from '../../utils/timeFormatter'

const quizDataStore = useQuizDataStore()
const emit = defineEmits(['timeout', 'warning'])

let intervalId = null
const hasShownWarning = ref(false)

// Formatted time display
const formattedTime = computed(() => {
  return formatTime(quizDataStore.timerConfig.remainingSeconds)
})

// Color class based on remaining time
const colorClass = computed(() => {
  return getTimeColor(quizDataStore.timeRemainingPercent)
})

// Start countdown
const startCountdown = () => {
  if (intervalId) {
    clearInterval(intervalId)
  }

  intervalId = setInterval(() => {
    if (quizDataStore.timerConfig.isPaused) {
      return
    }

    const newRemaining = quizDataStore.timerConfig.remainingSeconds - 1
    quizDataStore.updateRemainingTime(newRemaining)

    // Check for warnings
    if (newRemaining === 300 && !hasShownWarning.value) {
      // 5 minutes warning
      hasShownWarning.value = true
      emit('warning', 5)
    } else if (newRemaining === 60) {
      // 1 minute warning
      emit('warning', 1)
    }

    // Check for timeout
    if (newRemaining <= 0) {
      clearInterval(intervalId)
      emit('timeout')
    }
  }, 1000)
}

// Handle visibility change (pause when tab is hidden)
const handleVisibilityChange = () => {
  if (document.hidden) {
    quizDataStore.pauseTimer()
  } else {
    quizDataStore.resumeTimer()
  }
}

// Watch for timer enabled state
watch(() => quizDataStore.isTimerEnabled, (enabled) => {
  if (enabled && quizDataStore.timerConfig.remainingSeconds > 0) {
    startCountdown()
  } else if (intervalId) {
    clearInterval(intervalId)
  }
}, { immediate: true })

onMounted(() => {
  // Start timer if enabled
  if (quizDataStore.isTimerEnabled && quizDataStore.timerConfig.remainingSeconds > 0) {
    if (!quizDataStore.timerConfig.startTime) {
      quizDataStore.startTimer()
    }
    startCountdown()
  }

  // Listen for visibility changes
  document.addEventListener('visibilitychange', handleVisibilityChange)
})

onUnmounted(() => {
  if (intervalId) {
    clearInterval(intervalId)
  }
  document.removeEventListener('visibilitychange', handleVisibilityChange)
})
</script>

<style scoped>
.quiz-timer {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-3) var(--spacing-5);
  background-color: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
}

.quiz-timer__icon {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quiz-timer__time {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  font-variant-numeric: tabular-nums;
  min-width: 80px;
  text-align: center;
}

/* Color states */
.quiz-timer--safe {
  border-color: var(--color-success);
  color: var(--color-success);
}

.quiz-timer--safe .quiz-timer__icon {
  color: var(--color-success);
}

.quiz-timer--warning {
  border-color: var(--color-warning);
  color: var(--color-warning);
}

.quiz-timer--warning .quiz-timer__icon {
  color: var(--color-warning);
}

.quiz-timer--danger {
  border-color: var(--color-error);
  color: var(--color-error);
  animation: pulse 1s ease-in-out infinite;
}

.quiz-timer--danger .quiz-timer__icon {
  color: var(--color-error);
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

@media (max-width: 768px) {
  .quiz-timer {
    padding: var(--spacing-2) var(--spacing-4);
  }
  
  .quiz-timer__time {
    font-size: var(--font-size-lg);
    min-width: 60px;
  }
}
</style>
