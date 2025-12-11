// Prompt Builder - Xây dựng prompt cho Gemini API

/**
 * Xây dựng prompt để tạo quiz từ nội dung
 * @param {string} content - Nội dung tài liệu
 * @param {object} config - Cấu hình quiz
 * @returns {string} - Prompt hoàn chỉnh
 */
export function buildQuizPrompt(content, config = {}) {
    const {
        numberOfQuestions = 10,
        numberOfQuizzes = 1,
        customPrompt = ''
    } = config

    // Nếu có custom prompt, ưu tiên sử dụng
    if (customPrompt && customPrompt.trim()) {
        return `
Dựa trên nội dung tài liệu dưới đây, hãy tạo câu hỏi trắc nghiệm theo yêu cầu sau:

${customPrompt}

**QUY TẮC NGHIÊM NGẶT:**
1. TUYỆT ĐỐI KHÔNG thay đổi nội dung câu hỏi và đáp án gốc nếu tài liệu đã có sẵn
2. CHỈ trích xuất và định dạng lại thành JSON
3. Nếu tài liệu không có câu hỏi sẵn, hãy tạo câu hỏi dựa trên nội dung quan trọng
4. Mỗi câu hỏi phải có 4 đáp án (A, B, C, D)
5. Phải chỉ rõ đáp án đúng
6. Nếu có, thêm giải thích cho đáp án đúng

**FORMAT JSON YÊU CẦU:**
Trả về một mảng JSON với format sau (KHÔNG thêm markdown code block):
[
  {
    "question": "Nội dung câu hỏi",
    "options": ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
    "correctAnswer": 0,
    "explanation": "Giải thích tại sao đáp án này đúng (optional)"
  }
]

**NỘI DUNG TÀI LIỆU:**
${content}
`
    }

    // Default prompt
    return `
Dựa trên nội dung tài liệu dưới đây, hãy tạo ${numberOfQuestions} câu hỏi trắc nghiệm.

**QUY TẮC NGHIÊM NGẶT:**
1. TUYỆT ĐỐI KHÔNG thay đổi nội dung câu hỏi và đáp án gốc nếu tài liệu đã có sẵn
2. CHỈ trích xuất và định dạng lại thành JSON
3. Nếu tài liệu không có câu hỏi sẵn, hãy tạo câu hỏi dựa trên các khái niệm, định nghĩa, và thông tin quan trọng
4. Mỗi câu hỏi phải có 4 đáp án (A, B, C, D)
5. Phải chỉ rõ đáp án đúng (index từ 0-3)
6. Nếu có thể, thêm giải thích cho đáp án đúng
7. Câu hỏi phải đa dạng về độ khó (dễ, trung bình, khó)
8. Ưu tiên câu hỏi về kiến thức quan trọng, không hỏi chi tiết nhỏ không đáng kể

**FORMAT JSON YÊU CẦU:**
Trả về một mảng JSON với format sau (KHÔNG thêm markdown code block, CHỈ trả về JSON thuần):
[
  {
    "question": "Nội dung câu hỏi",
    "options": ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
    "correctAnswer": 0,
    "explanation": "Giải thích tại sao đáp án này đúng"
  }
]

**NỘI DUNG TÀI LIỆU:**
${content}

Hãy tạo đúng ${numberOfQuestions} câu hỏi và trả về ĐÚNG format JSON như yêu cầu.
`
}

/**
 * Parse JSON response từ Gemini
 * @param {string} response - Response text từ Gemini
 * @returns {Array} - Mảng câu hỏi đã parse
 */
export function parseQuizResponse(response) {
    try {
        // Remove markdown code blocks nếu có
        let cleanedResponse = response.trim()

        // Remove ```json và ``` nếu có
        cleanedResponse = cleanedResponse.replace(/^```json\s*/i, '')
        cleanedResponse = cleanedResponse.replace(/^```\s*/i, '')
        cleanedResponse = cleanedResponse.replace(/\s*```$/i, '')

        // Parse JSON
        const questions = JSON.parse(cleanedResponse)

        // Validate format
        if (!Array.isArray(questions)) {
            throw new Error('Response không phải là mảng')
        }

        // Validate từng câu hỏi
        questions.forEach((q, index) => {
            if (!q.question || typeof q.question !== 'string') {
                throw new Error(`Câu hỏi ${index + 1} không hợp lệ: thiếu nội dung câu hỏi`)
            }

            if (!Array.isArray(q.options) || q.options.length !== 4) {
                throw new Error(`Câu hỏi ${index + 1} không hợp lệ: phải có đúng 4 đáp án`)
            }

            if (typeof q.correctAnswer !== 'number' || q.correctAnswer < 0 || q.correctAnswer > 3) {
                throw new Error(`Câu hỏi ${index + 1} không hợp lệ: correctAnswer phải từ 0-3`)
            }
        })

        return questions
    } catch (error) {
        console.error('Error parsing quiz response:', error)
        throw new Error(`Không thể parse response từ AI: ${error.message}`)
    }
}

/**
 * Template prompts có sẵn
 */
export const PROMPT_TEMPLATES = [
    {
        id: 'random',
        name: 'Câu hỏi ngẫu nhiên',
        description: 'Tạo câu hỏi ngẫu nhiên từ toàn bộ tài liệu',
        prompt: 'Tạo {n} câu hỏi trắc nghiệm ngẫu nhiên từ toàn bộ nội dung tài liệu'
    },
    {
        id: 'by_chapter',
        name: 'Theo từng chương',
        description: 'Tạo nhiều đề, mỗi đề cho một chương',
        prompt: 'Tài liệu có {chapters} chương. Hãy tạo {chapters} đề thi, mỗi đề {n} câu hỏi cho từng chương'
    },
    {
        id: 'concepts',
        name: 'Tập trung khái niệm',
        description: 'Câu hỏi về các khái niệm và định nghĩa quan trọng',
        prompt: 'Tạo {n} câu hỏi tập trung vào các khái niệm, định nghĩa và thuật ngữ quan trọng'
    },
    {
        id: 'application',
        name: 'Câu hỏi ứng dụng',
        description: 'Câu hỏi về cách áp dụng kiến thức',
        prompt: 'Tạo {n} câu hỏi về cách áp dụng kiến thức vào tình huống thực tế'
    },
    {
        id: 'mixed',
        name: 'Hỗn hợp độ khó',
        description: 'Kết hợp câu dễ, trung bình và khó',
        prompt: 'Tạo {n} câu hỏi với độ khó đa dạng: 30% dễ, 50% trung bình, 20% khó'
    },
    {
        id: 'toeic-reading',
        name: 'TOEIC Reading',
        description: 'Format đề thi TOEIC Reading với passages',
        prompt: 'Tạo đề thi TOEIC Reading với passages, mỗi passage có 3-4 câu hỏi'
    }
]

/**
 * Build TOEIC Reading prompt
 */
export function buildTOEICReadingPrompt(content, config = {}) {
    const { numberOfQuestions = 100 } = config
    const estimatedPassages = Math.ceil(numberOfQuestions / 4)

    return `
Bạn là chuyên gia tạo đề thi TOEIC Reading.
Phân tích nội dung và tạo đề thi TOEIC Reading theo format chuẩn:

**QUY TẮC:**
1. Nhóm câu hỏi theo đoạn văn (passage)
2. Mỗi passage có 3-4 câu hỏi
3. Tổng cộng khoảng ${numberOfQuestions} câu hỏi (${estimatedPassages} passages)
4. Câu hỏi theo dạng TOEIC: main idea, detail, inference, vocabulary, NOT/TRUE questions
5. Đoạn văn có thể là: email, thông báo, bài báo, quảng cáo, v.v.

**FORMAT JSON YÊU CẦU:**
Trả về JSON với format sau (KHÔNG thêm markdown code block):
{
  "passages": [
    {
      "passage": "Đoạn văn gốc từ tài liệu (giữ nguyên hoặc tạo mới nếu cần)...",
      "questions": [
        {
          "question": "What is the main purpose of this passage?",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correctAnswer": 0,
          "explanation": "Giải thích..."
        }
      ]
    }
  ]
}

**NỘI DUNG TÀI LIỆU:**
${content}

Hãy tạo đề thi TOEIC Reading hoàn chỉnh theo format trên.
`
}

/**
 * Parse TOEIC Reading response
 */
export function parseTOEICReadingResponse(response) {
    try {
        let cleanedResponse = response.trim()
        cleanedResponse = cleanedResponse.replace(/^```json\s*/i, '')
        cleanedResponse = cleanedResponse.replace(/^```\s*/i, '')
        cleanedResponse = cleanedResponse.replace(/\s*```$/i, '')

        const data = JSON.parse(cleanedResponse)

        if (!data.passages || !Array.isArray(data.passages)) {
            throw new Error('Response không có passages array')
        }

        // Validate passages
        data.passages.forEach((passage, pIndex) => {
            if (!passage.passage || typeof passage.passage !== 'string') {
                throw new Error(`Passage ${pIndex + 1}: thiếu nội dung passage`)
            }

            if (!Array.isArray(passage.questions) || passage.questions.length === 0) {
                throw new Error(`Passage ${pIndex + 1}: thiếu questions`)
            }

            // Validate questions
            passage.questions.forEach((q, qIndex) => {
                if (!q.question || !Array.isArray(q.options) || q.options.length !== 4) {
                    throw new Error(`Passage ${pIndex + 1}, Question ${qIndex + 1}: format không hợp lệ`)
                }
                if (typeof q.correctAnswer !== 'number' || q.correctAnswer < 0 || q.correctAnswer > 3) {
                    throw new Error(`Passage ${pIndex + 1}, Question ${qIndex + 1}: correctAnswer không hợp lệ`)
                }
            })
        })

        return data.passages
    } catch (error) {
        console.error('Error parsing TOEIC response:', error)
        throw new Error(`Không thể parse TOEIC response: ${error.message}`)
    }
}
