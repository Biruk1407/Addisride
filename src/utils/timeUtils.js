// ============================================
// TIME UTILITIES
// ============================================

/**
 * Format time for display
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Formatted time (HH:MM AM/PM)
 */
export const formatTime = (date) => {
  const d = new Date(date)
  const hours = d.getHours()
  const minutes = d.getMinutes()
  const ampm = hours >= 12 ? 'PM' : 'AM'
  const hour12 = hours % 12 || 12
  return `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`
}

/**
 * Format date for display
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Formatted date (MMM DD, YYYY)
 */
export const formatDate = (date) => {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  })
}

/**
 * Format full date and time
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Formatted date and time
 */
export const formatDateTime = (date) => {
  return `${formatDate(date)} at ${formatTime(date)}`
}

/**
 * Get relative time (e.g., "2 minutes ago")
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Relative time string
 */
export const getRelativeTime = (date) => {
  const now = new Date()
  const d = new Date(date)
  const diffMs = now - d
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHour = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHour / 24)
  
  if (diffSec < 60) return 'just now'
  if (diffMin < 60) return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`
  if (diffHour < 24) return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`
  if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`
  return formatDate(date)
}

/**
 * Check if a date is today
 * @param {Date|string} date - Date object or ISO string
 * @returns {boolean} True if date is today
 */
export const isToday = (date) => {
  const today = new Date()
  const d = new Date(date)
  return d.toDateString() === today.toDateString()
}

/**
 * Check if a date is yesterday
 * @param {Date|string} date - Date object or ISO string
 * @returns {boolean} True if date is yesterday
 */
export const isYesterday = (date) => {
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const d = new Date(date)
  return d.toDateString() === yesterday.toDateString()
}

/**
 * Check if a date is within the last week
 * @param {Date|string} date - Date object or ISO string
 * @returns {boolean} True if date is within last week
 */
export const isWithinLastWeek = (date) => {
  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 7)
  const d = new Date(date)
  return d >= weekAgo
}

/**
 * Get day name
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Day name (Monday, Tuesday, etc.)
 */
export const getDayName = (date) => {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', { weekday: 'long' })
}

/**
 * Get short day name
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Short day name (Mon, Tue, etc.)
 */
export const getShortDayName = (date) => {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', { weekday: 'short' })
}

/**
 * Get month name
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Month name (January, February, etc.)
 */
export const getMonthName = (date) => {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', { month: 'long' })
}

/**
 * Get short month name
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Short month name (Jan, Feb, etc.)
 */
export const getShortMonthName = (date) => {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', { month: 'short' })
}

/**
 * Calculate estimated arrival time
 * @param {number} minutes - Minutes from now
 * @returns {Object} Arrival time information
 */
export const getEstimatedArrivalTime = (minutes) => {
  const now = new Date()
  const arrival = new Date(now.getTime() + minutes * 60000)
  
  return {
    fromNow: minutes,
    fromNowText: `${minutes} min`,
    arrivalTime: formatTime(arrival),
    arrivalDate: formatDate(arrival)
  }
}

/**
 * Format duration in minutes to readable string
 * @param {number} minutes - Duration in minutes
 * @returns {string} Formatted duration (e.g., "1h 30m")
 */
export const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  
  if (hours === 0) return `${mins} min`
  if (mins === 0) return `${hours} hr`
  return `${hours} hr ${mins} min`
}

/**
 * Get time of day category
 * @returns {string} Time of day ('morning', 'afternoon', 'evening', 'night')
 */
export const getTimeOfDay = () => {
  const hour = new Date().getHours()
  
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 17) return 'afternoon'
  if (hour >= 17 && hour < 21) return 'evening'
  return 'night'
}

/**
 * Get greeting based on time of day
 * @param {string} name - User name
 * @returns {string} Personalized greeting
 */
export const getGreeting = (name = '') => {
  const timeOfDay = getTimeOfDay()
  const greetings = {
    morning: 'Good morning',
    afternoon: 'Good afternoon',
    evening: 'Good evening',
    night: 'Good evening'
  }
  
  const greeting = greetings[timeOfDay] || 'Hello'
  return name ? `${greeting}, ${name}!` : `${greeting}!`
}

/**
 * Check if a time is within peak hours
 * @returns {boolean} True if current time is peak hour
 */
export const isPeakHour = () => {
  const hour = new Date().getHours()
  return (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)
}

export default {
  formatTime,
  formatDate,
  formatDateTime,
  getRelativeTime,
  isToday,
  isYesterday,
  isWithinLastWeek,
  getDayName,
  getShortDayName,
  getMonthName,
  getShortMonthName,
  getEstimatedArrivalTime,
  formatDuration,
  getTimeOfDay,
  getGreeting,
  isPeakHour
}