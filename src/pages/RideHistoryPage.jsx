import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ============================================
// SAMPLE RIDE DATA
// ============================================

const SAMPLE_RIDES = [
  {
    id: 1,
    pickup: "Bole Medhanealem",
    destination: "Piassa",
    date: "2024-01-15",
    time: "14:30",
    price: 120,
    originalPrice: 150,
    savings: 30,
    distance: "3.2 km",
    duration: "9 min",
    driver: {
      name: "Abebe T.",
      rating: 4.8,
      photo: "https://randomuser.me/api/portraits/men/1.jpg",
      carModel: "Toyota Corolla"
    },
    paymentMethod: "CBE",
    rating: 5,
    receiptNo: "AR-ABC123"
  },
  {
    id: 2,
    pickup: "Mexico Square",
    destination: "Saris",
    date: "2024-01-14",
    time: "08:15",
    price: 85,
    originalPrice: 100,
    savings: 15,
    distance: "2.1 km",
    duration: "6 min",
    driver: {
      name: "Meron D.",
      rating: 4.9,
      photo: "https://randomuser.me/api/portraits/women/2.jpg",
      carModel: "Hyundai Accent"
    },
    paymentMethod: "Telebirr",
    rating: null,
    receiptNo: "AR-DEF456"
  },
  {
    id: 3,
    pickup: "CMC",
    destination: "Bole Airport",
    date: "2024-01-12",
    time: "19:45",
    price: 95,
    originalPrice: 110,
    savings: 15,
    distance: "4.5 km",
    duration: "12 min",
    driver: {
      name: "Dawit K.",
      rating: 4.7,
      photo: "https://randomuser.me/api/portraits/men/3.jpg",
      carModel: "Kia Rio"
    },
    paymentMethod: "Cash",
    rating: 4,
    receiptNo: "AR-GHI789"
  },
  {
    id: 4,
    pickup: "Kazanchis",
    destination: "Megenagna",
    date: "2024-01-10",
    time: "17:20",
    price: 70,
    originalPrice: 85,
    savings: 15,
    distance: "1.8 km",
    duration: "5 min",
    driver: {
      name: "Sosina A.",
      rating: 4.9,
      photo: "https://randomuser.me/api/portraits/women/4.jpg",
      carModel: "Toyota Yaris"
    },
    paymentMethod: "Dashen",
    rating: 5,
    receiptNo: "AR-JKL012"
  },
  {
    id: 5,
    pickup: "Piassa",
    destination: "Merkato",
    date: "2024-01-08",
    time: "11:00",
    price: 55,
    originalPrice: 65,
    savings: 10,
    distance: "1.5 km",
    duration: "4 min",
    driver: {
      name: "Henok M.",
      rating: 4.8,
      photo: "https://randomuser.me/api/portraits/men/5.jpg",
      carModel: "Toyota Camry"
    },
    paymentMethod: "Telebirr",
    rating: 4,
    receiptNo: "AR-MNO345"
  },
  {
    id: 6,
    pickup: "Bole Airport",
    destination: "Saris",
    date: "2024-01-05",
    time: "22:30",
    price: 110,
    originalPrice: 130,
    savings: 20,
    distance: "5.2 km",
    duration: "14 min",
    driver: {
      name: "Abebe T.",
      rating: 4.8,
      photo: "https://randomuser.me/api/portraits/men/1.jpg",
      carModel: "Toyota Corolla"
    },
    paymentMethod: "CBE",
    rating: 5,
    receiptNo: "AR-PQR678"
  }
]

// ============================================
// STYLES
// ============================================

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#0a0a0f',
    color: 'white',
    padding: '20px',
    paddingBottom: '40px',
    maxWidth: '500px',
    margin: '0 auto'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px',
    paddingTop: '10px'
  },
  backButton: {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    backgroundColor: '#1a1a23',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    border: 'none',
    color: 'white',
    fontSize: '18px'
  },
  headerTitle: {
    fontSize: '20px',
    fontWeight: 'bold'
  },
  statsCard: {
    background: 'linear-gradient(135deg, #1a1a23 0%, #0f0f15 100%)',
    borderRadius: '20px',
    padding: '20px',
    marginBottom: '20px',
    border: '1px solid rgba(245,125,20,0.2)'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
    marginBottom: '16px'
  },
  statItem: {
    textAlign: 'center'
  },
  statValue: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#f57d14',
    marginBottom: '4px'
  },
  statLabel: {
    fontSize: '11px',
    color: '#9ca3af'
  },
  insightsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '12px',
    paddingTop: '12px',
    borderTop: '1px solid #2a2a35',
    fontSize: '12px',
    color: '#9ca3af'
  },
  filterSection: {
    marginBottom: '20px'
  },
  filterTitle: {
    fontSize: '14px',
    color: '#9ca3af',
    marginBottom: '12px'
  },
  filterChips: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '16px'
  },
  chip: {
    padding: '8px 16px',
    borderRadius: '40px',
    backgroundColor: '#1a1a23',
    border: 'none',
    color: 'white',
    fontSize: '13px',
    cursor: 'pointer'
  },
  chipActive: {
    backgroundColor: '#f57d14',
    color: 'black'
  },
  searchInput: {
    width: '100%',
    backgroundColor: '#1a1a23',
    border: '1px solid #2a2a35',
    borderRadius: '16px',
    padding: '12px 16px',
    color: 'white',
    fontSize: '14px',
    marginBottom: '20px'
  },
  timeline: {
    position: 'relative',
    paddingLeft: '20px'
  },
  timelineLine: {
    position: 'absolute',
    left: '8px',
    top: '0',
    bottom: '0',
    width: '2px',
    backgroundColor: '#2a2a35'
  },
  timelineItem: {
    position: 'relative',
    marginBottom: '20px'
  },
  timelineDot: {
    position: 'absolute',
    left: '-12px',
    top: '20px',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    backgroundColor: '#f57d14',
    border: '2px solid #0a0a0f',
    zIndex: 2
  },
  rideCard: {
    backgroundColor: '#1a1a23',
    borderRadius: '16px',
    padding: '16px',
    marginLeft: '16px',
    cursor: 'pointer'
  },
  rideHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '8px'
  },
  routeText: {
    fontSize: '15px',
    fontWeight: 'bold'
  },
  priceText: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#f57d14'
  },
  rideDetails: {
    fontSize: '12px',
    color: '#9ca3af',
    marginBottom: '8px'
  },
  driverInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '8px',
    fontSize: '12px'
  },
  driverPhoto: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    objectFit: 'cover'
  },
  expandableContent: {
    marginTop: '12px',
    paddingTop: '12px',
    borderTop: '1px solid #2a2a35'
  },
  actionButtons: {
    display: 'flex',
    gap: '12px',
    marginTop: '12px'
  },
  actionButton: {
    flex: 1,
    backgroundColor: 'transparent',
    border: '1px solid #2a2a35',
    borderRadius: '12px',
    padding: '8px',
    fontSize: '12px',
    cursor: 'pointer',
    color: '#f57d14'
  },
  ratingStars: {
    display: 'flex',
    gap: '4px',
    marginTop: '8px'
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 20px'
  },
  emptyIcon: {
    fontSize: '64px',
    marginBottom: '16px'
  },
  emptyTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '8px'
  },
  emptyText: {
    fontSize: '14px',
    color: '#9ca3af',
    marginBottom: '20px'
  }
}

// ============================================
// RIDE CARD COMPONENT
// ============================================

function RideCard({ ride, onRebook, onViewReceipt }) {
  const [isExpanded, setIsExpanded] = useState(false)

  const getDateLabel = (dateStr) => {
    const today = new Date().toDateString()
    const rideDate = new Date(dateStr).toDateString()
    const yesterday = new Date(Date.now() - 86400000).toDateString()
    
    if (rideDate === today) return 'Today'
    if (rideDate === yesterday) return 'Yesterday'
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const formatTime = (timeStr) => {
    const [hour, minute] = timeStr.split(':')
    const h = parseInt(hour)
    const ampm = h >= 12 ? 'PM' : 'AM'
    const displayHour = h % 12 || 12
    return `${displayHour}:${minute} ${ampm}`
  }

  return (
    <div style={styles.timelineItem}>
      <div style={styles.timelineDot} />
      <div style={styles.rideCard} onClick={() => setIsExpanded(!isExpanded)}>
        <div style={styles.rideHeader}>
          <div>
            <div style={styles.rideDetails}>
              {getDateLabel(ride.date)} • {formatTime(ride.time)}
            </div>
            <div style={styles.routeText}>
              {ride.pickup} → {ride.destination}
            </div>
          </div>
          <div style={styles.priceText}>ETB {ride.price}</div>
        </div>
        
        <div style={styles.rideDetails}>
          {ride.distance} • {ride.duration}
        </div>
        
        <div style={styles.driverInfo}>
          <img src={ride.driver.photo} alt={ride.driver.name} style={styles.driverPhoto} />
          <span>{ride.driver.name} ⭐ {ride.driver.rating}</span>
        </div>

        {isExpanded && (
          <div style={styles.expandableContent}>
            <div style={{ marginBottom: '8px', fontSize: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#9ca3af' }}>Payment:</span>
                <span>{ride.paymentMethod}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ color: '#9ca3af' }}>Receipt:</span>
                <span>{ride.receiptNo}</span>
              </div>
              {ride.savings > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', color: '#10b981' }}>
                  <span>You saved:</span>
                  <span>ETB {ride.savings}</span>
                </div>
              )}
              {ride.rating && (
                <div style={styles.ratingStars}>
                  <span style={{ color: '#9ca3af' }}>Your rating:</span>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ color: i < ride.rating ? '#fbbf24' : '#4a4a5a' }}>★</span>
                  ))}
                </div>
              )}
            </div>
            
            <div style={styles.actionButtons}>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onRebook(ride)
                }}
                style={styles.actionButton}
              >
                🔁 Rebook
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onViewReceipt(ride)
                }}
                style={styles.actionButton}
              >
                🧾 Receipt
              </button>
              {!ride.rating && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    alert(`Rate your ride with ${ride.driver.name}!`)
                  }}
                  style={{ ...styles.actionButton, color: '#10b981' }}
                >
                  ⭐ Rate
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ============================================
// RECEIPT MODAL
// ============================================

function ReceiptModal({ ride, onClose }) {
  const handleDownload = () => {
    const html = `
      <!DOCTYPE html>
      <html>
      <head><title>AddisRide Receipt</title>
      <style>
        body { font-family: Arial; padding: 40px; background: #0a0a0f; color: white; }
        .receipt { max-width: 400px; margin: 0 auto; background: #1a1a23; border-radius: 20px; padding: 30px; }
        .header { text-align: center; border-bottom: 1px solid #333; padding-bottom: 20px; }
        .logo { font-size: 40px; }
        .title { font-size: 20px; color: #f57d14; font-weight: bold; }
        .row { display: flex; justify-content: space-between; margin-bottom: 12px; }
        .total { border-top: 1px solid #333; padding-top: 15px; margin-top: 15px; font-size: 18px; font-weight: bold; color: #f57d14; }
        .footer { text-align: center; margin-top: 30px; font-size: 11px; color: #666; }
      </style>
      </head>
      <body>
      <div class="receipt">
        <div class="header"><div class="logo">🚖</div><div class="title">AddisRide</div><div>Smart Taxi Booking</div></div>
        <div class="row"><span>Receipt No:</span><strong>${ride.receiptNo}</strong></div>
        <div class="row"><span>Date:</span><strong>${ride.date}</strong></div>
        <div class="row"><span>Time:</span><strong>${ride.time}</strong></div>
        <div class="row"><span>From:</span><strong>${ride.pickup}</strong></div>
        <div class="row"><span>To:</span><strong>${ride.destination}</strong></div>
        <div class="row"><span>Driver:</span><strong>${ride.driver.name}</strong></div>
        <div class="row"><span>Payment:</span><strong>${ride.paymentMethod}</strong></div>
        <div class="total">Total Paid: ETB ${ride.price}</div>
        <div class="footer">Thank you for riding with AddisRide!<br>❤️ Made for Addis Ababa</div>
      </div>
      </body>
      </html>
    `
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `AddisRide_Receipt_${ride.receiptNo}.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.95)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }} onClick={onClose}>
      <div style={{
        backgroundColor: '#1a1a23',
        borderRadius: '24px',
        padding: '24px',
        textAlign: 'center',
        maxWidth: '300px',
        width: '90%'
      }} onClick={(e) => e.stopPropagation()}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>📄</div>
        <h3 style={{ marginBottom: '8px' }}>Ride Receipt</h3>
        <p style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '16px' }}>{ride.pickup} → {ride.destination}</p>
        <button onClick={handleDownload} style={{
          width: '100%',
          backgroundColor: '#f57d14',
          color: 'black',
          fontWeight: 'bold',
          padding: '12px',
          borderRadius: '12px',
          border: 'none',
          cursor: 'pointer',
          marginBottom: '12px'
        }}>📥 Download PDF</button>
        <button onClick={onClose} style={{
          width: '100%',
          backgroundColor: 'transparent',
          border: '1px solid #2a2a35',
          borderRadius: '12px',
          padding: '12px',
          color: 'white',
          cursor: 'pointer'
        }}>Close</button>
      </div>
    </div>
  )
}

// ============================================
// MAIN COMPONENT - EXPORT DEFAULT
// ============================================

export default function RideHistoryPage() {
  const [rides, setRides] = useState(SAMPLE_RIDES)
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRide, setSelectedRide] = useState(null)

  const getFilteredRides = () => {
    let filtered = [...rides]
    
    const now = new Date()
    const today = now.toDateString()
    const weekAgo = new Date(now)
    weekAgo.setDate(now.getDate() - 7)
    const monthAgo = new Date(now)
    monthAgo.setMonth(now.getMonth() - 1)
    
    if (filter === 'today') {
      filtered = filtered.filter(r => new Date(r.date).toDateString() === today)
    } else if (filter === 'week') {
      filtered = filtered.filter(r => new Date(r.date) >= weekAgo)
    } else if (filter === 'month') {
      filtered = filtered.filter(r => new Date(r.date) >= monthAgo)
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(r =>
        r.pickup.toLowerCase().includes(query) ||
        r.destination.toLowerCase().includes(query) ||
        r.driver.name.toLowerCase().includes(query)
      )
    }
    
    return filtered
  }

  const filteredRides = getFilteredRides()
  
  const totalRides = rides.length
  const totalSpent = rides.reduce((sum, r) => sum + r.price, 0)
  const totalSavings = rides.reduce((sum, r) => sum + (r.savings || 0), 0)
  const ratedRides = rides.filter(r => r.rating)
  const avgRating = ratedRides.length > 0 
    ? ratedRides.reduce((sum, r) => sum + r.rating, 0) / ratedRides.length 
    : 0

  const routeFrequency = {}
  rides.forEach(ride => {
    const route = `${ride.pickup} → ${ride.destination}`
    routeFrequency[route] = (routeFrequency[route] || 0) + 1
  })
  const favoriteRoute = Object.keys(routeFrequency).reduce((a, b) => 
    routeFrequency[a] > routeFrequency[b] ? a : b, '')

  const handleRebook = (ride) => {
    alert(`🚖 Rebooking: ${ride.pickup} → ${ride.destination}\nPrice: ETB ${ride.price}`)
  }

  const handleViewReceipt = (ride) => {
    setSelectedRide(ride)
  }

  return (
    <div style={styles.container}>
      
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => window.history.back()}>←</button>
        <span style={styles.headerTitle}>Ride History</span>
        <div style={{ width: 40 }} />
      </div>

      {/* Stats Card */}
      <div style={styles.statsCard}>
        <div style={styles.statsGrid}>
          <div style={styles.statItem}>
            <div style={styles.statValue}>{totalRides}</div>
            <div style={styles.statLabel}>Total Rides</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statValue}>ETB {totalSpent}</div>
            <div style={styles.statLabel}>Total Spent</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statValue}>ETB {totalSavings}</div>
            <div style={styles.statLabel}>Total Saved</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statValue}>{avgRating.toFixed(1)}★</div>
            <div style={styles.statLabel}>Avg Rating</div>
          </div>
        </div>
        
        <div style={styles.insightsRow}>
          <span>📊 Favorite route:</span>
          <span style={{ color: '#f57d14' }}>{favoriteRoute || '—'}</span>
        </div>
        <div style={styles.insightsRow}>
          <span>🎯 Most active day:</span>
          <span style={{ color: '#f57d14' }}>Weekdays</span>
        </div>
      </div>

      {/* Filters */}
      <div style={styles.filterSection}>
        <div style={styles.filterTitle}>Filter by</div>
        <div style={styles.filterChips}>
          {['all', 'today', 'week', 'month'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                ...styles.chip,
                ...(filter === f ? styles.chipActive : {})
              }}
            >
              {f === 'all' ? 'All' : f === 'today' ? 'Today' : f === 'week' ? 'This Week' : 'This Month'}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="🔍 Search location or driver..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={styles.searchInput}
      />

      {/* Timeline */}
      <div style={styles.timeline}>
        <div style={styles.timelineLine} />
        {filteredRides.map((ride) => (
          <RideCard
            key={ride.id}
            ride={ride}
            onRebook={handleRebook}
            onViewReceipt={handleViewReceipt}
          />
        ))}
        
        {filteredRides.length === 0 && (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🔍</div>
            <div style={styles.emptyTitle}>No matching rides</div>
            <div style={styles.emptyText}>Try changing your filters</div>
          </div>
        )}
      </div>

      {/* Receipt Modal */}
      {selectedRide && (
        <ReceiptModal ride={selectedRide} onClose={() => setSelectedRide(null)} />
      )}
    </div>
  )
}