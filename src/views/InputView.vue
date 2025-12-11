<template>
  <div class="input-view">
    <div class="container">
      <!-- Header -->
      <div class="input-view__header">
        <h1>Tạo Quiz Mới</h1>
        <div class="input-view__user-info">
          <span>API Key: {{ userSessionStore.maskedApiKey }}</span>
          <button class="input-view__logout" @click="handleLogout">
            Đăng xuất
          </button>
        </div>
      </div>

      <!-- Error Message -->
      <ErrorMessage
        v-if="errorMessage"
        :message="errorMessage"
        type="error"
        dismissible
        @dismiss="errorMessage = ''"
      />

      <!-- Tabs -->
      <div class="input-view__tabs">
        <button
          :class="['input-view__tab', { 'input-view__tab--active': activeTab === 'file' }]"
          @click="activeTab = 'file'"
        >
          📄 Upload File
        </button>
        <button
          :class="['input-view__tab', { 'input-view__tab--active': activeTab === 'text' }]"
          @click="activeTab = 'text'"
        >
          📝 Paste Text
        </button>
      </div>

      <!-- Tab Content -->
      <div class="input-view__content">
        <FileUpload v-if="activeTab === 'file'" @file-selected="handleFileSelected" />
        <TextInput v-else @text-changed="handleTextChanged" />
      </div>

      <!-- Quiz Config -->
      <QuizConfig @config-changed="handleConfigChanged" />

      <!-- Actions -->
      <div class="input-view__actions">
        <AppButton
          variant="primary"
          size="lg"
          :loading="isGenerating"
          :disabled="!canGenerate"
          @click="handleGenerate"
        >
          {{ isGenerating ? 'Đang tạo quiz...' : 'Tạo Quiz' }}
        </AppButton>
      </div>

      <!-- Loading Modal -->
      <AppModal v-model="isGenerating" title="Đang tạo quiz" :close-on-overlay="false">
        <div class="input-view__loading">
          <LoadingSpinner size="lg" text="AI đang phân tích tài liệu và tạo câu hỏi..." />
          <p class="input-view__loading-hint">Quá trình này có thể mất vài giây đến vài phút tùy độ dài tài liệu.</p>
        </div>
      </AppModal>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserSessionStore } from '../stores/userSession'
import { useQuizDataStore } from '../stores/quizData'
import { parsePDF } from '../services/pdfParser'
import { parseDOCX } from '../services/docxParser'
import { generateQuiz, generateTOEICQuiz, initializeGemini } from '../services/geminiApi'
import { buildTOEICReadingPrompt, parseTOEICReadingResponse } from '../services/promptBuilder'
import FileUpload from '../components/input/FileUpload.vue'
import TextInput from '../components/input/TextInput.vue'
import QuizConfig from '../components/input/QuizConfig.vue'
import AppButton from '../components/common/AppButton.vue'
import AppModal from '../components/common/AppModal.vue'
import LoadingSpinner from '../components/common/LoadingSpinner.vue'
import ErrorMessage from '../components/common/ErrorMessage.vue'

const router = useRouter()
const userSessionStore = useUserSessionStore()
const quizDataStore = useQuizDataStore()

const activeTab = ref('file')
const selectedFile = ref(null)
const pastedText = ref('')
const quizConfig = ref({
  numberOfQuestions: 10,
  numberOfQuizzes: 1,
  customPrompt: ''
})
const isGenerating = ref(false)
const errorMessage = ref('')

const canGenerate = computed(() => {
  return (selectedFile.value !== null || pastedText.value.trim().length >= 50) && !isGenerating.value
})

const handleFileSelected = (file) => {
  selectedFile.value = file
  errorMessage.value = ''
}

const handleTextChanged = (text) => {
  pastedText.value = text
  errorMessage.value = ''
}

const handleConfigChanged = (config) => {
  quizConfig.value = config
}

const handleLogout = () => {
  userSessionStore.clearApiKey()
  quizDataStore.clearQuiz()
  router.push({ name: 'welcome' })
}

const handleGenerate = async () => {
  try {
    isGenerating.value = true
    errorMessage.value = ''

    // Initialize Gemini nếu chưa
    if (userSessionStore.apiKey) {
      initializeGemini(userSessionStore.apiKey)
    }

    // Lấy nội dung
    let content = ''
    
    if (activeTab.value === 'file' && selectedFile.value) {
      // Parse file
      if (selectedFile.value.type === 'application/pdf') {
        content = await parsePDF(selectedFile.value)
      } else {
        content = await parseDOCX(selectedFile.value)
      }
    } else {
      content = pastedText.value
    }

    if (!content || content.trim().length < 50) {
      throw new Error('Nội dung quá ngắn. Vui lòng cung cấp nhiều nội dung hơn.')
    }

    // Lưu source content
    quizDataStore.setSourceContent(content)
    quizDataStore.setQuizConfig(quizConfig.value)

    // Set timer config nếu enabled
    if (quizConfig.value.timerEnabled) {
      quizDataStore.setTimerConfig({
        enabled: true,
        totalMinutes: quizConfig.value.timerMinutes || 75
      })
    } else {
      quizDataStore.setTimerConfig({ enabled: false, totalMinutes: 0 })
    }

    // Check if TOEIC mode
    if (quizConfig.value.toeicMode) {
      // TOEIC Reading mode
      quizDataStore.quizMode = 'toeic-reading'
      
      // Generate TOEIC quiz
      const passages = await generateTOEICQuiz(content, quizConfig.value)
      
      if (!passages || passages.length === 0) {
        throw new Error('Không thể tạo passages từ nội dung này. Vui lòng thử lại.')
      }
      
      // Lưu passages vào store
      quizDataStore.passages = passages
      quizDataStore.currentPassageIndex = 0
      quizDataStore.passageAnswers = {}
    } else {
      // Standard mode
      quizDataStore.quizMode = 'standard'
      
      // Generate quiz
      const questions = await generateQuiz(content, quizConfig.value)

      if (!questions || questions.length === 0) {
        throw new Error('Không thể tạo câu hỏi từ nội dung này. Vui lòng thử lại.')
      }

      // Lưu questions vào store
      quizDataStore.setQuestions(questions)
    }

    // Redirect to quiz
    router.push({ name: 'quiz' })
  } catch (error) {
    console.error('Error generating quiz:', error)
    errorMessage.value = error.message || 'Có lỗi xảy ra khi tạo quiz. Vui lòng thử lại.'
  } finally {
    isGenerating.value = false
  }
}
</script>

<style scoped>
.input-view {
  min-height: 100vh;
  padding: var(--spacing-8) 0;
  background-color: var(--color-background);
}

.input-view__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-8);
  flex-wrap: wrap;
  gap: var(--spacing-4);
}

.input-view__header h1 {
  margin: 0;
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

.input-view__user-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.input-view__logout {
  background: none;
  border: 1px solid var(--color-border);
  padding: var(--spacing-2) var(--spacing-4);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
  cursor: pointer;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.input-view__logout:hover {
  background-color: var(--color-background-secondary);
  border-color: var(--color-error);
  color: var(--color-error);
}

.input-view__tabs {
  display: flex;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-6);
  border-bottom: 2px solid var(--color-border);
}

.input-view__tab {
  background: none;
  border: none;
  padding: var(--spacing-4) var(--spacing-6);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: all var(--transition-base);
}

.input-view__tab:hover {
  color: var(--color-text-primary);
}

.input-view__tab--active {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
}

.input-view__content {
  margin-bottom: var(--spacing-8);
}

.input-view__actions {
  display: flex;
  justify-content: center;
  margin-top: var(--spacing-8);
}

.input-view__loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-6);
  padding: var(--spacing-8);
}

.input-view__loading-hint {
  margin: 0;
  text-align: center;
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
  max-width: 400px;
}

@media (max-width: 768px) {
  .input-view__header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .input-view__header h1 {
    font-size: var(--font-size-2xl);
  }
}
</style>
