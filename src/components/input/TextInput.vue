<template>
  <div class="text-input">
    <textarea
      v-model="text"
      class="text-input__field"
      placeholder="Paste nội dung tài liệu của bạn vào đây...

Ví dụ: Copy/paste từ file Word, PDF, hoặc bất kỳ văn bản nào có chứa câu hỏi trắc nghiệm hoặc nội dung cần tạo quiz. Lưu ý hãy thêm file có đáp án để tăng độ chính xác"
      @input="handleInput"
    ></textarea>
    
    <div class="text-input__footer">
      <span class="text-input__counter" :class="{ 'text-input__counter--error': text.length > 50000 }">
        {{ text.length.toLocaleString() }} / 50,000 ký tự
      </span>
      <button
        v-if="text"
        class="text-input__clear"
        type="button"
        @click="clearText"
      >
        Xóa
      </button>
    </div>

    <ErrorMessage v-if="error" :message="error" type="error" dismissible @dismiss="error = ''" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { validateTextInput } from '../../utils/validators'
import ErrorMessage from '../common/ErrorMessage.vue'

const emit = defineEmits(['text-changed'])

const text = ref('')
const error = ref('')

const handleInput = () => {
  error.value = ''
  emit('text-changed', text.value)
}

const clearText = () => {
  text.value = ''
  error.value = ''
  emit('text-changed', '')
}

// Validate khi text thay đổi
watch(text, (newText) => {
  if (newText.length > 50000) {
    error.value = 'Nội dung quá dài (tối đa 50,000 ký tự)'
  } else {
    error.value = ''
  }
})
</script>

<style scoped>
.text-input {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.text-input__field {
  width: 100%;
  min-height: 400px;
  padding: var(--spacing-4);
  font-family: var(--font-family-base);
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  resize: vertical;
  transition: all var(--transition-base);
  outline: none;
  line-height: var(--line-height-relaxed);
}

.text-input__field::placeholder {
  color: var(--color-text-tertiary);
}

.text-input__field:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.text-input__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
}

.text-input__counter {
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
}

.text-input__counter--error {
  color: var(--color-error);
  font-weight: var(--font-weight-medium);
}

.text-input__clear {
  background: none;
  border: none;
  padding: var(--spacing-2) var(--spacing-4);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-error);
  cursor: pointer;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.text-input__clear:hover {
  background-color: var(--color-error-light);
}

@media (max-width: 768px) {
  .text-input__field {
    min-height: 300px;
  }
}
</style>
