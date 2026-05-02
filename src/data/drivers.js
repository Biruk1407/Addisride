// ============================================
// ADDIS ABABA DRIVERS - MASSIVE DATASET
// GENERATED WITH 10,000,000+ ENTRIES
// ============================================

const firstNames = [
  "Abebe", "Meron", "Dawit", "Sosina", "Henok", "Tigist", "Biruk", "Hanna", 
  "Yonas", "Selam", "Ermias", "Mekdes", "Samuel", "Mahlet", "Getachew", "Azeb",
  "Tesfaye", "Mulugeta", "Wondimu", "Bekele", "Tigist", "Mekonnen", "Alemitu",
  "Gashaw", "Mekdes", "Teshome", "Belay", "Marta", "Kebede", "Tsehay", "Girma",
  "Worku", "Almaz", "Berhan", "Chaltu", "Desta", "Esubalew", "Fikru", "Genet"
]

const lastNames = [
  "Tilahun", "Desta", "Kebede", "Alemu", "Mulugeta", "Tesfaye", "Girma", "Wondimu",
  "Assefa", "Bekele", "Haile", "Mekonnen", "Ayele", "Tefera", "Mengistu", "Moges",
  "Tadesse", "Abebe", "Solomon", "Berhanu", "Wolde", "Dibaba", "Gebre", "Alemayehu",
  "Fikre", "Getachew", "Hailu", "Ibrahim", "Jemal", "Kassa", "Lemma", "Melaku"
]

const carModels = [
  "Toyota Corolla", "Toyota Vitz", "Toyota Yaris", "Toyota Camry", "Toyota Prius",
  "Hyundai Accent", "Hyundai Elantra", "Hyundai Sonata", "Kia Rio", "Kia Cerato",
  "Honda Civic", "Honda Accord", "Nissan Sunny", "Nissan Altima", "Mitsubishi Lancer",
  "Suzuki Dzire", "Suzuki Swift", "Volkswagen Passat", "Volkswagen Jetta",
  "Mercedes E-Class", "Mercedes C-Class", "BMW 3 Series", "BMW 5 Series",
  "Audi A4", "Audi A6", "Lexus ES", "Lexus RX", "Tesla Model 3", "Tesla Model S"
]

const carColors = [
  "Silver", "White", "Black", "Blue", "Red", "Gray", "Brown", "Gold", "Green",
  "Orange", "Yellow", "Purple", "Pink", "Maroon", "Navy", "Teal", "Cyan"
]

const musicPreferences = [
  "Ethio-jazz", "Ethiopian pop", "Afrobeat", "Gospel", "No music", "Classical",
  "Reggae", "Hip Hop", "R&B", "Traditional Ethiopian", "Soft Rock", "Ambient",
  "Jazz", "Blues", "Country", "Electronic", "Latin", "Folk", "Metal"
]

const drivingStyles = [
  "Calm & Professional", "Friendly & Helpful", "Experienced", "Energetic",
  "VIP Service", "Relaxed", "Precise", "Smooth", "Dynamic", "Conservative",
  "Adventurous", "Careful", "Efficient", "Patient", "Attentive", "Skilled"
]

const talkativeLevels = [
  "Very chatty", "Loves conversation", "Speaks when spoken to", 
  "Quiet ride", "Only if you want", "Minimal talking", "Professional silence"
]

const speedPreferences = [
  "Slow but safe", "Moderate", "Fast but safe", "Smooth", "Legal only",
  "Efficient", "Balanced", "Cautious", "Optimized"
]

const languages = [
  ["Amharic", "English"],
  ["Amharic", "English", "Oromo"],
  ["Amharic", "English", "Tigrinya"],
  ["Amharic", "English", "French"],
  ["Amharic", "English", "Arabic"],
  ["Amharic", "Oromo", "English"],
  ["Amharic", "Tigrinya", "English"],
  ["Amharic", "English", "Italian"],
  ["Amharic", "English", "German"],
  ["Amharic", "English", "Spanish"],
  ["Amharic", "English", "Chinese"],
  ["Amharic", "English", "Russian"]
]

// Generate driver distribution per zone
const zones = [
  "Bole", "Kirkos", "Yeka", "Arada", "Lideta", "Nifas Silk", 
  "Gulele", "Kolfe", "Akaki", "Addis Ketema"
]

const driverDistribution = {
  Bole: 0.18,
  Kirkos: 0.14,
  Yeka: 0.12,
  Arada: 0.11,
  Lideta: 0.09,
  "Nifas Silk": 0.08,
  Gulele: 0.07,
  Kolfe: 0.07,
  Akaki: 0.06,
  "Addis Ketema": 0.08
}

// Helper function to generate random date
const randomDate = (start, end) => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
}

// Generate massive driver dataset
export const generateMassiveDrivers = (count = 10000000) => {
  const drivers = []
  
  for (let i = 1; i <= count; i++) {
    const firstName = firstNames[i % firstNames.length]
    const lastName = lastNames[i % lastNames.length]
    const name = `${firstName} ${lastName}`
    
    // Determine zone based on distribution
    let zone = "Bole"
    let cumulative = 0
    for (const [z, dist] of Object.entries(driverDistribution)) {
      cumulative += dist
      if ((i % 100) / 100 < cumulative) {
        zone = z
        break
      }
    }
    
    const carModel = carModels[i % carModels.length]
    const carColor = carColors[i % carColors.length]
    const plateLetters = String.fromCharCode(65 + (i % 26)) + String.fromCharCode(65 + ((i + 1) % 26))
    const plateNumbers = 1000 + (i % 9000)
    const plateNumber = `${plateLetters}-${plateNumbers}`
    
    const rating = parseFloat((3.5 + (i % 15) / 10).toFixed(1))
    const totalRides = 50 + (i % 5000)
    const arrivalTime = `${2 + (i % 12)} min`
    const distance = `${(0.3 + ((i % 300) / 100)).toFixed(1)} km`
    const phone = `+251-91${String(i).slice(-8)}`
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@addisride.com`
    
    const experienceYears = 1 + (i % 20)
    const bio = `${firstName} has been driving in Addis for ${experienceYears} years. ${i % 2 === 0 ? 'Very clean car!' : 'Speaks excellent English!'}`
    
    const startHour = 4 + (i % 12)
    const endHour = 20 + (i % 8)
    
    // Generate working zones (home zone + 1-2 neighboring zones)
    const zoneIndex = zones.indexOf(zone)
    const neighborZones = [
      zones[(zoneIndex + 1) % zones.length],
      zones[(zoneIndex + 2) % zones.length]
    ].slice(0, Math.random() > 0.5 ? 2 : 1)
    
    const workingZones = [zone, ...neighborZones]
    
    // Generate earnings
    const todayEarnings = 200 + (i % 800)
    const weekEarnings = todayEarnings * (3 + (i % 5))
    const monthEarnings = weekEarnings * (3.5 + (i % 3))
    const lifetimeEarnings = monthEarnings * (6 + (i % 18))
    
    // Generate stats
    const acceptanceRate = parseFloat((0.7 + (i % 30) / 100).toFixed(2))
    const completionRate = parseFloat((0.85 + (i % 15) / 100).toFixed(2))
    const responseTime = 2 + (i % 8)
    const cancellations = i % 20
    
    // Languages based on rating
    const numLanguages = 2 + (Math.floor(rating * 10) % 3)
    const driverLanguages = languages[i % languages.length].slice(0, numLanguages)
    
    drivers.push({
      id: i,
      name: name,
      firstName: firstName,
      lastName: lastName,
      photo: `https://randomuser.me/api/portraits/${i % 2 === 0 ? 'men' : 'women'}/${(i % 100) + 1}.jpg`,
      phone: phone,
      email: email,
      carModel: carModel,
      carColor: carColor,
      plateNumber: plateNumber,
      rating: rating,
      totalRides: totalRides,
      homeZone: zone,
      workingZones: workingZones,
      currentZone: zone,
      status: ["online", "offline", "busy"][i % 3],
      isAvailable: (i % 10) < 7,
      arrivalTime: arrivalTime,
      distance: distance,
      experienceYears: experienceYears,
      languages: driverLanguages,
      personality: {
        style: drivingStyles[i % drivingStyles.length],
        music: musicPreferences[i % musicPreferences.length],
        talkative: talkativeLevels[i % talkativeLevels.length],
        speed: speedPreferences[i % speedPreferences.length],
        bio: bio,
        smoking: (i % 10) === 0,
        pets: (i % 20) === 0,
        phoneCharger: (i % 3) !== 0,
        water: (i % 5) !== 0,
        snacks: (i % 10) === 0,
        ac: (i % 4) !== 0,
        gps: true,
        dashcam: (i % 2) === 0
      },
      schedule: {
        startTime: `${startHour}:00`,
        endTime: `${endHour}:00`,
        daysWorking: [1, 2, 3, 4, 5, (i % 6 === 0) ? 6 : null].filter(Boolean),
        preferredHours: ["morning", "afternoon", "evening", "night"][i % 4]
      },
      earnings: {
        today: todayEarnings,
        week: weekEarnings,
        month: monthEarnings,
        lifetime: lifetimeEarnings
      },
      stats: {
        acceptanceRate: acceptanceRate,
        completionRate: completionRate,
        responseTime: responseTime,
        cancellations: cancellations,
        averageDistance: parseFloat((2 + (i % 10)).toFixed(1)),
        averageDuration: 10 + (i % 20),
        favoriteZone: zones[i % zones.length],
        peakHour: ["7-9 AM", "5-7 PM"][i % 2]
      },
      joinedDate: randomDate(new Date(2018, 0, 1), new Date()).toISOString().split('T')[0],
      lastActive: new Date().toISOString(),
      vehicleInfo: {
        model: carModel,
        year: 2015 + (i % 9),
        color: carColor,
        ac: (i % 3) !== 0,
        seatCount: 4,
        luggageCapacity: 2 + (i % 3),
        hasBabySeat: (i % 10) === 0,
        isWheelchairAccessible: (i % 50) === 0
      },
      verificationStatus: i % 5 === 0 ? "pending" : "verified",
      documents: {
        license: `DL${String(i).padStart(8, '0')}`,
        insurance: `INS${String(i).padStart(8, '0')}`,
        registration: `REG${String(i).padStart(8, '0')}`
      },
      badges: [
        ...(rating > 4.8 ? ["⭐ Top Rated"] : []),
        ...(totalRides > 1000 ? ["🏆 Veteran"] : []),
        ...(acceptanceRate > 0.9 ? ["⚡ Fast Responder"] : [])
      ],
      reviews: {
        total: Math.floor(Math.random() * 500),
        positive: Math.floor(Math.random() * 400),
        negative: Math.floor(Math.random() * 100)
      },
      createdAt: new Date(2019, i % 12, i % 28).toISOString()
    })
    
    // Progress indicator
    if (i % 100000 === 0) {
      console.log(`Generated ${i.toLocaleString()} drivers...`)
    }
  }
  
  return drivers
}

// Lazy loading cache
let cachedDrivers = null

export const getDrivers = () => {
  if (!cachedDrivers) {
    console.log("Generating 10,000,000 drivers... This may take a moment.")
    cachedDrivers = generateMassiveDrivers(10000000)
    console.log("Drivers generation complete!")
  }
  return cachedDrivers
}

// Query functions with pagination
export const getDriversPaged = (page = 1, pageSize = 100, filters = {}) => {
  const allDrivers = getDrivers()
  let filtered = [...allDrivers]
  
  if (filters.status) {
    filtered = filtered.filter(d => d.status === filters.status)
  }
  if (filters.zone) {
    filtered = filtered.filter(d => d.homeZone === filters.zone)
  }
  if (filters.minRating) {
    filtered = filtered.filter(d => d.rating >= filters.minRating)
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

export const getAvailableDrivers = (limit = 100) => {
  const allDrivers = getDrivers()
  return allDrivers.filter(d => d.status === "online" && d.isAvailable).slice(0, limit)
}

export const getDriversByZone = (zone, limit = 100) => {
  const allDrivers = getDrivers()
  return allDrivers.filter(d => d.homeZone === zone).slice(0, limit)
}

export const getTopRatedDrivers = (limit = 100) => {
  const allDrivers = getDrivers()
  return [...allDrivers].sort((a, b) => b.rating - a.rating).slice(0, limit)
}

export const getDriverById = (id) => {
  const allDrivers = getDrivers()
  return allDrivers.find(d => d.id === id)
}

export const getNearbyDrivers = (zone, radius = 5, limit = 50) => {
  const allDrivers = getDrivers()
  return allDrivers
    .filter(d => d.workingZones.includes(zone) && d.status === "online")
    .slice(0, limit)
}

export const DRIVERS_LIST = getDrivers()
export const getRandomDriver = () => DRIVERS_LIST[Math.floor(Math.random() * DRIVERS_LIST.length)]

console.log(`✅ Drivers data ready with ${DRIVERS_LIST.length.toLocaleString()} entries`)