<template>
  <div class="api-key-guide">
    <button class="api-key-guide__toggle" @click="isExpanded = !isExpanded">
      <span>{{ isExpanded ? '▼' : '▶' }}</span>
      <span>Làm sao để lấy API Key miễn phí?</span>
    </button>

    <Transition name="expand">
      <div v-if="isExpanded" class="api-key-guide__content">
        <div class="api-key-guide__steps">
          <div class="api-key-guide__step">
            <div class="api-key-guide__step-number">1</div>
            <div class="api-key-guide__step-content">
              <h4>Truy cập Google AI Studio</h4>
              <p>
                Mở trình duyệt và truy cập:
                <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer">
                  https://makersuite.google.com/app/apikey
                </a>
              </p>
            </div>
          </div>

          <div class="api-key-guide__step">
            <div class="api-key-guide__step-number">2</div>
            <div class="api-key-guide__step-content">
              <h4>Đăng nhập tài khoản Google</h4>
              <p>Sử dụng tài khoản Google của bạn để đăng nhập</p>
            </div>
          </div>

          <div class="api-key-guide__step">
            <div class="api-key-guide__step-number">3</div>
            <div class="api-key-guide__step-content">
              <h4>Tạo API Key</h4>
              <p>Nhấn nút <strong>"Create API Key"</strong> hoặc <strong>"Get API Key"</strong></p>
            </div>
          </div>

          <div class="api-key-guide__step">
            <div class="api-key-guide__step-number">4</div>
            <div class="api-key-guide__step-content">
              <h4>Copy và Paste</h4>
              <p>Copy API Key (bắt đầu với <code>AIza...</code>) và paste vào ô bên trên</p>
            </div>
          </div>
        </div>

        <div class="api-key-guide__note">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path fill-rule="evenodd" d="M8 15A7 7 0 108 1a7 7 0 000 14zm0 1A8 8 0 108 0a8 8 0 000 16z"/>
            <path d="M8.93 6.588l-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533L8.93 6.588z"/>
            <circle cx="8" cy="4.5" r="1"/>
          </svg>
          <p>
            <strong>Lưu ý:</strong> API Key của Google Gemini hoàn toàn miễn phí với giới hạn sử dụng hợp lý.
            Không chia sẻ key của bạn với người khác.
          </p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isExpanded = ref(false)
</script>

<style scoped>
.api-key-guide {
  width: 100%;
  max-width: 600px;
}

.api-key-guide__toggle {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  width: 100%;
  padding: var(--spacing-4);
  background-color: var(--color-background-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  color: var(--color-primary);
  transition: all var(--transition-base);
  text-align: left;
}

.api-key-guide__toggle:hover {
  background-color: var(--color-background-tertiary);
  border-color: var(--color-primary);
}

.api-key-guide__content {
  margin-top: var(--spacing-4);
  padding: var(--spacing-6);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.api-key-guide__steps {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.api-key-guide__step {
  display: flex;
  gap: var(--spacing-4);
}

.api-key-guide__step-number {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-primary);
  color: white;
  border-radius: 50%;
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-sm);
}

.api-key-guide__step-content h4 {
  margin: 0 0 var(--spacing-2) 0;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.api-key-guide__step-content p {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
}

.api-key-guide__step-content a {
  color: var(--color-primary);
  text-decoration: underline;
  word-break: break-all;
}

.api-key-guide__step-content code {
  padding: 2px 6px;
  background-color: var(--color-background-secondary);
  border-radius: var(--radius-sm);
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 0.9em;
}

.api-key-guide__note {
  margin-top: var(--spacing-6);
  padding: var(--spacing-4);
  background-color: #fef3c7;
  border-radius: var(--radius-lg);
  display: flex;
  gap: var(--spacing-3);
  align-items: flex-start;
}

.api-key-guide__note svg {
  flex-shrink: 0;
  color: var(--color-warning);
  margin-top: 2px;
}

.api-key-guide__note p {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.api-key-guide__note strong {
  color: var(--color-text-primary);
}

/* Expand Transition */
.expand-enter-active,
.expand-leave-active {
  transition: all var(--transition-slow);
  overflow: hidden;
}

.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  max-height: 0;
}

.expand-enter-to,
.expand-leave-from {
  opacity: 1;
  max-height: 1000px;
}
</style>
