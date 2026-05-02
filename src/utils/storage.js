// ============================================
// STORAGE UTILITIES
// ============================================

/**
 * Storage keys constants
 */
export const STORAGE_KEYS = {
  USER: 'addisride_user',
  RIDES: 'addisride_rides',
  RECENT_LOCATIONS: 'addisride_recent_locations',
  SAVED_LOCATIONS: 'addisride_saved_locations',
  THEME: 'addisride_theme',
  LOW_DATA_MODE: 'addisride_lowdata',
  NOTIFICATIONS: 'addisride_notifications',
  REFERRAL_CODE: 'addisride_referral_code',
  SCHEDULED_RIDES: 'addisride_scheduled_rides'
}

/**
 * Save data to localStorage
 * @param {string} key - Storage key
 * @param {any} value - Value to store
 * @returns {boolean} Success status
 */
export const saveToStorage = (key, value) => {
  try {
    const serialized = JSON.stringify(value)
    localStorage.setItem(key, serialized)
    return true
  } catch (error) {
    console.error(`Error saving to storage (${key}):`, error)
    return false
  }
}

/**
 * Load data from localStorage
 * @param {string} key - Storage key
 * @param {any} defaultValue - Default value if not found
 * @returns {any} Retrieved value or default
 */
export const loadFromStorage = (key, defaultValue = null) => {
  try {
    const serialized = localStorage.getItem(key)
    if (serialized === null) return defaultValue
    return JSON.parse(serialized)
  } catch (error) {
    console.error(`Error loading from storage (${key}):`, error)
    return defaultValue
  }
}

/**
 * Remove data from localStorage
 * @param {string} key - Storage key
 * @returns {boolean} Success status
 */
export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key)
    return true
  } catch (error) {
    console.error(`Error removing from storage (${key}):`, error)
    return false
  }
}

/**
 * Clear all app data from localStorage
 * @returns {boolean} Success status
 */
export const clearAllStorage = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
    return true
  } catch (error) {
    console.error('Error clearing storage:', error)
    return false
  }
}

/**
 * Save user data
 * @param {Object} user - User object
 * @returns {boolean} Success status
 */
export const saveUser = (user) => {
  return saveToStorage(STORAGE_KEYS.USER, user)
}

/**
 * Load user data
 * @returns {Object|null} User object or null
 */
export const loadUser = () => {
  return loadFromStorage(STORAGE_KEYS.USER, null)
}

/**
 * Save ride to history
 * @param {Object} ride - Ride object
 * @returns {boolean} Success status
 */
export const saveRideToHistory = (ride) => {
  const rides = loadRideHistory()
  rides.unshift({ ...ride, savedAt: new Date().toISOString() })
  const limitedRides = rides.slice(0, 100) // Keep only last 100 rides
  return saveToStorage(STORAGE_KEYS.RIDES, limitedRides)
}

/**
 * Load ride history
 * @returns {Array} Array of rides
 */
export const loadRideHistory = () => {
  return loadFromStorage(STORAGE_KEYS.RIDES, [])
}

/**
 * Save recent location
 * @param {Object} location - Location object
 * @returns {boolean} Success status
 */
export const saveRecentLocation = (location) => {
  const recent = loadRecentLocations()
  const filtered = recent.filter(l => l.id !== location.id)
  filtered.unshift({ ...location, timestamp: new Date().toISOString() })
  const limited = filtered.slice(0, 10)
  return saveToStorage(STORAGE_KEYS.RECENT_LOCATIONS, limited)
}

/**
 * Load recent locations
 * @returns {Array} Array of recent locations
 */
export const loadRecentLocations = () => {
  return loadFromStorage(STORAGE_KEYS.RECENT_LOCATIONS, [])
}

/**
 * Save favorite location
 * @param {Object} location - Location object
 * @returns {boolean} Success status
 */
export const saveFavoriteLocation = (location) => {
  const favorites = loadFavoriteLocations()
  if (!favorites.some(f => f.id === location.id)) {
    favorites.push({ ...location, savedAt: new Date().toISOString() })
    return saveToStorage(STORAGE_KEYS.SAVED_LOCATIONS, favorites)
  }
  return false
}

/**
 * Load favorite locations
 * @returns {Array} Array of favorite locations
 */
export const loadFavoriteLocations = () => {
  return loadFromStorage(STORAGE_KEYS.SAVED_LOCATIONS, [])
}

/**
 * Remove favorite location
 * @param {number|string} locationId - Location ID
 * @returns {boolean} Success status
 */
export const removeFavoriteLocation = (locationId) => {
  const favorites = loadFavoriteLocations()
  const filtered = favorites.filter(f => f.id !== locationId)
  return saveToStorage(STORAGE_KEYS.SAVED_LOCATIONS, filtered)
}

/**
 * Save theme preference
 * @param {string} theme - Theme ('dark' or 'light')
 * @returns {boolean} Success status
 */
export const saveTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme)
  return saveToStorage(STORAGE_KEYS.THEME, theme)
}

/**
 * Load theme preference
 * @returns {string} Theme preference
 */
export const loadTheme = () => {
  return loadFromStorage(STORAGE_KEYS.THEME, 'dark')
}

/**
 * Save low data mode preference
 * @param {boolean} enabled - Whether low data mode is enabled
 * @returns {boolean} Success status
 */
export const saveLowDataMode = (enabled) => {
  return saveToStorage(STORAGE_KEYS.LOW_DATA_MODE, enabled)
}

/**
 * Load low data mode preference
 * @returns {boolean} Low data mode enabled
 */
export const loadLowDataMode = () => {
  return loadFromStorage(STORAGE_KEYS.LOW_DATA_MODE, false)
}

/**
 * Save notification settings
 * @param {Object} settings - Notification settings
 * @returns {boolean} Success status
 */
export const saveNotificationSettings = (settings) => {
  return saveToStorage(STORAGE_KEYS.NOTIFICATIONS, settings)
}

/**
 * Load notification settings
 * @returns {Object} Notification settings
 */
export const loadNotificationSettings = () => {
  return loadFromStorage(STORAGE_KEYS.NOTIFICATIONS, {
    push: true,
    email: true,
    sms: false
  })
}

/**
 * Generate and save referral code
 * @returns {string} Referral code
 */
export const generateReferralCode = () => {
  let code = loadFromStorage(STORAGE_KEYS.REFERRAL_CODE, null)
  if (!code) {
    code = `ADDIS${Math.random().toString(36).substr(2, 8).toUpperCase()}`
    saveToStorage(STORAGE_KEYS.REFERRAL_CODE, code)
  }
  return code
}

/**
 * Save scheduled ride
 * @param {Object} ride - Scheduled ride object
 * @returns {boolean} Success status
 */
export const saveScheduledRide = (ride) => {
  const rides = loadScheduledRides()
  rides.push({ ...ride, id: Date.now(), createdAt: new Date().toISOString() })
  return saveToStorage(STORAGE_KEYS.SCHEDULED_RIDES, rides)
}

/**
 * Load scheduled rides
 * @returns {Array} Array of scheduled rides
 */
export const loadScheduledRides = () => {
  return loadFromStorage(STORAGE_KEYS.SCHEDULED_RIDES, [])
}

/**
 * Remove scheduled ride
 * @param {number} rideId - Ride ID
 * @returns {boolean} Success status
 */
export const removeScheduledRide = (rideId) => {
  const rides = loadScheduledRides()
  const filtered = rides.filter(r => r.id !== rideId)
  return saveToStorage(STORAGE_KEYS.SCHEDULED_RIDES, filtered)
}

/**
 * Check if storage is available
 * @returns {boolean} Storage availability
 */
export const isStorageAvailable = () => {
  try {
    const testKey = '__storage_test__'
    localStorage.setItem(testKey, testKey)
    localStorage.removeItem(testKey)
    return true
  } catch (error) {
    return false
  }
}

/**
 * Get storage usage information
 * @returns {Object} Storage usage info
 */
export const getStorageUsage = () => {
  let total = 0
  for (let key in localStorage) {
    if (localStorage.hasOwnProperty(key)) {
      total += localStorage[key].length * 2 // UTF-16 uses 2 bytes per character
    }
  }
  
  const mb = total / (1024 * 1024)
  return {
    bytes: total,
    kb: (total / 1024).toFixed(2),
    mb: mb.toFixed(2),
    percentage: (mb / 5) * 100 // Assuming 5MB limit
  }
}

export default {
  STORAGE_KEYS,
  saveToStorage,
  loadFromStorage,
  removeFromStorage,
  clearAllStorage,
  saveUser,
  loadUser,
  saveRideToHistory,
  loadRideHistory,
  saveRecentLocation,
  loadRecentLocations,
  saveFavoriteLocation,
  loadFavoriteLocations,
  removeFavoriteLocation,
  saveTheme,
  loadTheme,
  saveLowDataMode,
  loadLowDataMode,
  saveNotificationSettings,
  loadNotificationSettings,
  generateReferralCode,
  saveScheduledRide,
  loadScheduledRides,
  removeScheduledRide,
  isStorageAvailable,
  getStorageUsage
}