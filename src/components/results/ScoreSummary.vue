<template>
  <div class="score-summary">
    <div class="score-summary__icon">
      <svg v-if="scoreData.percentage >= 80" width="80" height="80" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="38" stroke="#10b981" stroke-width="4" fill="#d1fae5"/>
        <path d="M25 40L35 50L55 30" stroke="#10b981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <svg v-else-if="scoreData.percentage >= 50" width="80" height="80" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="38" stroke="#f59e0b" stroke-width="4" fill="#fef3c7"/>
        <path d="M40 25V45M40 55V57" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      </svg>
      <svg v-else width="80" height="80" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="38" stroke="#ef4444" stroke-width="4" fill="#fee2e2"/>
        <path d="M30 30L50 50M50 30L30 50" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
      </svg>
    </div>

    <h2 class="score-summary__title">
      {{ getTitle() }}
    </h2>

    <div class="score-summary__score">
      <span class="score-summary__score-number">{{ scoreData.percentage }}%</span>
      <span class="score-summary__score-text">
        {{ scoreData.correct }} / {{ scoreData.total }} câu đúng
      </span>
    </div>

    <div class="score-summary__breakdown">
      <div class="score-summary__stat score-summary__stat--correct">
        <div class="score-summary__stat-icon">✓</div>
        <div class="score-summary__stat-content">
          <span class="score-summary__stat-number">{{ scoreData.correct }}</span>
          <span class="score-summary__stat-label">Đúng</span>
        </div>
      </div>

      <div class="score-summary__stat score-summary__stat--incorrect">
        <div class="score-summary__stat-icon">✗</div>
        <div class="score-summary__stat-content">
          <span class="score-summary__stat-number">{{ scoreData.incorrect }}</span>
          <span class="score-summary__stat-label">Sai</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  scoreData: {
    type: Object,
    required: true
  }
})

const getTitle = () => {
  const percentage = props.scoreData.percentage
  if (percentage >= 90) return 'Xuất sắc! 🎉'
  if (percentage >= 80) return 'Rất tốt! 👏'
  if (percentage >= 70) return 'Tốt! 👍'
  if (percentage >= 50) return 'Khá! 💪'
  return 'Cần cố gắng thêm! 📚'
}
</script>

<style scoped>
.score-summary {
  background-color: var(--color-surface);
  border-radius: var(--radius-xl);
  padding: var(--spacing-10);
  box-shadow: var(--shadow-xl);
  text-align: center;
  animation: scaleIn 0.5s ease-out;
}

.score-summary__icon {
  margin-bottom: var(--spacing-6);
  animation: bounce 1s ease-in-out;
}

.score-summary__title {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-6);
}

.score-summary__score {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-8);
}

.score-summary__score-number {
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-bold);
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.score-summary__score-text {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
}

.score-summary__breakdown {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-6);
  max-width: 400px;
  margin: 0 auto;
}

.score-summary__stat {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-4);
  border-radius: var(--radius-lg);
}

.score-summary__stat--correct {
  background-color: var(--color-success-light);
}

.score-summary__stat--incorrect {
  background-color: var(--color-error-light);
}

.score-summary__stat-icon {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
}

.score-summary__stat--correct .score-summary__stat-icon {
  background-color: var(--color-success);
  color: white;
}

.score-summary__stat--incorrect .score-summary__stat-icon {
  background-color: var(--color-error);
  color: white;
}

.score-summary__stat-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.score-summary__stat-number {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

.score-summary__stat-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

@media (max-width: 768px) {
  .score-summary {
    padding: var(--spacing-8);
  }
  
  .score-summary__title {
    font-size: var(--font-size-2xl);
  }
  
  .score-summary__score-number {
    font-size: var(--font-size-4xl);
  }
  
  .score-summary__breakdown {
    grid-template-columns: 1fr;
  }
}
</style>
