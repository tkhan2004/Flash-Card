// localStorage Helper Functions

const STORAGE_KEYS = {
  API_KEY: 'flashcard_api_key',
  QUIZ_DATA: 'flashcard_quiz_data',
  QUIZ_PROGRESS: 'flashcard_quiz_progress',
  SESSION: 'flashcard_session'
}

/**
 * Lưu dữ liệu vào localStorage
 * @param {string} key - Key để lưu
 * @param {any} value - Giá trị cần lưu (sẽ được JSON.stringify)
 */
export function saveToStorage(key, value) {
  try {
    const serialized = JSON.stringify(value)
    localStorage.setItem(key, serialized)
    return true
  } catch (error) {
    console.error('Error saving to localStorage:', error)
    return false
  }
}

/**
 * Lấy dữ liệu từ localStorage
 * @param {string} key - Key cần lấy
 * @param {any} defaultValue - Giá trị mặc định nếu không tìm thấy
 */
export function loadFromStorage(key, defaultValue = null) {
  try {
    const item = localStorage.getItem(key)
    if (item === null) {
      return defaultValue
    }
    return JSON.parse(item)
  } catch (error) {
    console.error('Error loading from localStorage:', error)
    return defaultValue
  }
}

/**
 * Xóa một item khỏi localStorage
 * @param {string} key - Key cần xóa
 */
export function removeFromStorage(key) {
  try {
    localStorage.removeItem(key)
    return true
  } catch (error) {
    console.error('Error removing from localStorage:', error)
    return false
  }
}

/**
 * Xóa toàn bộ dữ liệu của app khỏi localStorage
 */
export function clearStorage() {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
    return true
  } catch (error) {
    console.error('Error clearing localStorage:', error)
    return false
  }
}

/**
 * Kiểm tra xem localStorage có khả dụng không
 */
export function isStorageAvailable() {
  try {
    const test = '__storage_test__'
    localStorage.setItem(test, test)
    localStorage.removeItem(test)
    return true
  } catch (error) {
    return false
  }
}

export { STORAGE_KEYS }
