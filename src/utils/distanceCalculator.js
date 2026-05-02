// ============================================
// DISTANCE CALCULATOR UTILITIES
// ============================================

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {Object} coord1 - First coordinate {lat, lng}
 * @param {Object} coord2 - Second coordinate {lat, lng}
 * @returns {number} Distance in kilometers
 */
export const calculateDistance = (coord1, coord2) => {
  if (!coord1 || !coord2) return 0
  
  const R = 6371 // Earth's radius in km
  const lat1 = coord1.lat * Math.PI / 180
  const lat2 = coord2.lat * Math.PI / 180
  const deltaLat = (coord2.lat - coord1.lat) * Math.PI / 180
  const deltaLng = (coord2.lng - coord1.lng) * Math.PI / 180
  
  const a = Math.sin(deltaLat/2) * Math.sin(deltaLat/2) +
            Math.cos(lat1) * Math.cos(lat2) *
            Math.sin(deltaLng/2) * Math.sin(deltaLng/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  
  return parseFloat((R * c).toFixed(1))
}

/**
 * Calculate distance based on price difference (fallback when coordinates unavailable)
 * @param {number} price1 - First location base price
 * @param {number} price2 - Second location base price
 * @returns {number} Estimated distance in km
 */
export const calculateDistanceByPrice = (price1, price2) => {
  const priceDiff = Math.abs(price1 - price2)
  return parseFloat((1 + priceDiff / 20).toFixed(1))
}

/**
 * Calculate route distance between pickup and destination
 * @param {Object} pickup - Pickup location object
 * @param {Object} destination - Destination location object
 * @returns {Object} Distance information
 */
export const getRouteDistance = (pickup, destination) => {
  let distance = 0
  let method = 'estimated'
  
  if (pickup.coordinates && destination.coordinates) {
    distance = calculateDistance(pickup.coordinates, destination.coordinates)
    method = 'calculated'
  } else if (pickup.basePrice && destination.basePrice) {
    distance = calculateDistanceByPrice(pickup.basePrice, destination.basePrice)
    method = 'estimated'
  } else {
    distance = 3.5 // Default fallback
    method = 'default'
  }
  
  return {
    distance,
    method,
    formatted: `${distance} km`
  }
}

/**
 * Calculate estimated time based on distance and traffic
 * @param {number} distance - Distance in km
 * @param {string} traffic - Traffic condition ('light', 'moderate', 'heavy')
 * @returns {Object} Time information
 */
export const calculateEstimatedTime = (distance, traffic = 'moderate') => {
  const speeds = {
    light: 40,    // km/h
    moderate: 25, // km/h
    heavy: 15     // km/h
  }
  
  const speed = speeds[traffic] || speeds.moderate
  const timeInHours = distance / speed
  const timeInMinutes = Math.ceil(timeInHours * 60)
  
  return {
    minutes: timeInMinutes,
    formatted: `${timeInMinutes} min`,
    traffic
  }
}

/**
 * Calculate fare based on distance and base rate
 * @param {number} distance - Distance in km
 * @param {number} baseRate - Base rate per km (default: 15)
 * @returns {number} Estimated fare
 */
export const calculateFareByDistance = (distance, baseRate = 15) => {
  const baseFare = 30
  const distanceFare = distance * baseRate
  return Math.ceil(baseFare + distanceFare)
}

/**
 * Get traffic condition based on time of day
 * @returns {Object} Traffic condition
 */
export const getTrafficCondition = () => {
  const hour = new Date().getHours()
  
  if ((hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)) {
    return { level: 'heavy', text: '🔴 Heavy Traffic', color: '#ef4444', delay: 15 }
  } else if ((hour >= 10 && hour <= 11) || (hour >= 14 && hour <= 16)) {
    return { level: 'moderate', text: '🟡 Moderate Traffic', color: '#f59e0b', delay: 8 }
  } else if (hour >= 12 && hour <= 13) {
    return { level: 'light', text: '🟢 Light Traffic', color: '#10b981', delay: 3 }
  } else {
    return { level: 'light', text: '🟢 Light Traffic', color: '#10b981', delay: 0 }
  }
}

/**
 * Calculate surge multiplier based on time and location
 * @param {string} zone - Zone name
 * @returns {number} Surge multiplier
 */
export const calculateSurgeMultiplier = (zone) => {
  const hour = new Date().getHours()
  const isRushHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)
  const isLateNight = hour >= 22 || hour <= 5
  const isWeekend = [5, 6].includes(new Date().getDay())
  
  let multiplier = 1.0
  
  if (isRushHour) multiplier += 0.3
  if (isLateNight) multiplier += 0.2
  if (isWeekend && (hour >= 18 && hour <= 23)) multiplier += 0.25
  
  // Popular zones have higher demand
  const popularZones = ['Bole', 'Kirkos', 'Arada']
  if (popularZones.includes(zone)) multiplier += 0.1
  
  return parseFloat(multiplier.toFixed(2))
}

/**
 * Format distance for display
 * @param {number} distance - Distance in km
 * @returns {string} Formatted distance
 */
export const formatDistance = (distance) => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)} m`
  }
  return `${distance.toFixed(1)} km`
}

export default {
  calculateDistance,
  calculateDistanceByPrice,
  getRouteDistance,
  calculateEstimatedTime,
  calculateFareByDistance,
  getTrafficCondition,
  calculateSurgeMultiplier,
  formatDistance
}