// User Session Store - Quản lý API Key và trạng thái đăng nhập

import { defineStore } from 'pinia'
import { saveToStorage, loadFromStorage, removeFromStorage, STORAGE_KEYS } from '../utils/localStorage'
import { validateApiKey } from '../utils/validators'

export const useUserSessionStore = defineStore('userSession', {
    state: () => ({
        apiKey: null,
        isAuthenticated: false,
        error: null
    }),

    getters: {
        /**
         * Kiểm tra user đã setup API Key chưa
         */
        hasApiKey: (state) => !!state.apiKey,

        /**
         * Lấy API Key (đã mask để bảo mật)
         */
        maskedApiKey: (state) => {
            if (!state.apiKey) return null
            const key = state.apiKey
            return `${key.substring(0, 8)}...${key.substring(key.length - 4)}`
        }
    },

    actions: {
        /**
         * Set API Key và lưu vào localStorage
         * @param {string} key - Google Gemini API Key
         */
        setApiKey(key) {
            const validation = validateApiKey(key)

            if (!validation.valid) {
                this.error = validation.error
                return false
            }

            this.apiKey = key.trim()
            this.isAuthenticated = true
            this.error = null

            // Lưu vào localStorage
            saveToStorage(STORAGE_KEYS.API_KEY, this.apiKey)

            return true
        },

        /**
         * Load API Key từ localStorage (khi app khởi động)
         */
        loadApiKey() {
            const savedKey = loadFromStorage(STORAGE_KEYS.API_KEY)

            if (savedKey) {
                const validation = validateApiKey(savedKey)

                if (validation.valid) {
                    this.apiKey = savedKey
                    this.isAuthenticated = true
                    return true
                }
            }

            return false
        },

        /**
         * Xóa API Key (logout)
         */
        clearApiKey() {
            this.apiKey = null
            this.isAuthenticated = false
            this.error = null
            removeFromStorage(STORAGE_KEYS.API_KEY)
        },

        /**
         * Clear error message
         */
        clearError() {
            this.error = null
        }
    }
})
