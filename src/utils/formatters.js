// ============================================
// FORMATTER UTILITIES
// ============================================

/**
 * Format price in Ethiopian Birr
 * @param {number} price - Price to format
 * @returns {string} Formatted price
 */
export const formatPrice = (price) => {
  if (price === undefined || price === null) return 'ETB 0'
  return `ETB ${price.toLocaleString()}`
}

/**
 * Format price with discount
 * @param {number} originalPrice - Original price
 * @param {number} discountedPrice - Discounted price
 * @returns {Object} Formatted price object
 */
export const formatPriceWithDiscount = (originalPrice, discountedPrice) => {
  const savings = originalPrice - discountedPrice
  const savingsPercent = Math.round((savings / originalPrice) * 100)
  
  return {
    original: formatPrice(originalPrice),
    discounted: formatPrice(discountedPrice),
    savings: formatPrice(savings),
    savingsPercent,
    hasDiscount: savings > 0
  }
}

/**
 * Format distance
 * @param {number} distance - Distance in kilometers
 * @returns {string} Formatted distance
 */
export const formatDistance = (distance) => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)} m`
  }
  return `${distance.toFixed(1)} km`
}

/**
 * Format duration
 * @param {number} minutes - Duration in minutes
 * @returns {string} Formatted duration
 */
export const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  
  if (hours === 0) return `${mins} min`
  if (mins === 0) return `${hours} hr`
  return `${hours} hr ${mins} min`
}

/**
 * Format rating
 * @param {number} rating - Rating value (0-5)
 * @returns {string} Formatted rating
 */
export const formatRating = (rating) => {
  return `${rating.toFixed(1)} ★`
}

/**
 * Format star rating with full stars
 * @param {number} rating - Rating value (0-5)
 * @returns {Object} Star rating object
 */
export const formatStarRating = (rating) => {
  const fullStars = Math.floor(rating)
  const halfStar = rating % 1 >= 0.5
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0)
  
  return {
    fullStars,
    halfStar,
    emptyStars,
    stars: '★'.repeat(fullStars) + (halfStar ? '½' : '') + '☆'.repeat(emptyStars)
  }
}

/**
 * Format phone number
 * @param {string} phone - Phone number
 * @returns {string} Formatted phone number
 */
export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
  }
  return phone
}

/**
 * Format bank account number (masked)
 * @param {string} accountNumber - Account number
 * @returns {string} Masked account number
 */
export const formatMaskedAccount = (accountNumber) => {
  if (!accountNumber) return ''
  const length = accountNumber.length
  const visibleDigits = 4
  const masked = '●'.repeat(length - visibleDigits) + accountNumber.slice(-visibleDigits)
  return masked
}

/**
 * Format vehicle plate number
 * @param {string} plate - Plate number
 * @returns {string} Formatted plate number
 */
export const formatPlateNumber = (plate) => {
  const cleaned = plate.toUpperCase().replace(/\s/g, '')
  if (cleaned.length === 6) {
    return `${cleaned.slice(0, 2)}-${cleaned.slice(2)}`
  }
  return plate
}

/**
 * Format percentage
 * @param {number} value - Value to format as percentage
 * @returns {string} Formatted percentage
 */
export const formatPercentage = (value) => {
  return `${Math.round(value)}%`
}

/**
 * Format number with suffix (K, M, B)
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
export const formatNumberWithSuffix = (num) => {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1) + 'B'
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

/**
 * Format currency for Ethiopian Birr
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-ET', {
    style: 'currency',
    currency: 'ETB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

/**
 * Format file size
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted file size
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * Format ride status
 * @param {string} status - Ride status
 * @returns {Object} Formatted status with icon and color
 */
export const formatRideStatus = (status) => {
  const statuses = {
    pending: { text: 'Pending', icon: '⏳', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    active: { text: 'Active', icon: '🚗', color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    completed: { text: 'Completed', icon: '✅', color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    cancelled: { text: 'Cancelled', icon: '❌', color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
    searching: { text: 'Searching', icon: '🔍', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
    driver_found: { text: 'Driver Found', icon: '🎉', color: '#f57d14', bg: 'rgba(245,125,20,0.1)' }
  }
  
  return statuses[status] || { text: status, icon: '📌', color: '#9ca3af', bg: 'rgba(156,163,175,0.1)' }
}

/**
 * Format driver status
 * @param {string} status - Driver status
 * @returns {Object} Formatted status with icon and color
 */
export const formatDriverStatus = (status) => {
  const statuses = {
    online: { text: 'Online', icon: '🟢', color: '#10b981' },
    offline: { text: 'Offline', icon: '⚫', color: '#6b7280' },
    busy: { text: 'On Trip', icon: '🚗', color: '#f59e0b' }
  }
  
  return statuses[status] || { text: status, icon: '📌', color: '#9ca3af' }
}

/**
 * Format payment method
 * @param {string} method - Payment method ID
 * @returns {Object} Formatted payment method
 */
export const formatPaymentMethod = (method) => {
  const methods = {
    telebirr: { name: 'Telebirr', icon: '📱', color: '#10b981' },
    cash: { name: 'Cash', icon: '💵', color: '#f59e0b' },
    cbe: { name: 'CBE', icon: '🏦', color: '#0054a6' },
    dashen: { name: 'Dashen', icon: '💳', color: '#e31e24' },
    awash: { name: 'Awash', icon: '🏦', color: '#f5a623' }
  }
  
  return methods[method] || { name: method, icon: '💰', color: '#9ca3af' }
}

/**
 * Format mood
 * @param {string} mood - Mood ID
 * @returns {Object} Formatted mood
 */
export const formatMood = (mood) => {
  const moods = {
    quiet: { name: 'Quiet Ride', icon: '😌', color: '#3b82f6' },
    talkative: { name: 'Talkative', icon: '💬', color: '#10b981' },
    music: { name: 'Music Vibes', icon: '🎵', color: '#ec4899' }
  }
  
  return moods[mood] || { name: mood, icon: '🎭', color: '#9ca3af' }
}

/**
 * Format card number (masked)
 * @param {string} cardNumber - Card number
 * @returns {string} Masked card number
 */
export const formatMaskedCard = (cardNumber) => {
  if (!cardNumber) return ''
  const cleaned = cardNumber.replace(/\D/g, '')
  const last4 = cleaned.slice(-4)
  return `•••• •••• •••• ${last4}`
}

/**
 * Format coordinates
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {string} Formatted coordinates
 */
export const formatCoordinates = (lat, lng) => {
  return `${lat.toFixed(4)}°, ${lng.toFixed(4)}°`
}

export default {
  formatPrice,
  formatPriceWithDiscount,
  formatDistance,
  formatDuration,
  formatRating,
  formatStarRating,
  formatPhoneNumber,
  formatMaskedAccount,
  formatPlateNumber,
  formatPercentage,
  formatNumberWithSuffix,
  formatCurrency,
  formatFileSize,
  formatRideStatus,
  formatDriverStatus,
  formatPaymentMethod,
  formatMood,
  formatMaskedCard,
  formatCoordinates
}