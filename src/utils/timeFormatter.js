    // Time Formatter Utilities

/**
 * Format seconds thành MM:SS hoặc HH:MM:SS
 * @param {number} totalSeconds - Tổng số giây
 * @returns {string} - Formatted time string
 */
export function formatTime(totalSeconds) {
    if (totalSeconds < 0) totalSeconds = 0

    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = Math.floor(totalSeconds % 60)

    if (hours > 0) {
        return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    }

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

/**
 * Lấy màu dựa trên % thời gian còn lại
 * @param {number} remainingPercent - % thời gian còn lại (0-100)
 * @returns {string} - Color class name
 */
export function getTimeColor(remainingPercent) {
    if (remainingPercent > 50) return 'safe'
    if (remainingPercent > 20) return 'warning'
    return 'danger'
}

/**
 * Tính thời gian trung bình mỗi câu
 * @param {number} totalSeconds - Tổng thời gian (giây)
 * @param {number} questionCount - Số câu hỏi
 * @returns {string} - Formatted average time
 */
export function calculateAverageTime(totalSeconds, questionCount) {
    if (questionCount === 0) return '0:00'

    const avgSeconds = totalSeconds / questionCount
    const minutes = Math.floor(avgSeconds / 60)
    const seconds = Math.floor(avgSeconds % 60)

    return `${minutes}:${String(seconds).padStart(2, '0')}`
}

/**
 * Convert minutes to seconds
 * @param {number} minutes - Số phút
 * @returns {number} - Số giây
 */
export function minutesToSeconds(minutes) {
    return minutes * 60
}

/**
 * Convert seconds to minutes
 * @param {number} seconds - Số giây
 * @returns {number} - Số phút (làm tròn)
 */
export function secondsToMinutes(seconds) {
    return Math.ceil(seconds / 60)
}

/**
 * Kiểm tra có nên hiện warning không
 * @param {number} remainingSeconds - Số giây còn lại
 * @param {number} warningThreshold - Ngưỡng cảnh báo (giây)
 * @returns {boolean}
 */
export function shouldShowWarning(remainingSeconds, warningThreshold = 300) {
    return remainingSeconds <= warningThreshold && remainingSeconds > 0
}
