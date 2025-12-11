// PDF Parser Service - Parse PDF files thành text

import * as pdfjsLib from 'pdfjs-dist'

// Configure PDF.js worker - sử dụng worker từ node_modules
// Vite sẽ tự động copy file này vào dist
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
).href

/**
 * Parse PDF file thành text
 * @param {File} file - PDF file object
 * @returns {Promise<string>} - Extracted text content
 */
export async function parsePDF(file) {
    try {
        // Đọc file thành ArrayBuffer
        const arrayBuffer = await file.arrayBuffer()

        // Load PDF document
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise

        let fullText = ''

        // Lặp qua tất cả các trang
        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            const page = await pdf.getPage(pageNum)
            const textContent = await page.getTextContent()

            // Ghép các text items lại
            const pageText = textContent.items
                .map(item => item.str)
                .join(' ')

            fullText += pageText + '\n\n'
        }

        return fullText.trim()
    } catch (error) {
        console.error('Error parsing PDF:', error)
        throw new Error(`Không thể đọc file PDF: ${error.message}`)
    }
}

/**
 * Lấy metadata của PDF
 * @param {File} file - PDF file object
 * @returns {Promise<object>} - PDF metadata
 */
export async function getPDFMetadata(file) {
    try {
        const arrayBuffer = await file.arrayBuffer()
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
        const metadata = await pdf.getMetadata()

        return {
            numPages: pdf.numPages,
            info: metadata.info,
            metadata: metadata.metadata
        }
    } catch (error) {
        console.error('Error getting PDF metadata:', error)
        return null
    }
}
