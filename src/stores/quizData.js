// Quiz Data Store - Quản lý câu hỏi, tiến trình và kết quả

import { defineStore } from 'pinia'
import { saveToStorage, loadFromStorage, removeFromStorage, STORAGE_KEYS } from '../utils/localStorage'

export const useQuizDataStore = defineStore('quizData', {
    state: () => ({
        questions: [],
        currentQuestionIndex: 0,
        userAnswers: {}, // { questionIndex: selectedAnswerIndex }
        quizConfig: {
            numberOfQuestions: 10,
            numberOfQuizzes: 1,
            customPrompt: ''
        },
        isCompleted: false,
        isLoading: false,
        error: null,
        sourceContent: null // Lưu nội dung gốc để có thể tạo quiz mới
    }),

    getters: {
        /**
         * Lấy câu hỏi hiện tại
         */
        currentQuestion: (state) => {
            return state.questions[state.currentQuestionIndex] || null
        },

        /**
         * Tổng số câu hỏi
         */
        totalQuestions: (state) => state.questions.length,

        /**
         * Số câu đã trả lời
         */
        answeredCount: (state) => Object.keys(state.userAnswers).length,

        /**
         * Tiến độ hoàn thành (%)
         */
        progressPercentage: (state) => {
            if (state.questions.length === 0) return 0
            return Math.round((Object.keys(state.userAnswers).length / state.questions.length) * 100)
        },

        /**
         * Tính điểm
         */
        score: (state) => {
            let correct = 0
            Object.entries(state.userAnswers).forEach(([questionIndex, answerIndex]) => {
                const question = state.questions[questionIndex]
                if (question && question.correctAnswer === answerIndex) {
                    correct++
                }
            })
            return {
                correct,
                incorrect: state.questions.length - correct,
                total: state.questions.length,
                percentage: state.questions.length > 0
                    ? Math.round((correct / state.questions.length) * 100)
                    : 0
            }
        },

        /**
         * Kiểm tra câu hiện tại đã được trả lời chưa
         */
        isCurrentQuestionAnswered: (state) => {
            return state.currentQuestionIndex in state.userAnswers
        },

        /**
         * Lấy câu trả lời của user cho câu hiện tại
         */
        currentUserAnswer: (state) => {
            return state.userAnswers[state.currentQuestionIndex]
        }
    },

    actions: {
        /**
         * Set danh sách câu hỏi
         * @param {Array} questions - Mảng câu hỏi từ AI
         */
        setQuestions(questions) {
            this.questions = questions
            this.currentQuestionIndex = 0
            this.userAnswers = {}
            this.isCompleted = false
            this.saveProgress()
        },

        /**
         * Set cấu hình quiz
         */
        setQuizConfig(config) {
            this.quizConfig = { ...this.quizConfig, ...config }
        },

        /**
         * Lưu nội dung gốc
         */
        setSourceContent(content) {
            this.sourceContent = content
        },

        /**
         * Trả lời câu hỏi
         * @param {number} questionIndex - Index của câu hỏi
         * @param {number} answerIndex - Index của đáp án được chọn
         */
        answerQuestion(questionIndex, answerIndex) {
            this.userAnswers[questionIndex] = answerIndex
            this.saveProgress()
        },

        /**
         * Chuyển sang câu tiếp theo
         */
        nextQuestion() {
            if (this.currentQuestionIndex < this.questions.length - 1) {
                this.currentQuestionIndex++
                this.saveProgress()
                return true
            }
            return false
        },

        /**
         * Quay lại câu trước
         */
        previousQuestion() {
            if (this.currentQuestionIndex > 0) {
                this.currentQuestionIndex--
                this.saveProgress()
                return true
            }
            return false
        },

        /**
         * Chuyển đến câu hỏi cụ thể
         */
        goToQuestion(index) {
            if (index >= 0 && index < this.questions.length) {
                this.currentQuestionIndex = index
                this.saveProgress()
                return true
            }
            return false
        },

        /**
         * Hoàn thành quiz
         */
        completeQuiz() {
            this.isCompleted = true
            this.saveProgress()
        },

        /**
         * Reset quiz (làm lại)
         */
        resetQuiz() {
            this.currentQuestionIndex = 0
            this.userAnswers = {}
            this.isCompleted = false
            this.saveProgress()
        },

        /**
         * Xóa toàn bộ quiz data
         */
        clearQuiz() {
            this.questions = []
            this.currentQuestionIndex = 0
            this.userAnswers = {}
            this.isCompleted = false
            this.sourceContent = null
            removeFromStorage(STORAGE_KEYS.QUIZ_DATA)
            removeFromStorage(STORAGE_KEYS.QUIZ_PROGRESS)
        },

        /**
         * Lưu tiến trình vào localStorage
         */
        saveProgress() {
            const progressData = {
                questions: this.questions,
                currentQuestionIndex: this.currentQuestionIndex,
                userAnswers: this.userAnswers,
                isCompleted: this.isCompleted,
                quizConfig: this.quizConfig,
                sourceContent: this.sourceContent,
                timestamp: Date.now()
            }
            saveToStorage(STORAGE_KEYS.QUIZ_PROGRESS, progressData)
        },

        /**
         * Load tiến trình từ localStorage
         */
        loadProgress() {
            const savedProgress = loadFromStorage(STORAGE_KEYS.QUIZ_PROGRESS)

            if (savedProgress && savedProgress.questions && savedProgress.questions.length > 0) {
                this.questions = savedProgress.questions
                this.currentQuestionIndex = savedProgress.currentQuestionIndex || 0
                this.userAnswers = savedProgress.userAnswers || {}
                this.isCompleted = savedProgress.isCompleted || false
                this.quizConfig = savedProgress.quizConfig || this.quizConfig
                this.sourceContent = savedProgress.sourceContent || null
                return true
            }

            return false
        },

        /**
         * Set loading state
         */
        setLoading(loading) {
            this.isLoading = loading
        },

        /**
         * Set error
         */
        setError(error) {
            this.error = error
        },

        /**
         * Clear error
         */
        clearError() {
            this.error = null
        }
    }
})
