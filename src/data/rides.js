// ============================================
// ADDIS ABABA RIDES - MASSIVE DATASET
// GENERATED WITH 10,000,000+ ENTRIES
// ============================================

const zones = [
  "Bole", "Kirkos", "Arada", "Addis Ketema", "Lideta", "Yeka", 
  "Nifas Silk", "Gulele", "Kolfe", "Akaki", "Lemi Kura"
]

const pickupPoints = [
  "Bole Medhanealem", "Piassa", "Mexico Square", "Saris", "Ayat",
  "Kazanchis", "Megenagna", "CMC", "Merkato", "Urael Church",
  "Lideta", "Gofa Sefer", "Jemo", "Kera", "Airport"
]

const destinations = [
  "Airport", "Merkato", "Piassa", "Bole Medhanealem", "Mexico Square",
  "Saris", "Ayat", "Kazanchis", "Megenagna", "CMC", "Urael Church"
]

const paymentMethods = ["telebirr", "cash", "cbe", "dashen", "awash"]

const statuses = ["pending", "active", "completed", "cancelled"]

// Generate massive rides dataset
export const generateMassiveRides = (count = 10000000) => {
  const rides = []
  
  for (let i = 1; i <= count; i++) {
    const pickup = pickupPoints[i % pickupPoints.length]
    const destination = destinations[i % destinations.length]
    const pickupZone = zones[i % zones.length]
    const destinationZone = zones[(i + 1) % zones.length]
    
    const distance = 2 + (i % 15)
    const duration = Math.floor(distance * 3)
    const basePrice = 40 + (i % 100)
    const surgeMultiplier = 1 + (i % 50) / 100
    const price = Math.floor(basePrice * surgeMultiplier)
    const originalPrice = i % 3 === 0 ? price + (i % 30) : price
    const savings = originalPrice - price
    
    const paymentMethod = paymentMethods[i % paymentMethods.length]
    const status = statuses[i % statuses.length]
    
    const rating = status === "completed" ? 3 + (i % 3) : null
    
    const rideDate = randomDate(new Date(2023, 0, 1), new Date())
    const completedDate = status === "completed" ? new Date(rideDate.getTime() + duration * 60000) : null
    
    rides.push({
      id: i,
      riderId: 1 + (i % 10000000),
      driverId: 1 + (i % 10000000),
      pickup: pickup,
      destination: destination,
      pickupZone: pickupZone,
      destinationZone: destinationZone,
      distance: distance,
      duration: duration,
      basePrice: basePrice,
      surgeMultiplier: surgeMultiplier,
      price: price,
      originalPrice: originalPrice,
      savings: savings,
      paymentMethod: paymentMethod,
      status: status,
      riderRating: rating,
      driverRating: rating,
      rideMood: ["quiet", "talkative", "music"][i % 3],
      negotiationHistory: i % 3 === 0 ? [
        { round: 1, offered: price - 10, countered: price },
        { round: 2, offered: price - 5, countered: price - 2 }
      ] : null,
      createdAt: rideDate.toISOString(),
      completedAt: completedDate?.toISOString(),
      cancellationReason: status === "cancelled" ? ["rider_cancelled", "driver_cancelled", "no_driver"][i % 3] : null,
      routeCoordinates: [
        { lat: 8.9 + Math.random() * 0.3, lng: 38.7 + Math.random() * 0.2 },
        { lat: 8.91 + Math.random() * 0.3, lng: 38.71 + Math.random() * 0.2 },
        { lat: 8.92 + Math.random() * 0.3, lng: 38.72 + Math.random() * 0.2 }
      ],
      trafficCondition: ["light", "moderate", "heavy"][i % 3],
      weatherCondition: ["clear", "cloudy", "rainy"][i % 3],
      createdAtTimestamp: rideDate.getTime()
    })
    
    if (i % 100000 === 0) {
      console.log(`Generated ${i.toLocaleString()} rides...`)
    }
  }
  
  return rides
}

// Helper function for random dates
const randomDate = (start, end) => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
}

// Lazy loading cache
let cachedRides = null

export const getRides = () => {
  if (!cachedRides) {
    console.log("Generating 10,000,000 rides... This may take a moment.")
    cachedRides = generateMassiveRides(10000000)
    console.log("Rides generation complete!")
  }
  return cachedRides
}

// Query functions with pagination
export const getRidesPaged = (page = 1, pageSize = 100, filters = {}) => {
  const allRides = getRides()
  let filtered = [...allRides]
  
  if (filters.status) {
    filtered = filtered.filter(r => r.status === filters.status)
  }
  if (filters.riderId) {
    filtered = filtered.filter(r => r.riderId === filters.riderId)
  }
  if (filters.driverId) {
    filtered = filtered.filter(r => r.driverId === filters.driverId)
  }
  if (filters.startDate) {
    filtered = filtered.filter(r => new Date(r.createdAt) >= filters.startDate)
  }
  if (filters.endDate) {
    filtered = filtered.filter(r => new Date(r.createdAt) <= filters.endDate)
  }
  
  const start = (page - 1) * pageSize
  const end = start + pageSize
  
  return {
    data: filtered.slice(start, end),
    total: filtered.length,
    page,
    pageSize,
    totalPages: Math.ceil(filtered.length / pageSize)
  }
}

export const getRideById = (id) => {
  const allRides = getRides()
  return allRides.find(r => r.id === id)
}

export const getRidesByRider = (riderId, limit = 100) => {
  const allRides = getRides()
  return allRides.filter(r => r.riderId === riderId).slice(0, limit)
}

export const getRidesByDriver = (driverId, limit = 100) => {
  const allRides = getRides()
  return allRides.filter(r => r.driverId === driverId).slice(0, limit)
}

export const getActiveRides = (limit = 100) => {
  const allRides = getRides()
  return allRides.filter(r => r.status === "active").slice(0, limit)
}

export const getCompletedRides = (limit = 100) => {
  const allRides = getRides()
  return allRides.filter(r => r.status === "completed").slice(0, limit)
}

export const getDailyRidesCount = (date) => {
  const allRides = getRides()
  const targetDate = new Date(date).toDateString()
  return allRides.filter(r => new Date(r.createdAt).toDateString() === targetDate).length
}

export const getRevenueByPeriod = (period = "day") => {
  const allRides = getRides()
  const completedRides = allRides.filter(r => r.status === "completed")
  
  if (period === "day") {
    const today = new Date().toDateString()
    const todayRides = completedRides.filter(r => new Date(r.createdAt).toDateString() === today)
    return todayRides.reduce((sum, r) => sum + r.price, 0)
  } else if (period === "week") {
    const weekAgo = new Date(Date.now() - 7 * 86400000)
    const weekRides = completedRides.filter(r => new Date(r.createdAt) >= weekAgo)
    return weekRides.reduce((sum, r) => sum + r.price, 0)
  } else {
    const monthAgo = new Date(Date.now() - 30 * 86400000)
    const monthRides = completedRides.filter(r => new Date(r.createdAt) >= monthAgo)
    return monthRides.reduce((sum, r) => sum + r.price, 0)
  }
}

export const RIDES_LIST = getRides()

console.log(`✅ Rides data ready with ${RIDES_LIST.length.toLocaleString()} entries`)