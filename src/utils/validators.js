// ============================================
// VALIDATION UTILITIES
// ============================================

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {Object} Validation result
 */
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const isValid = regex.test(email)
  
  return {
    isValid,
    message: isValid ? null : 'Please enter a valid email address'
  }
}

/**
 * Validate phone number (Ethiopian format)
 * @param {string} phone - Phone number to validate
 * @returns {Object} Validation result
 */
export const validatePhoneNumber = (phone) => {
  const regex = /^09[0-9]{8}$/
  const isValid = regex.test(phone.replace(/\D/g, ''))
  
  return {
    isValid,
    message: isValid ? null : 'Please enter a valid 10-digit phone number starting with 09'
  }
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} Validation result with strength
 */
export const validatePassword = (password) => {
  const checks = {
    minLength: password.length >= 6,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password)
  }
  
  const passedChecks = Object.values(checks).filter(Boolean).length
  let strength = 'weak'
  
  if (passedChecks >= 4) strength = 'strong'
  else if (passedChecks >= 3) strength = 'medium'
  
  const isValid = checks.minLength && passedChecks >= 2
  
  const messages = []
  if (!checks.minLength) messages.push('Password must be at least 6 characters')
  if (!checks.hasUpperCase) messages.push('Include at least one uppercase letter')
  if (!checks.hasLowerCase) messages.push('Include at least one lowercase letter')
  if (!checks.hasNumber) messages.push('Include at least one number')
  
  return {
    isValid,
    strength,
    checks,
    messages,
    score: passedChecks
  }
}

/**
 * Validate Ethiopian bank account number
 * @param {string} bankId - Bank identifier
 * @param {string} accountNumber - Account number to validate
 * @returns {Object} Validation result
 */
export const validateBankAccount = (bankId, accountNumber) => {
  const patterns = {
    cbe: { regex: /^1000[0-9]{9}$/, length: 13, prefix: '1000' },
    dashen: { regex: /^2000[0-9]{9}$/, length: 13, prefix: '2000' },
    awash: { regex: /^3000[0-9]{9}$/, length: 13, prefix: '3000' },
    abyssinia: { regex: /^4000[0-9]{9}$/, length: 13, prefix: '4000' },
    wegagen: { regex: /^5000[0-9]{9}$/, length: 13, prefix: '5000' },
  }
  
  const pattern = patterns[bankId]
  if (!pattern) {
    return { isValid: false, message: 'Invalid bank selected' }
  }
  
  const cleaned = accountNumber.replace(/\D/g, '')
  const isValid = pattern.regex.test(cleaned)
  
  return {
    isValid,
    message: isValid ? null : `Account number must be ${pattern.length} digits starting with ${pattern.prefix}`
  }
}

/**
 * Validate PIN (4 digits)
 * @param {string} pin - PIN to validate
 * @returns {Object} Validation result
 */
export const validatePIN = (pin) => {
  const regex = /^\d{4}$/
  const isValid = regex.test(pin)
  
  return {
    isValid,
    message: isValid ? null : 'PIN must be exactly 4 digits'
  }
}

/**
 * Validate name
 * @param {string} name - Name to validate
 * @returns {Object} Validation result
 */
export const validateName = (name) => {
  const isValid = name && name.trim().length >= 2
  
  return {
    isValid,
    message: isValid ? null : 'Name must be at least 2 characters'
  }
}

/**
 * Validate location selection
 * @param {Object} location - Location object
 * @returns {Object} Validation result
 */
export const validateLocation = (location) => {
  const isValid = location && location.id && location.name
  
  return {
    isValid,
    message: isValid ? null : 'Please select a valid location'
  }
}

/**
 * Validate price offer
 * @param {number} offer - Proposed price
 * @param {number} min - Minimum acceptable
 * @param {number} max - Maximum acceptable
 * @returns {Object} Validation result
 */
export const validatePriceOffer = (offer, min, max) => {
  const isValid = offer >= min && offer <= max
  
  let message = null
  if (offer < min) message = `Offer must be at least ETB ${min}`
  if (offer > max) message = `Offer cannot exceed ETB ${max}`
  
  return {
    isValid,
    message,
    suggestion: isValid ? null : `Try offering ETB ${min + Math.floor((max - min) * 0.3)}`
  }
}

/**
 * Validate required fields
 * @param {Object} data - Data object
 * @param {string[]} requiredFields - List of required field names
 * @returns {Object} Validation result
 */
export const validateRequired = (data, requiredFields) => {
  const errors = {}
  let isValid = true
  
  requiredFields.forEach(field => {
    const value = data[field]
    if (value === undefined || value === null || value === '') {
      errors[field] = `${field} is required`
      isValid = false
    }
  })
  
  return { isValid, errors }
}

/**
 * Validate payment method details
 * @param {string} method - Payment method ID
 * @param {Object} details - Payment details
 * @returns {Object} Validation result
 */
export const validatePaymentDetails = (method, details) => {
  switch (method) {
    case 'telebirr':
    case 'mpesa':
      return validatePhoneNumber(details.phoneNumber)
    
    case 'cash':
      return { isValid: true, message: null }
    
    default:
      return validateBankAccount(method, details.accountNumber)
  }
}

/**
 * Validate promo code format
 * @param {string} code - Promo code
 * @returns {Object} Validation result
 */
export const validatePromoCode = (code) => {
  const regex = /^[A-Z0-9]{6,12}$/i
  const isValid = regex.test(code)
  
  return {
    isValid,
    message: isValid ? null : 'Invalid promo code format'
  }
}

/**
 * Validate ride cancellation reason
 * @param {string} reason - Cancellation reason
 * @returns {Object} Validation result
 */
export const validateCancellationReason = (reason) => {
  const validReasons = [
    'too_expensive',
    'wait_too_long',
    'changed_mind',
    'driver_cancelled',
    'other'
  ]
  
  const isValid = validReasons.includes(reason)
  
  return {
    isValid,
    message: isValid ? null : 'Please select a valid cancellation reason'
  }
}

export default {
  validateEmail,
  validatePhoneNumber,
  validatePassword,
  validateBankAccount,
  validatePIN,
  validateName,
  validateLocation,
  validatePriceOffer,
  validateRequired,
  validatePaymentDetails,
  validatePromoCode,
  validateCancellationReason
}