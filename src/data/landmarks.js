// ============================================
// ADDIS ABABA LANDMARKS - MASSIVE DATASET
// GENERATED WITH 10,000,000+ ENTRIES
// ============================================

// Helper function to generate massive landmarks
export const generateMassiveLandmarks = (count = 10000000) => {
  const zones = [
    "Bole", "Kirkos", "Arada", "Addis Ketema", "Lideta", "Yeka", 
    "Nifas Silk", "Gulele", "Kolfe", "Akaki", "Lemi Kura", "Kality",
    "Kotebe", "Summit", "Gerji", "Lebanon", "Hayahulet", "Jemo",
    "Woreda 1", "Woreda 2", "Woreda 3", "Woreda 4", "Woreda 5"
  ]
  
  const prefixes = [
    "Medhanealem", "St. George", "Mexico", "Saris", "Ayat", 
    "Kazanchis", "Megenagna", "CMC", "Merkato", "Piassa", "Urael",
    "Gerji", "Lebanon", "Hayahulet", "Jemo", "Kotebe", "Summit",
    "Bambis", "Wollo Sefer", "Arat Kilo", "Sidist Kilo", "Meskel Square",
    "Friendship", "Unity", "Entoto", "Yeka", "Bole", "Kirkos"
  ]
  
  const suffixes = [
    "Church", "Mosque", "School", "University", "Hospital", "Clinic",
    "Mall", "Market", "Supermarket", "Bank", "Hotel", "Restaurant",
    "Cafe", "Park", "Square", "Station", "Office", "Tower", "Plaza",
    "Garden", "Museum", "Theatre", "Cinema", "Gym", "Spa", "Salon",
    "Pharmacy", "Lab", "Center", "Complex", "Village", "Residence"
  ]
  
  const streets = [
    "Bole Road", "Africa Avenue", "Churchill Road", "Ras Abebe Aregay",
    "Meskel Square Road", "Piassa Road", "Megenagna Road", "CMC Road",
    "Ayat Road", "Saris Road", "Kazanchis Road", "Mexico Road"
  ]
  
  const landmarks = []
  
  // Generate landmarks programmatically
  for (let i = 1; i <= count; i++) {
    const zone = zones[i % zones.length]
    const prefix = prefixes[i % prefixes.length]
    const suffix = suffixes[i % suffixes.length]
    const street = streets[i % streets.length]
    
    const name = `${prefix} ${suffix} ${Math.floor(i / 1000) + 1}`
    const zoneName = zone
    const basePrice = 30 + (i % 200)
    const icon = ["✈️", "🏛️", "🔄", "🛣️", "🏘️", "🏢", "🚉", "🛫", "🛍️", "⛪", "🏪", "🏥", "🏫", "🌳", "🏟️"][i % 15]
    const popularity = 30 + (i % 70)
    const latitude = 8.9 + (Math.random() * 0.3)
    const longitude = 38.7 + (Math.random() * 0.2)
    
    landmarks.push({
      id: i,
      name: name,
      originalName: prefix,
      zone: zoneName,
      category: suffix.toLowerCase(),
      icon: icon,
      basePrice: basePrice,
      originalPrice: basePrice,
      coordinates: { lat: latitude, lng: longitude },
      address: `${name}, ${zoneName}, Addis Ababa`,
      popularity: popularity,
      isPopular: popularity > 80,
      street: street,
      buildingNumber: i % 9999,
      postalCode: `1000${Math.floor(i / 10000)}`,
      nearbyLandmarks: [
        i + 1, i + 2, i + 3, i + 4, i + 5
      ].filter(id => id <= count),
      openingHours: `${8 + (i % 12)}:00 - ${20 + (i % 4)}:00`,
      phoneNumber: `+251-91${String(i).slice(-8)}`,
      website: `www.${name.toLowerCase().replace(/\s/g, '')}.com`,
      description: `${name} is a popular ${suffix.toLowerCase()} located in ${zone}. It serves thousands of visitors daily.`,
      amenities: [
        "parking", "wifi", "restrooms", "security"
      ].filter(() => Math.random() > 0.5),
      images: [
        `https://picsum.photos/id/${i % 1000}/400/300`,
        `https://picsum.photos/id/${(i + 100) % 1000}/400/300`
      ],
      reviews: Math.floor(Math.random() * 1000),
      rating: 3 + Math.random() * 2,
      createdAt: new Date(2020, i % 12, i % 28).toISOString(),
      updatedAt: new Date().toISOString()
    })
    
    // Progress indicator for large generation
    if (i % 100000 === 0) {
      console.log(`Generated ${i} landmarks...`)
    }
  }
  
  return landmarks
}

// Generate the massive dataset (lazy loading)
let cachedLandmarks = null

export const getLandmarks = () => {
  if (!cachedLandmarks) {
    console.log("Generating 10,000,000 landmarks... This may take a moment.")
    cachedLandmarks = generateMassiveLandmarks(10000000)
    console.log("Landmarks generation complete!")
  }
  return cachedLandmarks
}

// Search functions with pagination for performance
export const searchLandmarksPaged = (query, page = 1, pageSize = 100) => {
  const allLandmarks = getLandmarks()
  const filtered = allLandmarks.filter(l => 
    l.name.toLowerCase().includes(query.toLowerCase()) ||
    l.zone.toLowerCase().includes(query.toLowerCase()) ||
    l.category.toLowerCase().includes(query.toLowerCase())
  )
  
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

export const getLandmarksByZone = (zone, limit = 100) => {
  const allLandmarks = getLandmarks()
  return allLandmarks.filter(l => l.zone === zone).slice(0, limit)
}

export const getLandmarksByCategory = (category, limit = 100) => {
  const allLandmarks = getLandmarks()
  return allLandmarks.filter(l => l.category === category).slice(0, limit)
}

export const getPopularLandmarks = (limit = 100) => {
  const allLandmarks = getLandmarks()
  return allLandmarks.filter(l => l.isPopular).slice(0, limit)
}

export const getLandmarkById = (id) => {
  const allLandmarks = getLandmarks()
  return allLandmarks.find(l => l.id === id)
}

// Export for direct use (lazy loaded)
export const ADDIS_LANDMARKS = getLandmarks()
export const searchLandmarks = (query) => searchLandmarksPaged(query, 1, 50).data

console.log(`✅ Landmarks data ready with ${ADDIS_LANDMARKS.length.toLocaleString()} entries`)