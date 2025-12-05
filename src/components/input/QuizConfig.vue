<template>
  <div class="quiz-config">
    <h3 class="quiz-config__title">Cấu hình Quiz</h3>
    
    <div class="quiz-config__fields">
      <AppInput
        v-model.number="config.numberOfQuestions"
        type="number"
        label="Số câu hỏi"
        placeholder="10"
        :min="1"
        :max="100"
      />
      
      <AppInput
        v-model.number="config.numberOfQuizzes"
        type="number"
        label="Số đề thi"
        placeholder="1"
        :min="1"
        :max="10"
      />
    </div>

    <div class="quiz-config__custom">
      <label class="quiz-config__label">
        Yêu cầu tùy chỉnh (tùy chọn)
      </label>
      <textarea
        v-model="config.customPrompt"
        class="quiz-config__textarea"
        placeholder="Ví dụ: Tạo 5 đề thi, mỗi đề 10 câu cho từng chương trong tài liệu..."
        rows="3"
      ></textarea>
      <p class="quiz-config__hint">
        Bạn có thể mô tả cách bạn muốn tạo quiz. Nếu để trống, hệ thống sẽ tạo theo số câu và số đề bên trên.
      </p>
    </div>

    <div class="quiz-config__templates">
      <label class="quiz-config__label">Hoặc chọn template có sẵn:</label>
      <div class="quiz-config__template-list">
        <button
          v-for="template in templates"
          :key="template.id"
          class="quiz-config__template"
          type="button"
          @click="selectTemplate(template)"
        >
          <strong>{{ template.name }}</strong>
          <span>{{ template.description }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import AppInput from '../common/AppInput.vue'
import { PROMPT_TEMPLATES } from '../../services/promptBuilder'

const emit = defineEmits(['config-changed'])

const config = ref({
  numberOfQuestions: 10,
  numberOfQuizzes: 1,
  customPrompt: ''
})

const templates = PROMPT_TEMPLATES

const selectTemplate = (template) => {
  config.value.customPrompt = template.prompt
    .replace('{n}', config.value.numberOfQuestions)
    .replace('{chapters}', '5') // Default value
}

// Emit config changes
watch(config, (newConfig) => {
  emit('config-changed', newConfig)
}, { deep: true })
</script>

<style scoped>
.quiz-config {
  width: 100%;
  padding: var(--spacing-6);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
}

.quiz-config__title {
  margin: 0 0 var(--spacing-6) 0;
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.quiz-config__fields {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-6);
}

.quiz-config__custom {
  margin-bottom: var(--spacing-6);
}

.quiz-config__label {
  display: block;
  margin-bottom: var(--spacing-2);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
}

.quiz-config__textarea {
  width: 100%;
  padding: var(--spacing-3) var(--spacing-4);
  font-family: var(--font-family-base);
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  resize: vertical;
  transition: all var(--transition-base);
  outline: none;
}

.quiz-config__textarea::placeholder {
  color: var(--color-text-tertiary);
}

.quiz-config__textarea:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.quiz-config__hint {
  margin: var(--spacing-2) 0 0 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
}

.quiz-config__templates {
  margin-top: var(--spacing-6);
}

.quiz-config__template-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  margin-top: var(--spacing-3);
}

.quiz-config__template {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-1);
  padding: var(--spacing-3) var(--spacing-4);
  background-color: var(--color-background-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-base);
  text-align: left;
}

.quiz-config__template:hover {
  background-color: var(--color-background-tertiary);
  border-color: var(--color-primary);
}

.quiz-config__template strong {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.quiz-config__template span {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
}
</style>
