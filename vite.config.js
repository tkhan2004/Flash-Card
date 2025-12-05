import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['vue', 'pinia', 'vue-router'],
          'pdf': ['pdfjs-dist'],
          'docx': ['mammoth'],
          'ai': ['@google/generative-ai']
        }
      }
    }
  },
  server: {
    port: 5173,
    open: true
  }
})
