import { useState, useEffect, useCallback, useRef } from 'react'

// ============================================
// DRIVER SEARCH HOOK
// ============================================

export function useDriverSearch(pickup, destination, price, options = {}) {
  const [searchState, setSearchState] = useState({
    status: 'idle', // idle, searching, found, timeout, error
    progress: 0,
    message: '',
    driversFound: [],
    selectedDriver: null,
    eta: null,
    distance: null,
    error: null
  })
  
  const [searchProgress, setSearchProgress] = useState(0)
  const [searchMessage, setSearchMessage] = useState('')
  const [nearbyDrivers, setNearbyDrivers] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  
  const searchInterval = useRef(null)
  const progressInterval = useRef(null)
  
  // Search messages for different stages
  const searchMessages = [
    { progress: 0, message: '🔍 Finding nearest drivers...', detail: 'Searching within 3km radius' },
    { progress: 20, message: '📡 Contacting drivers near you...', detail: 'Checking availability' },
    { progress: 40, message: '💰 Matching with best fares...', detail: `Comparing with ETB ${price}` },
    { progress: 60, message: '⭐ Checking driver ratings...', detail: 'Filtering top-rated drivers' },
    { progress: 80, message: '🚗 Assigning your driver...', detail: 'Finding the best match' },
    { progress: 95, message: '🎉 Almost there!', detail: 'Driver is being notified' }
  ]
  
  // Generate nearby drivers based on pickup zone
  const generateNearbyDrivers = useCallback(() => {
    const zones = ['Bole', 'Kirkos', 'Arada', 'Yeka', 'Lideta']
    const pickupZone = pickup?.zone || zones[Math.floor(Math.random() * zones.length)]
    
    const drivers = []
    const driverCount = 3 + Math.floor(Math.random() * 8) // 3-10 drivers
    
    for (let i = 0; i < driverCount; i++) {
      const distance = (0.5 + Math.random() * 3).toFixed(1)
      const eta = Math.ceil(distance * 2) + 1
      
      drivers.push({
        id: i + 1,
        name: ['Abebe T.', 'Meron D.', 'Dawit K.', 'Sosina A.', 'Henok M.', 'Tigist W.', 'Samuel G.', 'Hanna B.'][Math.floor(Math.random() * 8)],
        rating: (4 + Math.random()).toFixed(1),
        totalRides: 100 + Math.floor(Math.random() * 5000),
        carModel: ['Toyota Corolla', 'Hyundai Accent', 'Kia Rio', 'Toyota Yaris', 'Toyota Camry'][Math.floor(Math.random() * 5)],
        carColor: ['Silver', 'White', 'Black', 'Blue', 'Red'][Math.floor(Math.random() * 5)],
        plateNumber: `AA-${Math.floor(1000 + Math.random() * 9000)}`,
        distance: distance,
        eta: `${eta} min`,
        price: Math.floor(price * (0.8 + Math.random() * 0.5)),
        acceptanceRate: 70 + Math.floor(Math.random() * 30),
        completionRate: 80 + Math.floor(Math.random() * 20),
        languages: ['Amharic', 'English', ...(Math.random() > 0.7 ? ['Oromo'] : [])],
        personality: {
          style: ['Calm', 'Friendly', 'Professional', 'Energetic', 'Relaxed'][Math.floor(Math.random() * 5)],
          music: ['Ethio-jazz', 'Ethiopian pop', 'Afrobeat', 'Gospel', 'No music'][Math.floor(Math.random() * 5)],
          talkative: ['Very chatty', 'Loves conversation', 'Speaks when spoken to', 'Quiet ride'][Math.floor(Math.random() * 4)]
        },
        photo: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 50) + 1}.jpg`
      })
    }
    
    return drivers.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
  }, [pickup, price])
  
  // Calculate search radius based on price and time
  const calculateSearchRadius = useCallback(() => {
    const hour = new Date().getHours()
    const isRushHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)
    
    let radius = 3 // base radius in km
    
    if (isRushHour) {
      radius = 2 // Smaller radius during rush hour (more drivers)
    }
    
    if (price > 100) {
      radius = 4 // Larger radius for higher fares
    }
    
    return radius
  }, [price])
  
  // Start driver search
  const startSearch = useCallback(() => {
    if (!pickup || !destination) {
      setSearchState(prev => ({ ...prev, status: 'error', error: 'Missing pickup or destination' }))
      return
    }
    
    setSearchState(prev => ({ ...prev, status: 'searching', progress: 0, message: '', error: null }))
    setSearchProgress(0)
    setIsLoading(true)
    
    let currentProgress = 0
    let messageIndex = 0
    
    // Progress simulation
    progressInterval.current = setInterval(() => {
      currentProgress += 2
      setSearchProgress(currentProgress)
      
      const messageStage = searchMessages.find(m => currentProgress >= m.progress)
      if (messageStage && messageIndex < searchMessages.indexOf(messageStage)) {
        messageIndex = searchMessages.indexOf(messageStage)
        setSearchMessage(messageStage.message)
        setSearchState(prev => ({ ...prev, message: messageStage.message, progress: currentProgress }))
      }
      
      if (currentProgress >= 100) {
        clearInterval(progressInterval.current)
      }
    }, 100)
    
    // Simulate driver search completion
    const timer = setTimeout(() => {
      const drivers = generateNearbyDrivers()
      setNearbyDrivers(drivers)
      
      setSearchState(prev => ({
        ...prev,
        status: 'found',
        progress: 100,
        driversFound: drivers,
        selectedDriver: drivers[0],
        eta: drivers[0].eta,
        distance: drivers[0].distance,
        message: '✨ Driver found! ✨'
      }))
      
      setSearchMessage('✨ Driver found! ✨')
      setIsLoading(false)
      
      if (progressInterval.current) {
        clearInterval(progressInterval.current)
      }
    }, 6000) // 6 second search time
    
    return () => clearTimeout(timer)
  }, [pickup, destination, generateNearbyDrivers])
  
  // Select a specific driver
  const selectDriver = useCallback((driverId) => {
    const driver = nearbyDrivers.find(d => d.id === driverId)
    if (driver) {
      setSearchState(prev => ({
        ...prev,
        selectedDriver: driver,
        eta: driver.eta,
        distance: driver.distance
      }))
      return true
    }
    return false
  }, [nearbyDrivers])
  
  // Cancel search
  const cancelSearch = useCallback(() => {
    if (progressInterval.current) {
      clearInterval(progressInterval.current)
    }
    
    setSearchState(prev => ({
      ...prev,
      status: 'cancelled',
      progress: 0,
      message: 'Search cancelled'
    }))
    
    setIsLoading(false)
  }, [])
  
  // Retry search
  const retrySearch = useCallback(() => {
    cancelSearch()
    startSearch()
  }, [cancelSearch, startSearch])
  
  // Expand search radius
  const expandSearchRadius = useCallback(() => {
    const newRadius = calculateSearchRadius() + 2
    setSearchState(prev => ({
      ...prev,
      message: `Expanding search radius to ${newRadius}km...`
    }))
    
    // Simulate expanded search
    setTimeout(() => {
      const moreDrivers = generateNearbyDrivers()
      setNearbyDrivers(prev => [...prev, ...moreDrivers.slice(0, 3)])
    }, 1500)
  }, [calculateSearchRadius, generateNearbyDrivers])
  
  // Get estimated wait time
  const getEstimatedWaitTime = useCallback(() => {
    const hour = new Date().getHours()
    const isRushHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)
    
    if (isRushHour) {
      return { min: 2, max: 5, message: 'Drivers are active nearby' }
    } else if (hour >= 22 || hour <= 5) {
      return { min: 5, max: 10, message: 'Fewer drivers available at night' }
    } else {
      return { min: 3, max: 7, message: 'Average wait time' }
    }
  }, [])
  
  // Get driver availability in zone
  const getDriverAvailability = useCallback((zone) => {
    const hour = new Date().getHours()
    const isRushHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)
    
    const zoneMultipliers = {
      'Bole': 1.5,
      'Kirkos': 1.3,
      'Arada': 1.2,
      'Yeka': 0.9,
      'Lideta': 1.0,
      'Nifas Silk': 0.8,
      'Gulele': 0.7
    }
    
    const baseAvailability = isRushHour ? 0.8 : 0.5
    const multiplier = zoneMultipliers[zone] || 1.0
    
    return Math.min(1, baseAvailability * multiplier)
  }, [])
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current)
      }
    }
  }, [])
  
  return {
    searchState,
    searchProgress,
    searchMessage,
    nearbyDrivers,
    isLoading,
    startSearch,
    selectDriver,
    cancelSearch,
    retrySearch,
    expandSearchRadius,
    getEstimatedWaitTime,
    getDriverAvailability,
    calculateSearchRadius
  }
}

// ============================================
// USE DRIVER FILTERS HOOK
// ============================================

export function useDriverFilters(drivers) {
  const [filters, setFilters] = useState({
    minRating: 0,
    maxPrice: null,
    language: null,
    personality: null,
    sortBy: 'distance' // distance, rating, price
  })
  
  const [filteredDrivers, setFilteredDrivers] = useState(drivers)
  
  useEffect(() => {
    let filtered = [...drivers]
    
    // Filter by minimum rating
    if (filters.minRating > 0) {
      filtered = filtered.filter(d => d.rating >= filters.minRating)
    }
    
    // Filter by maximum price
    if (filters.maxPrice) {
      filtered = filtered.filter(d => d.price <= filters.maxPrice)
    }
    
    // Filter by language
    if (filters.language) {
      filtered = filtered.filter(d => d.languages.includes(filters.language))
    }
    
    // Filter by personality
    if (filters.personality) {
      filtered = filtered.filter(d => d.personality.style === filters.personality)
    }
    
    // Sort drivers
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'rating':
          return b.rating - a.rating
        case 'price':
          return a.price - b.price
        case 'distance':
        default:
          return parseFloat(a.distance) - parseFloat(b.distance)
      }
    })
    
    setFilteredDrivers(filtered)
  }, [drivers, filters])
  
  const updateFilter = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }, [])
  
  const resetFilters = useCallback(() => {
    setFilters({
      minRating: 0,
      maxPrice: null,
      language: null,
      personality: null,
      sortBy: 'distance'
    })
  }, [])
  
  return {
    filters,
    filteredDrivers,
    updateFilter,
    resetFilters
  }
}

// ============================================
// USE DRIVER TRACKING HOOK
// ============================================

export function useDriverTracking(driverId, onLocationUpdate) {
  const [driverLocation, setDriverLocation] = useState(null)
  const [isTracking, setIsTracking] = useState(false)
  const [eta, setEta] = useState(null)
  const [distance, setDistance] = useState(null)
  
  const trackingInterval = useRef(null)
  
  // Generate random location around Addis Ababa
  const generateRandomLocation = () => {
    return {
      lat: 9.005 + (Math.random() - 0.5) * 0.1,
      lng: 38.763 + (Math.random() - 0.5) * 0.1,
      timestamp: new Date().toISOString()
    }
  }
  
  // Calculate distance between two points
  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLng = (lng2 - lng1) * Math.PI / 180
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R * c
  }
  
  // Start tracking driver
  const startTracking = useCallback((startLocation, destinationLocation) => {
    setIsTracking(true)
    setDriverLocation(startLocation)
    
    let progress = 0
    const totalDistance = calculateDistance(
      startLocation.lat, startLocation.lng,
      destinationLocation.lat, destinationLocation.lng
    )
    
    trackingInterval.current = setInterval(() => {
      progress += 0.05
      
      if (progress >= 1) {
        // Arrived at destination
        clearInterval(trackingInterval.current)
        setIsTracking(false)
        if (onLocationUpdate) {
          onLocationUpdate(destinationLocation, true)
        }
        return
      }
      
      // Interpolate location
      const currentLat = startLocation.lat + (destinationLocation.lat - startLocation.lat) * progress
      const currentLng = startLocation.lng + (destinationLocation.lng - startLocation.lng) * progress
      
      const currentLocation = {
        lat: currentLat,
        lng: currentLng,
        timestamp: new Date().toISOString()
      }
      
      setDriverLocation(currentLocation)
      
      // Calculate remaining distance and ETA
      const remainingDistance = totalDistance * (1 - progress)
      const speed = 30 // km/h average
      const remainingTime = (remainingDistance / speed) * 60
      
      setDistance(remainingDistance.toFixed(1))
      setEta(Math.ceil(remainingTime))
      
      if (onLocationUpdate) {
        onLocationUpdate(currentLocation, false)
      }
    }, 2000)
  }, [onLocationUpdate])
  
  // Stop tracking
  const stopTracking = useCallback(() => {
    if (trackingInterval.current) {
      clearInterval(trackingInterval.current)
    }
    setIsTracking(false)
  }, [])
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (trackingInterval.current) {
        clearInterval(trackingInterval.current)
      }
    }
  }, [])
  
  return {
    driverLocation,
    isTracking,
    eta,
    distance,
    startTracking,
    stopTracking,
    generateRandomLocation
  }
}

export default useDriverSearch