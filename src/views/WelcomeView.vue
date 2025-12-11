<template>
  <div class="welcome-view">
    <div class="welcome-view__container">
      <!-- Hero Section -->
      <div class="welcome-view__hero">
        <div class="welcome-view__icon">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" rx="16" fill="url(#gradient)"/>
            <path d="M32 16L38 28H26L32 16Z" fill="white" opacity="0.9"/>
            <rect x="20" y="32" width="24" height="16" rx="2" fill="white" opacity="0.9"/>
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#F79A19"/>
                <stop offset="100%" stop-color="#FFE52A"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        <h1 class="welcome-view__title">Flashcard Quiz Generator</h1>
        <p class="welcome-view__subtitle">
          Tạo bài trắc nghiệm từ tài liệu PDF/DOCX của bạn bằng AI
        </p>
      </div>

      <!-- Error Message -->
      <ErrorMessage
        v-if="errorMessage"
        :message="errorMessage"
        type="error"
        dismissible
        @dismiss="errorMessage = ''"
      />

      <!-- API Key Input -->
      <ApiKeyInput @submit="handleApiKeySubmit" />

      <!-- Guide -->
      <ApiKeyGuide />

      <!-- Features -->
      <div class="welcome-view__features">
        <div class="welcome-view__feature">
          <div class="welcome-view__feature-icon">🚀</div>
          <h3>Nhanh chóng</h3>
          <p>Tạo quiz chỉ trong vài giây với AI</p>
        </div>
        <div class="welcome-view__feature">
          <div class="welcome-view__feature-icon">🔒</div>
          <h3>Bảo mật</h3>
          <p>Dữ liệu chỉ lưu trên trình duyệt của bạn</p>
        </div>
        <div class="welcome-view__feature">
          <div class="welcome-view__feature-icon">💯</div>
          <h3>Chính xác</h3>
          <p>Giữ nguyên nội dung câu hỏi gốc</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserSessionStore } from '../stores/userSession'
import { initializeGemini, testApiKey } from '../services/geminiApi'
import ApiKeyInput from '../components/welcome/ApiKeyInput.vue'
import ApiKeyGuide from '../components/welcome/ApiKeyGuide.vue'
import ErrorMessage from '../components/common/ErrorMessage.vue'

const router = useRouter()
const userSessionStore = useUserSessionStore()
const errorMessage = ref('')

const handleApiKeySubmit = async (apiKey, callback) => {
  try {
    errorMessage.value = ''
    
    // Validate và lưu API Key
    const success = userSessionStore.setApiKey(apiKey)
    
    if (!success) {
      callback(userSessionStore.error)
      return
    }

    // Test API Key
    const isValid = await testApiKey(apiKey)
    
    if (!isValid) {
      userSessionStore.clearApiKey()
      callback('API Key không hợp lệ. Vui lòng kiểm tra lại.')
      return
    }

    // Initialize Gemini
    initializeGemini(apiKey)
    
    // Redirect to input page
    router.push({ name: 'input' })
  } catch (error) {
    console.error('Error validating API Key:', error)
    callback('Có lỗi xảy ra khi kiểm tra API Key. Vui lòng thử lại.')
  }
}
</script>

<style scoped>
.welcome-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-8) var(--spacing-4);
  background: linear-gradient(135deg, #F79A19 0%, #FFE52A 100%);
  position: relative;
  overflow: hidden;
}

.welcome-view::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="2" fill="white" opacity="0.1"/></svg>');
  background-size: 50px 50px;
  pointer-events: none;
}

.welcome-view__container {
  position: relative;
  z-index: 1;
  max-width: 600px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-8);
}

.welcome-view__hero {
  text-align: center;
  animation: fadeIn 0.6s ease-out;
}

.welcome-view__icon {
  margin-bottom: var(--spacing-6);
  animation: bounce 2s ease-in-out infinite;
}

.welcome-view__title {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: white;
  margin-bottom: var(--spacing-3);
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.welcome-view__subtitle {
  font-size: var(--font-size-lg);
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  line-height: var(--line-height-relaxed);
}

.welcome-view__features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: var(--spacing-6);
  width: 100%;
  margin-top: var(--spacing-4);
}

.welcome-view__feature {
  background-color: rgba(155, 175, 6, 0.95);
  padding: var(--spacing-6);
  border-radius: var(--radius-xl);
  text-align: center;
  box-shadow: var(--shadow-lg);
  transition: transform var(--transition-base);
  animation: slideInUp 0.6s ease-out backwards;
}

.welcome-view__feature:nth-child(1) {
  animation-delay: 0.1s;
}

.welcome-view__feature:nth-child(2) {
  animation-delay: 0.2s;
}

.welcome-view__feature:nth-child(3) {
  animation-delay: 0.3s;
}

.welcome-view__feature:hover {
  transform: translateY(-4px);
}

.welcome-view__feature-icon {
  font-size: 2.5rem;
  margin-bottom: var(--spacing-3);
}

.welcome-view__feature h3 {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-2);
}

.welcome-view__feature p {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

@media (max-width: 768px) {
  .welcome-view__title {
    font-size: var(--font-size-3xl);
  }
  
  .welcome-view__subtitle {
    font-size: var(--font-size-base);
  }
  
  .welcome-view__features {
    grid-template-columns: 1fr;
  }
}
</style>
