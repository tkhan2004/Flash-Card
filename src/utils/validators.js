// Validation Functions

/**
 * Validate Google Gemini API Key format
 * @param {string} key - API Key cần validate
 * @returns {object} { valid: boolean, error: string }
 */
export function validateApiKey(key) {
    if (!key || typeof key !== 'string') {
        return {
            valid: false,
            error: 'API Key không được để trống'
        }
    }

    const trimmedKey = key.trim()

    if (trimmedKey.length < 20) {
        return {
            valid: false,
            error: 'API Key quá ngắn, vui lòng kiểm tra lại'
        }
    }

    // Google API Keys thường bắt đầu với AIza
    if (!trimmedKey.startsWith('AIza')) {
        return {
            valid: false,
            error: 'API Key không đúng định dạng (phải bắt đầu với "AIza")'
        }
    }

    return {
        valid: true,
        error: null
    }
}

/**
 * Validate uploaded file
 * @param {File} file - File cần validate
 * @returns {object} { valid: boolean, error: string }
 */
export function validateFile(file) {
    if (!file) {
        return {
            valid: false,
            error: 'Vui lòng chọn file'
        }
    }

    // Kiểm tra loại file
    const allowedTypes = [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword'
    ]

    const allowedExtensions = ['.pdf', '.docx', '.doc']
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'))

    if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
        return {
            valid: false,
            error: 'Chỉ hỗ trợ file PDF hoặc DOCX'
        }
    }

    // Kiểm tra kích thước file (max 10MB)
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (file.size > maxSize) {
        return {
            valid: false,
            error: 'File quá lớn (tối đa 10MB)'
        }
    }

    return {
        valid: true,
        error: null
    }
}

/**
 * Validate quiz configuration
 * @param {object} config - Quiz config object
 * @returns {object} { valid: boolean, error: string }
 */
export function validateQuizConfig(config) {
    if (!config) {
        return {
            valid: false,
            error: 'Cấu hình không hợp lệ'
        }
    }

    const { numberOfQuestions, numberOfQuizzes } = config

    if (numberOfQuestions && (numberOfQuestions < 1 || numberOfQuestions > 100)) {
        return {
            valid: false,
            error: 'Số câu hỏi phải từ 1 đến 100'
        }
    }

    if (numberOfQuizzes && (numberOfQuizzes < 1 || numberOfQuizzes > 10)) {
        return {
            valid: false,
            error: 'Số đề thi phải từ 1 đến 10'
        }
    }

    return {
        valid: true,
        error: null
    }
}

/**
 * Validate text input
 * @param {string} text - Text cần validate
 * @returns {object} { valid: boolean, error: string }
 */
export function validateTextInput(text) {
    if (!text || typeof text !== 'string') {
        return {
            valid: false,
            error: 'Vui lòng nhập nội dung'
        }
    }

    const trimmedText = text.trim()

    if (trimmedText.length < 50) {
        return {
            valid: false,
            error: 'Nội dung quá ngắn (tối thiểu 50 ký tự)'
        }
    }

    if (trimmedText.length > 50000) {
        return {
            valid: false,
            error: 'Nội dung quá dài (tối đa 50,000 ký tự)'
        }
    }

    return {
        valid: true,
        error: null
    }
}
