import { useState, useEffect, useCallback, useReducer } from 'react'

// ============================================
// BOOKING STATE TYPES
// ============================================

const BookingState = {
  IDLE: 'idle',
  SELECTING_PICKUP: 'selecting_pickup',
  SELECTING_DESTINATION: 'selecting_destination',
  NEGOTIATING: 'negotiating',
  CONFIRMING: 'confirming',
  SEARCHING: 'searching',
  BOOKED: 'booked',
  CANCELLED: 'cancelled',
  ERROR: 'error'
}

// ============================================
// BOOKING REDUCER
// ============================================

const bookingReducer = (state, action) => {
  switch (action.type) {
    case 'SET_PICKUP':
      return { ...state, pickup: action.payload, state: BookingState.SELECTING_DESTINATION }
    
    case 'SET_DESTINATION':
      return { ...state, destination: action.payload, state: BookingState.NEGOTIATING }
    
    case 'SET_PRICE':
      return { ...state, suggestedPrice: action.payload, originalPrice: action.originalPrice }
    
    case 'START_NEGOTIATION':
      return { ...state, isNegotiating: true, negotiationHistory: [...state.negotiationHistory, { type: 'start', price: action.payload, timestamp: new Date() }] }
    
    case 'COUNTER_OFFER':
      return { ...state, counterOffer: action.payload, isNegotiating: true }
    
    case 'ACCEPT_PRICE':
      return { ...state, finalPrice: action.payload, state: BookingState.CONFIRMING, isNegotiating: false }
    
    case 'SET_MOOD':
      return { ...state, selectedMood: action.payload }
    
    case 'SET_PAYMENT_METHOD':
      return { ...state, paymentMethod: action.payload }
    
    case 'ADD_PROMO_CODE':
      return { ...state, promoCode: action.payload, discount: action.discount, finalPrice: state.finalPrice - action.discount }
    
    case 'CONFIRM_BOOKING':
      return { ...state, state: BookingState.SEARCHING, bookingId: action.payload, bookedAt: new Date() }
    
    case 'BOOKING_SUCCESS':
      return { ...state, state: BookingState.BOOKED, driver: action.payload }
    
    case 'BOOKING_ERROR':
      return { ...state, state: BookingState.ERROR, error: action.payload }
    
    case 'CANCEL_BOOKING':
      return { ...state, state: BookingState.CANCELLED, cancelledAt: new Date(), cancelReason: action.payload }
    
    case 'RESET':
      return initialState()
    
    default:
      return state
  }
}

// ============================================
// INITIAL STATE
// ============================================

const initialState = () => ({
  state: BookingState.IDLE,
  pickup: null,
  destination: null,
  suggestedPrice: null,
  originalPrice: null,
  finalPrice: null,
  counterOffer: null,
  isNegotiating: false,
  negotiationHistory: [],
  selectedMood: 'quiet',
  paymentMethod: null,
  promoCode: null,
  discount: 0,
  bookingId: null,
  driver: null,
  error: null,
  bookedAt: null,
  cancelledAt: null,
  cancelReason: null,
  routeInfo: null,
  estimatedTime: null,
  estimatedDistance: null,
  trafficInfo: null
})

// ============================================
// USE BOOKING HOOK
// ============================================

export function useBooking() {
  const [state, dispatch] = useReducer(bookingReducer, null, initialState)
  const [isLoading, setIsLoading] = useState(false)
  const [searchProgress, setSearchProgress] = useState(0)
  const [searchMessage, setSearchMessage] = useState('')
  
  // Set pickup location
  const setPickup = useCallback((location) => {
    dispatch({ type: 'SET_PICKUP', payload: location })
  }, [])
  
  // Set destination
  const setDestination = useCallback((location) => {
    dispatch({ type: 'SET_DESTINATION', payload: location })
    
    // Calculate estimated route info
    if (state.pickup && location) {
      const distance = calculateDistance(state.pickup.coordinates, location.coordinates)
      const time = calculateEstimatedTime(distance)
      const traffic = getTrafficInfo()
      
      dispatch({ type: 'SET_ROUTE_INFO', payload: { distance, time, traffic } })
    }
  }, [state.pickup])
  
  // Calculate distance between two points
  const calculateDistance = (coord1, coord2) => {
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
  
  // Calculate estimated time based on distance and traffic
  const calculateEstimatedTime = (distance) => {
    const baseSpeed = 30 // km/h average
    const timeInMinutes = (distance / baseSpeed) * 60
    return Math.floor(timeInMinutes)
  }
  
  // Get traffic information based on time of day
  const getTrafficInfo = () => {
    const hour = new Date().getHours()
    if ((hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)) {
      return { level: 'heavy', delay: 10, message: 'Heavy traffic expected' }
    } else if (hour >= 10 && hour <= 16) {
      return { level: 'moderate', delay: 5, message: 'Moderate traffic' }
    } else {
      return { level: 'light', delay: 0, message: 'Light traffic' }
    }
  }
  
  // Set suggested price
  const setSuggestedPrice = useCallback((price, originalPrice) => {
    dispatch({ type: 'SET_PRICE', payload: price, originalPrice })
  }, [])
  
  // Start negotiation
  const startNegotiation = useCallback(() => {
    dispatch({ type: 'START_NEGOTIATION', payload: state.suggestedPrice })
    
    // Simulate driver response
    setTimeout(() => {
      const acceptanceRate = state.suggestedPrice / state.originalPrice
      
      if (acceptanceRate >= 0.85) {
        // Driver accepts
        dispatch({ type: 'ACCEPT_PRICE', payload: state.suggestedPrice })
      } else if (acceptanceRate >= 0.7) {
        // Driver counter offers
        const counterOffer = Math.floor(state.originalPrice * 0.85)
        dispatch({ type: 'COUNTER_OFFER', payload: counterOffer })
      } else {
        // Too low - reject
        dispatch({ type: 'BOOKING_ERROR', payload: 'Offer too low. Please try a higher amount.' })
      }
    }, 1500)
  }, [state.suggestedPrice, state.originalPrice])
  
  // Accept counter offer
  const acceptCounterOffer = useCallback(() => {
    dispatch({ type: 'ACCEPT_PRICE', payload: state.counterOffer })
  }, [state.counterOffer])
  
  // Set ride mood
  const setMood = useCallback((mood) => {
    dispatch({ type: 'SET_MOOD', payload: mood })
  }, [])
  
  // Set payment method
  const setPaymentMethod = useCallback((method) => {
    dispatch({ type: 'SET_PAYMENT_METHOD', payload: method })
  }, [])
  
  // Apply promo code
  const applyPromoCode = useCallback(async (code) => {
    setIsLoading(true)
    
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const promoCodes = {
          'WELCOME20': { discount: 20, type: 'percentage' },
          'ADDIS10': { discount: 10, type: 'fixed' },
          'RIDE5': { discount: 5, type: 'fixed' }
        }
        
        const promo = promoCodes[code.toUpperCase()]
        
        if (promo) {
          let discount = 0
          if (promo.type === 'percentage') {
            discount = (state.finalPrice || state.suggestedPrice) * promo.discount / 100
          } else {
            discount = promo.discount
          }
          
          dispatch({ type: 'ADD_PROMO_CODE', payload: code, discount })
          resolve({ discount, message: 'Promo code applied successfully!' })
        } else {
          reject(new Error('Invalid promo code'))
        }
        
        setIsLoading(false)
      }, 800)
    })
  }, [state.finalPrice, state.suggestedPrice])
  
  // Confirm booking and search for driver
  const confirmBooking = useCallback(async () => {
    if (!state.pickup || !state.destination || !state.finalPrice) {
      dispatch({ type: 'BOOKING_ERROR', payload: 'Missing required information' })
      return
    }
    
    setIsLoading(true)
    dispatch({ type: 'CONFIRM_BOOKING', payload: `BK-${Date.now()}` })
    
    // Simulate driver search with progress
    let progress = 0
    const messages = [
      '🔍 Finding nearest drivers...',
      '📡 Contacting drivers near you...',
      '💰 Matching with best fares...',
      '⭐ Checking driver ratings...',
      '🚗 Assigning your driver...',
      '🎉 Almost there!'
    ]
    
    const interval = setInterval(() => {
      progress += 10
      setSearchProgress(progress)
      const messageIndex = Math.floor(progress / 20)
      if (messageIndex < messages.length) {
        setSearchMessage(messages[messageIndex])
      }
    }, 300)
    
    // Simulate driver matching
    setTimeout(() => {
      clearInterval(interval)
      setSearchProgress(100)
      
      // Mock driver data
      const mockDriver = {
        id: Math.floor(Math.random() * 1000),
        name: ['Abebe T.', 'Meron D.', 'Dawit K.', 'Sosina A.'][Math.floor(Math.random() * 4)],
        rating: 4.5 + Math.random() * 0.5,
        carModel: ['Toyota Corolla', 'Hyundai Accent', 'Kia Rio', 'Toyota Yaris'][Math.floor(Math.random() * 4)],
        carColor: ['Silver', 'White', 'Black', 'Blue'][Math.floor(Math.random() * 4)],
        plateNumber: `AA-${Math.floor(1000 + Math.random() * 9000)}`,
        arrivalTime: `${2 + Math.floor(Math.random() * 8)} min`,
        photo: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 50) + 1}.jpg`
      }
      
      dispatch({ type: 'BOOKING_SUCCESS', payload: mockDriver })
      setIsLoading(false)
    }, 3000)
  }, [state.pickup, state.destination, state.finalPrice])
  
  // Cancel booking
  const cancelBooking = useCallback((reason) => {
    dispatch({ type: 'CANCEL_BOOKING', payload: reason })
  }, [])
  
  // Reset booking state
  const resetBooking = useCallback(() => {
    dispatch({ type: 'RESET' })
    setSearchProgress(0)
    setSearchMessage('')
  }, [])
  
  // Calculate final price with surge and discounts
  const calculateFinalPrice = useCallback(() => {
    let price = state.suggestedPrice || state.originalPrice || 0
    
    // Add surge multiplier based on time and location
    const hour = new Date().getHours()
    const isRushHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)
    const surgeMultiplier = isRushHour ? 1.3 : 1.0
    
    price = price * surgeMultiplier
    
    // Apply discount if promo code applied
    if (state.discount) {
      price = price - state.discount
    }
    
    return Math.floor(price)
  }, [state.suggestedPrice, state.originalPrice, state.discount])
  
  // Get price feedback based on offer
  const getPriceFeedback = useCallback(() => {
    if (!state.suggestedPrice || !state.originalPrice) return null
    
    const percentage = (state.suggestedPrice / state.originalPrice) * 100
    
    if (percentage >= 90) {
      return { text: '✅ Excellent offer! Drivers will accept quickly', type: 'excellent', color: '#10b981' }
    } else if (percentage >= 80) {
      return { text: '👍 Good offer - high chance of acceptance', type: 'good', color: '#f59e0b' }
    } else if (percentage >= 70) {
      return { text: '⚠️ Fair offer - some drivers may accept', type: 'fair', color: '#f59e0b' }
    } else if (percentage >= 60) {
      return { text: '❌ Low offer - unlikely to be accepted', type: 'low', color: '#ef4444' }
    } else {
      return { text: '❌ Too low - drivers will reject', type: 'veryLow', color: '#ef4444' }
    }
  }, [state.suggestedPrice, state.originalPrice])
  
  // Get suggested price range
  const getPriceRange = useCallback(() => {
    if (!state.originalPrice) return { min: 0, max: 0 }
    
    return {
      min: Math.floor(state.originalPrice * 0.6),
      max: Math.floor(state.originalPrice * 1.3)
    }
  }, [state.originalPrice])
  
  return {
    // State
    bookingState: state.state,
    pickup: state.pickup,
    destination: state.destination,
    suggestedPrice: state.suggestedPrice,
    originalPrice: state.originalPrice,
    finalPrice: state.finalPrice,
    counterOffer: state.counterOffer,
    isNegotiating: state.isNegotiating,
    negotiationHistory: state.negotiationHistory,
    selectedMood: state.selectedMood,
    paymentMethod: state.paymentMethod,
    promoCode: state.promoCode,
    discount: state.discount,
    bookingId: state.bookingId,
    driver: state.driver,
    error: state.error,
    routeInfo: state.routeInfo,
    isLoading,
    searchProgress,
    searchMessage,
    
    // Actions
    setPickup,
    setDestination,
    setSuggestedPrice,
    startNegotiation,
    acceptCounterOffer,
    setMood,
    setPaymentMethod,
    applyPromoCode,
    confirmBooking,
    cancelBooking,
    resetBooking,
    calculateFinalPrice,
    getPriceFeedback,
    getPriceRange
  }
}

// ============================================
// USE LOCATION SEARCH HOOK
// ============================================

export function useLocationSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [recentLocations, setRecentLocations] = useState([])
  const [savedLocations, setSavedLocations] = useState([])
  
  // Load recent locations from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('addisride_recent_locations')
    if (stored) {
      setRecentLocations(JSON.parse(stored))
    }
    
    const saved = localStorage.getItem('addisride_saved_locations')
    if (saved) {
      setSavedLocations(JSON.parse(saved))
    }
  }, [])
  
  // Search locations
  useEffect(() => {
    if (query.length < 2) {
      setResults([])
      return
    }
    
    setIsLoading(true)
    
    // Simulate API search
    const timer = setTimeout(() => {
      // Mock search results
      const mockResults = [
        { id: 1, name: `${query} Medhanealem`, zone: 'Bole', price: 60, icon: '✈️' },
        { id: 2, name: `${query} Square`, zone: 'Kirkos', price: 55, icon: '🔄' },
        { id: 3, name: `${query} Market`, zone: 'Addis Ketema', price: 50, icon: '🛒' }
      ]
      setResults(mockResults)
      setIsLoading(false)
    }, 500)
    
    return () => clearTimeout(timer)
  }, [query])
  
  // Save recent location
  const saveRecentLocation = useCallback((location) => {
    const updated = [location, ...recentLocations.filter(l => l.id !== location.id)].slice(0, 5)
    setRecentLocations(updated)
    localStorage.setItem('addisride_recent_locations', JSON.stringify(updated))
  }, [recentLocations])
  
  // Save location to favorites
  const saveLocation = useCallback((location) => {
    const updated = [...savedLocations, { ...location, savedAt: new Date().toISOString() }]
    setSavedLocations(updated)
    localStorage.setItem('addisride_saved_locations', JSON.stringify(updated))
  }, [savedLocations])
  
  // Remove saved location
  const removeSavedLocation = useCallback((id) => {
    const updated = savedLocations.filter(l => l.id !== id)
    setSavedLocations(updated)
    localStorage.setItem('addisride_saved_locations', JSON.stringify(updated))
  }, [savedLocations])
  
  return {
    query,
    setQuery,
    results,
    isLoading,
    recentLocations,
    savedLocations,
    saveRecentLocation,
    saveLocation,
    removeSavedLocation
  }
}

// ============================================
// USE ROUTE PREVIEW HOOK
// ============================================

export function useRoutePreview(pickup, destination) {
  const [routeInfo, setRouteInfo] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  
  useEffect(() => {
    if (!pickup || !destination) {
      setRouteInfo(null)
      return
    }
    
    setIsLoading(true)
    
    // Simulate route calculation
    const timer = setTimeout(() => {
      // Calculate approximate distance based on price difference
      const priceDiff = Math.abs((pickup.price || 60) - (destination.price || 50))
      const distance = (1 + priceDiff / 30).toFixed(1)
      const duration = Math.floor(distance * 3)
      const traffic = ['Light', 'Moderate', 'Heavy'][Math.floor(Math.random() * 3)]
      const trafficDelay = traffic === 'Light' ? 0 : traffic === 'Moderate' ? 5 : 12
      
      setRouteInfo({
        distance,
        duration: `${duration} min`,
        traffic,
        trafficDelay,
        estimatedPrice: Math.floor(((pickup.price || 60) + (destination.price || 50)) / 2)
      })
      setIsLoading(false)
    }, 500)
    
    return () => clearTimeout(timer)
  }, [pickup, destination])
  
  return { routeInfo, isLoading }
}

export default useBooking