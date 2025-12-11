// Gemini API Service - Gọi Google Gemini API để tạo quiz

import { GoogleGenerativeAI } from '@google/generative-ai'
import { buildQuizPrompt, parseQuizResponse, buildTOEICReadingPrompt, parseTOEICReadingResponse } from './promptBuilder'

let genAI = null
let model = null

/**
 * Khởi tạo Gemini client với API Key
 * @param {string} apiKey - Google Gemini API Key
 */
export function initializeGemini(apiKey) {
    try {
        genAI = new GoogleGenerativeAI(apiKey)
        // Sử dụng gemini-2.5-flash (model mới nhất, hỗ trợ 1M tokens)
        model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })
        return true
    } catch (error) {
        console.error('Error initializing Gemini:', error)
        throw new Error(`Không thể khởi tạo Gemini: ${error.message}`)
    }
}

/**
 * Kiểm tra xem Gemini đã được khởi tạo chưa
 */
export function isGeminiInitialized() {
    return genAI !== null && model !== null
}

/**
 * Tạo quiz từ nội dung
 * @param {string} content - Nội dung tài liệu
 * @param {object} config - Cấu hình quiz
 * @returns {Promise<Array>} - Mảng câu hỏi
 */
export async function generateQuiz(content, config = {}) {
    if (!isGeminiInitialized()) {
        throw new Error('Gemini chưa được khởi tạo. Vui lòng nhập API Key.')
    }

    try {
        // Xây dựng prompt
        const prompt = buildQuizPrompt(content, config)

        // Gọi API với retry logic
        let lastError = null
        const maxRetries = 3

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                console.log(`Attempt ${attempt}/${maxRetries}: Calling Gemini API...`)

                const result = await model.generateContent(prompt)
                const response = await result.response
                const text = response.text()

                console.log('Gemini response received:', text.substring(0, 200))

                // Parse response
                const questions = parseQuizResponse(text)

                console.log(`Successfully generated ${questions.length} questions`)

                return questions
            } catch (error) {
                lastError = error
                console.error(`Attempt ${attempt} failed:`, error)

                // Nếu là lỗi rate limit hoặc network, retry
                if (attempt < maxRetries && (
                    error.message.includes('rate limit') ||
                    error.message.includes('network') ||
                    error.message.includes('timeout')
                )) {
                    // Đợi 2 giây trước khi retry
                    await new Promise(resolve => setTimeout(resolve, 2000))
                    continue
                }

                // Nếu là lỗi khác hoặc đã hết retry, throw
                throw error
            }
        }

        throw lastError
    } catch (error) {
        console.error('Error generating quiz:', error)

        // Tạo error message thân thiện hơn
        let errorMessage = 'Không thể tạo quiz'

        if (error.message.includes('API key')) {
            errorMessage = 'API Key không hợp lệ. Vui lòng kiểm tra lại.'
        } else if (error.message.includes('rate limit')) {
            errorMessage = 'Đã vượt quá giới hạn API. Vui lòng thử lại sau vài phút.'
        } else if (error.message.includes('parse')) {
            errorMessage = 'AI trả về dữ liệu không đúng format. Vui lòng thử lại.'
        } else if (error.message.includes('network') || error.message.includes('timeout')) {
            errorMessage = 'Lỗi kết nối. Vui lòng kiểm tra internet và thử lại.'
        } else {
            errorMessage = `Lỗi: ${error.message}`
        }

        throw new Error(errorMessage)
    }
}

/**
 * Test API Key có hoạt động không
 * @param {string} apiKey - API Key cần test
 * @returns {Promise<boolean>} - True nếu key hợp lệ
 */
export async function testApiKey(apiKey) {
    try {
        const testGenAI = new GoogleGenerativeAI(apiKey)
        const testModel = testGenAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

        // Gọi API với prompt đơn giản
        const result = await testModel.generateContent('Hello')
        await result.response

        return true
    } catch (error) {
        console.error('API Key test failed:', error)
        return false
    }
}

/**
 * Generate TOEIC Reading quiz
 */
export async function generateTOEICQuiz(content, config = {}) {
    if (!isGeminiInitialized()) {
        throw new Error('Gemini chưa được khởi tạo. Vui lòng kiểm tra API Key.')
    }

    try {
        const prompt = buildTOEICReadingPrompt(content, config)
        const result = await model.generateContent(prompt)
        const responseText = result.response.text()
        const passages = parseTOEICReadingResponse(responseText)
        return passages
    } catch (error) {
        console.error('Error generating TOEIC quiz:', error)
        throw new Error(`Không thể tạo TOEIC quiz: ${error.message}`)
    }
}
