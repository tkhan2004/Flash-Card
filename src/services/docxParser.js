// DOCX Parser Service - Parse DOCX files thành text

import mammoth from 'mammoth'

/**
 * Parse DOCX file thành text
 * @param {File} file - DOCX file object
 * @returns {Promise<string>} - Extracted text content
 */
export async function parseDOCX(file) {
    try {
        // Đọc file thành ArrayBuffer
        const arrayBuffer = await file.arrayBuffer()

        // Parse DOCX với mammoth
        const result = await mammoth.extractRawText({ arrayBuffer })

        if (result.messages && result.messages.length > 0) {
            console.warn('DOCX parsing warnings:', result.messages)
        }

        return result.value.trim()
    } catch (error) {
        console.error('Error parsing DOCX:', error)
        throw new Error(`Không thể đọc file DOCX: ${error.message}`)
    }
}

/**
 * Parse DOCX file thành HTML (giữ formatting)
 * @param {File} file - DOCX file object
 * @returns {Promise<string>} - Extracted HTML content
 */
export async function parseDOCXToHTML(file) {
    try {
        const arrayBuffer = await file.arrayBuffer()

        const result = await mammoth.convertToHtml({ arrayBuffer })

        if (result.messages && result.messages.length > 0) {
            console.warn('DOCX parsing warnings:', result.messages)
        }

        return result.value
    } catch (error) {
        console.error('Error parsing DOCX to HTML:', error)
        throw new Error(`Không thể đọc file DOCX: ${error.message}`)
    }
}
