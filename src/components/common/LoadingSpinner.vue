<template>
  <div class="loading-spinner" :class="`loading-spinner--${size}`">
    <div class="loading-spinner__circle"></div>
    <p v-if="text" class="loading-spinner__text">{{ text }}</p>
  </div>
</template>

<script setup>
defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  text: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.loading-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-4);
}

.loading-spinner__circle {
  border-radius: 50%;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  animation: spin 0.8s linear infinite;
}

.loading-spinner--sm .loading-spinner__circle {
  width: 24px;
  height: 24px;
  border-width: 2px;
}

.loading-spinner--md .loading-spinner__circle {
  width: 40px;
  height: 40px;
  border-width: 3px;
}

.loading-spinner--lg .loading-spinner__circle {
  width: 60px;
  height: 60px;
  border-width: 4px;
}

.loading-spinner__text {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  margin: 0;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>
