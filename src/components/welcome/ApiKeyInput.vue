<template>
  <div class="api-key-input">
    <div class="api-key-input__field-wrapper">
      <AppInput
        v-model="apiKey"
        :type="showKey ? 'text' : 'password'"
        label="Google Gemini API Key"
        placeholder="Nhập API Key của bạn (bắt đầu với AIza...)"
        :error="error"
        autocomplete="off"
      >
        <template #suffix>
          <button
            class="api-key-input__toggle"
            type="button"
            @click="showKey = !showKey"
            :aria-label="showKey ? 'Ẩn API Key' : 'Hiện API Key'"
          >
            <svg v-if="showKey" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
              <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"/>
            </svg>
            <svg v-else width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clip-rule="evenodd"/>
              <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z"/>
            </svg>
          </button>
        </template>
      </AppInput>
    </div>

    <div class="api-key-input__security">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path fill-rule="evenodd" d="M8 0a.5.5 0 01.447.276L10.5 4h3a.5.5 0 01.5.5v9a.5.5 0 01-.5.5h-11a.5.5 0 01-.5-.5v-9a.5.5 0 01.5-.5h3L7.553.276A.5.5 0 018 0zM8 3a3 3 0 100 6 3 3 0 000-6z"/>
      </svg>
      <p>
        API Key của bạn chỉ được lưu trong <strong>localStorage</strong> của trình duyệt này.
        Chúng tôi không gửi key đi đâu khác.
      </p>
    </div>

    <AppButton
      variant="primary"
      size="lg"
      :loading="loading"
      :disabled="!apiKey.trim()"
      @click="handleSubmit"
      style="width: 100%;"
    >
      Bắt đầu
    </AppButton>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppInput from '../common/AppInput.vue'
import AppButton from '../common/AppButton.vue'

const emit = defineEmits(['submit'])

const apiKey = ref('')
const showKey = ref(false)
const error = ref('')
const loading = ref(false)

const handleSubmit = () => {
  error.value = ''
  emit('submit', apiKey.value, (err) => {
    if (err) {
      error.value = err
    }
  })
}
</script>

<style scoped>
.api-key-input {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
  max-width: 500px;
  width: 100%;
}

.api-key-input__field-wrapper {
  position: relative;
}

.api-key-input__toggle {
  position: absolute;
  right: var(--spacing-3);
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  padding: var(--spacing-2);
  cursor: pointer;
  color: var(--color-text-tertiary);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.api-key-input__toggle:hover {
  color: var(--color-text-primary);
  background-color: var(--color-background-secondary);
}

.api-key-input__security {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-3);
  padding: var(--spacing-4);
  background-color: var(--color-background-secondary);
  border-radius: var(--radius-lg);
  border-left: 3px solid var(--color-info);
}

.api-key-input__security svg {
  flex-shrink: 0;
  color: var(--color-info);
  margin-top: 2px;
}

.api-key-input__security p {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
}

.api-key-input__security strong {
  color: var(--color-text-primary);
  font-weight: var(--font-weight-semibold);
}
</style>
