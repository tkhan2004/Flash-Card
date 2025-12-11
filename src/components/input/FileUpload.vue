<template>
  <div
    class="file-upload"
    :class="{ 'file-upload--dragover': isDragOver, 'file-upload--has-file': files.length > 0 }"
    @drop.prevent="handleDrop"
    @dragover.prevent="isDragOver = true"
    @dragleave.prevent="isDragOver = false"
  >
    <input
      ref="fileInput"
      type="file"
      accept=".pdf,.docx,.doc"
      multiple
      class="file-upload__input"
      @change="handleFileSelect"
    />

    <div v-if="files.length === 0" class="file-upload__placeholder" @click="openFilePicker">
      <svg class="file-upload__icon" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor">
        <path d="M24 16v16m-8-8h16" stroke-width="2" stroke-linecap="round"/>
        <rect x="8" y="8" width="32" height="32" rx="4" stroke-width="2"/>
      </svg>
      <p class="file-upload__text">
        <strong>Kéo thả file vào đây</strong> hoặc click để chọn (Có thể chọn nhiều file - VD: file câu hỏi + file đáp án)
      </p>
      <p class="file-upload__hint">Hỗ trợ PDF, DOCX (tối đa 10MB/file, tối đa 3 files)</p>
    </div>

    <div v-else class="file-upload__files">
      <div
        v-for="(file, index) in files"
        :key="index"
        class="file-upload__file"
      >
        <div class="file-upload__file-icon">
          <svg v-if="file.type === 'application/pdf'" width="32" height="32" viewBox="0 0 32 32" fill="currentColor">
            <path d="M20 2H8a2 2 0 00-2 2v24a2 2 0 002 2h16a2 2 0 002-2V8l-6-6z"/>
            <path d="M20 2v6h6" fill="white"/>
          </svg>
          <svg v-else width="32" height="32" viewBox="0 0 32 32" fill="currentColor">
            <path d="M20 2H8a2 2 0 00-2 2v24a2 2 0 002 2h16a2 2 0 002-2V8l-6-6z"/>
            <path d="M20 2v6h6" fill="white"/>
          </svg>
        </div>
        <div class="file-upload__file-info">
          <p class="file-upload__file-name">{{ file.name }}</p>
          <p class="file-upload__file-size">{{ formatFileSize(file.size) }}</p>
        </div>
        <button class="file-upload__remove" @click="removeFile(index)" type="button">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
          </svg>
        </button>
      </div>
    </div>

    <ErrorMessage v-if="error" :message="error" type="error" dismissible @dismiss="error = ''" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { validateFile } from '../../utils/validators'
import ErrorMessage from '../common/ErrorMessage.vue'

const emit = defineEmits(['file-selected', 'files-selected'])

const fileInput = ref(null)
const files = ref([])
const isDragOver = ref(false)
const error = ref('')

const openFilePicker = () => {
  fileInput.value?.click()
}

const handleFileSelect = (event) => {
  const selectedFiles = Array.from(event.target.files || [])
  if (selectedFiles.length > 0) {
    processFiles(selectedFiles)
  }
}

const handleDrop = (event) => {
  isDragOver.value = false
  const droppedFiles = Array.from(event.dataTransfer.files || [])
  if (droppedFiles.length > 0) {
    processFiles(droppedFiles)
  }
}

const processFiles = (selectedFiles) => {
  error.value = ''
  
  // Giới hạn tối đa 3 files
  if (selectedFiles.length > 3) {
    error.value = 'Chỉ được chọn tối đa 3 files'
    return
  }
  
  // Validate từng file
  const validFiles = []
  for (const file of selectedFiles) {
    const validation = validateFile(file)
    if (!validation.valid) {
      error.value = validation.error
      return
    }
    validFiles.push(file)
  }
  
  files.value = validFiles
  emit('files-selected', validFiles)
  // Backward compatibility - emit first file
  emit('file-selected', validFiles[0])
}

const removeFile = (index) => {
  files.value.splice(index, 1)
  error.value = ''
  
  if (files.value.length === 0 && fileInput.value) {
    fileInput.value.value = ''
    emit('file-selected', null)
    emit('files-selected', [])
  } else {
    emit('files-selected', files.value)
    emit('file-selected', files.value[0])
  }
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}
</script>

<style scoped>
.file-upload {
  width: 100%;
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--spacing-8);
  transition: all var(--transition-base);
  background-color: var(--color-surface);
}

.file-upload--dragover {
  border-color: var(--color-primary);
  background-color: var(--color-background-secondary);
}

.file-upload--has-file {
  border-style: solid;
  padding: var(--spacing-6);
}

.file-upload__input {
  display: none;
}

.file-upload__placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-4);
  cursor: pointer;
  text-align: center;
}

.file-upload__icon {
  color: var(--color-primary);
}

.file-upload__text {
  margin: 0;
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
}

.file-upload__text strong {
  color: var(--color-primary);
}

.file-upload__hint {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
}

.file-upload__file {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
  background-color: var(--color-background-secondary);
  border-radius: var(--radius-lg);
}

.file-upload__file-icon {
  flex-shrink: 0;
  color: var(--color-error);
}

.file-upload__file-info {
  flex: 1;
  min-width: 0;
}

.file-upload__file-name {
  margin: 0 0 var(--spacing-1) 0;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.file-upload__file-size {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
}

.file-upload__remove {
  flex-shrink: 0;
  background: none;
  border: none;
  padding: var(--spacing-2);
  cursor: pointer;
  color: var(--color-text-tertiary);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.file-upload__remove:hover {
  background-color: var(--color-error-light);
  color: var(--color-error);
}
</style>
