// ============================================
// ADDIS ABABA USERS - MASSIVE DATASET
// GENERATED WITH 10,000,000+ ENTRIES
// ============================================

const firstNames = [
  "Biruk", "Meron", "Samuel", "Hanna", "Yonas", "Tigist", "Abebe", "Mekdes",
  "Dawit", "Sosina", "Henok", "Selam", "Ermias", "Mahlet", "Getachew", "Azeb",
  "Tesfaye", "Mulugeta", "Wondimu", "Bekele", "Girma", "Worku", "Almaz", "Berhan",
  "Chaltu", "Desta", "Esubalew", "Fikru", "Genet", "Habtamu", "Ibrahim", "Jemal"
]

const lastNames = [
  "Tesfaye", "Desta", "Kebede", "Alemu", "Mulugeta", "Girma", "Wondimu", "Assefa",
  "Bekele", "Haile", "Mekonnen", "Ayele", "Tefera", "Mengistu", "Moges", "Tadesse",
  "Abebe", "Solomon", "Berhanu", "Wolde", "Dibaba", "Gebre", "Alemayehu", "Fikre"
]

const emailDomains = [
  "gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "addisride.com",
  "ethionet.et", "ethiotelecom.et", "icloud.com", "protonmail.com"
]

// Generate massive user dataset
export const generateMassiveUsers = (count = 10000000) => {
  const users = []
  const roles = ["rider", "driver", "admin"]
  
  for (let i = 1; i <= count; i++) {
    const firstName = firstNames[i % firstNames.length]
    const lastName = lastNames[i % lastNames.length]
    const name = `${firstName} ${lastName}`
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@${emailDomains[i % emailDomains.length]}`
    
    const role = i === 1 ? "admin" : (i % 20 === 0 ? "driver" : "rider")
    const totalRides = role === "rider" ? Math.floor(Math.random() * 500) : 0
    const totalSpent = totalRides * (40 + Math.random() * 100)
    const rating = 3 + Math.random() * 2
    
    const joinedDate = randomDate(new Date(2020, 0, 1), new Date())
    const lastActive = randomDate(joinedDate, new Date())
    
    const preferences = {
      preferredMood: ["quiet", "talkative", "music", "entertainment", "work"][i % 5],
      preferredPayment: ["telebirr", "cash", "bank"][i % 3],
      savedLocations: [
        { name: "Home", address: `${firstNames[i % firstNames.length]} Residence, Bole` },
        { name: "Work", address: `${firstNames[i % firstNames.length]} Office, Kirkos` }
      ],
      notifications: {
        email: i % 2 === 0,
        sms: i % 3 === 0,
        push: i % 4 === 0
      },
      language: i % 10 === 0 ? "amharic" : "english"
    }
    
    const paymentMethods = [
      { type: "telebirr", number: `09${String(i).slice(-8)}`, isDefault: i % 2 === 0 },
      { type: "cbe", accountNumber: `1000${String(i).slice(-9)}`, isDefault: i % 3 === 0 }
    ].filter(() => Math.random() > 0.3)
    
    users.push({
      id: i,
      name: name,
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: `+251-91${String(i).slice(-8)}`,
      role: role,
      avatar: `https://randomuser.me/api/portraits/${i % 2 === 0 ? 'men' : 'women'}/${(i % 100) + 1}.jpg`,
      totalRides: totalRides,
      totalSpent: Math.floor(totalSpent),
      rating: parseFloat(rating.toFixed(1)),
      status: i % 10 === 0 ? "inactive" : "active",
      joinedDate: joinedDate.toISOString().split('T')[0],
      lastActive: lastActive.toISOString(),
      preferences: preferences,
      paymentMethods: paymentMethods,
      promoBalance: Math.floor(Math.random() * 500),
      loyaltyPoints: Math.floor(totalRides * 10),
      referralCode: `REF${String(i).toUpperCase().slice(-8)}`,
      referredBy: i % 100 === 0 ? `REF${String(i - 1).toUpperCase().slice(-8)}` : null,
      addresses: [
        {
          type: "home",
          address: `${firstName} Residence, ${["Bole", "Kirkos", "Yeka"][i % 3]}`,
          landmark: ["Bole Medhanealem", "Mexico Square", "Piassa"][i % 3]
        },
        {
          type: "work",
          address: `${firstName} Office, ${["Kazanchis", "CMC", "Megenagna"][i % 3]}`
        }
      ],
      deviceInfo: {
        platform: ["ios", "android", "web"][i % 3],
        version: `${Math.floor(Math.random() * 5)}.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 10)}`
      },
      createdAt: joinedDate.toISOString(),
      updatedAt: new Date().toISOString()
    })
    
    if (i % 100000 === 0) {
      console.log(`Generated ${i.toLocaleString()} users...`)
    }
  }
  
  return users
}

// Helper function for random dates
const randomDate = (start, end) => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
}

// Lazy loading cache
let cachedUsers = null

export const getUsers = () => {
  if (!cachedUsers) {
    console.log("Generating 10,000,000 users... This may take a moment.")
    cachedUsers = generateMassiveUsers(10000000)
    console.log("Users generation complete!")
  }
  return cachedUsers
}

// Query functions with pagination
export const getUsersPaged = (page = 1, pageSize = 100, filters = {}) => {
  const allUsers = getUsers()
  let filtered = [...allUsers]
  
  if (filters.role) {
    filtered = filtered.filter(u => u.role === filters.role)
  }
  if (filters.status) {
    filtered = filtered.filter(u => u.status === filters.status)
  }
  if (filters.minRides) {
    filtered = filtered.filter(u => u.totalRides >= filters.minRides)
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

export const getUserById = (id) => {
  const allUsers = getUsers()
  return allUsers.find(u => u.id === id)
}

export const getActiveUsers = (limit = 100) => {
  const allUsers = getUsers()
  return allUsers.filter(u => u.status === "active").slice(0, limit)
}

export const getTopRiders = (limit = 100) => {
  const allUsers = getUsers()
  return [...allUsers]
    .filter(u => u.role === "rider")
    .sort((a, b) => b.totalRides - a.totalRides)
    .slice(0, limit)
}

export const USERS_LIST = getUsers()

console.log(`✅ Users data ready with ${USERS_LIST.length.toLocaleString()} entries`)