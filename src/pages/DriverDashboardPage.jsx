import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ============================================
// MOCK DATA
// ============================================

const EARNINGS_DATA = {
  today: 850,
  week: 4850,
  month: 18500,
  lifetime: 125000
}

const WEEKLY_EARNINGS = [
  { day: 'Mon', amount: 650 },
  { day: 'Tue', amount: 720 },
  { day: 'Wed', amount: 580 },
  { day: 'Thu', amount: 890 },
  { day: 'Fri', amount: 950 },
  { day: 'Sat', amount: 720 },
  { day: 'Sun', amount: 340 }
]

const ACHIEVEMENTS = [
  { id: 1, name: 'Top Rated', icon: '⭐', unlocked: true, description: '4.9+ star rating' },
  { id: 2, name: 'Fast Responder', icon: '⚡', unlocked: true, description: 'Response under 5s' },
  { id: 3, name: '1000+ Rides', icon: '🏆', unlocked: false, description: 'Complete 1000 rides' },
  { id: 4, name: 'Perfect Week', icon: '📅', unlocked: true, description: '7 days online' },
  { id: 5, name: 'Night Owl', icon: '🦉', unlocked: false, description: '50 night rides' },
  { id: 6, name: 'Early Bird', icon: '🌅', unlocked: true, description: '50 morning rides' }
]

const HOT_ZONES = [
  { zone: 'Bole', demand: 'high', rides: 24, color: '#ef4444' },
  { zone: 'Piassa', demand: 'medium', rides: 12, color: '#f59e0b' },
  { zone: 'Mexico', demand: 'high', rides: 18, color: '#ef4444' },
  { zone: 'Megenagna', demand: 'low', rides: 5, color: '#10b981' }
]

// ============================================
// STYLES
// ============================================

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#0a0a0f',
    color: 'white',
    padding: '16px',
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
  statusBar: {
    backgroundColor: '#1a1a23',
    borderRadius: '20px',
    padding: '16px',
    marginBottom: '20px',
    border: '1px solid rgba(245,125,20,0.2)'
  },
  statusRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px'
  },
  onlineStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  onlineDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: '#10b981',
    boxShadow: '0 0 8px #10b981'
  },
  offlineDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: '#ef4444'
  },
  toggleButton: {
    backgroundColor: '#10b981',
    color: 'black',
    fontWeight: 'bold',
    padding: '8px 20px',
    borderRadius: '40px',
    border: 'none',
    cursor: 'pointer'
  },
  toggleOffButton: {
    backgroundColor: '#ef4444',
    color: 'white'
  },
  earningsToday: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#f57d14'
  },
  requestCard: {
    backgroundColor: '#1a1a23',
    borderRadius: '20px',
    padding: '20px',
    marginBottom: '20px',
    border: '2px solid #f57d14',
    position: 'relative',
    overflow: 'hidden'
  },
  requestHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px'
  },
  requestTimer: {
    backgroundColor: '#ef4444',
    padding: '4px 8px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  requestActions: {
    display: 'flex',
    gap: '12px',
    marginTop: '16px'
  },
  acceptButton: {
    flex: 1,
    backgroundColor: '#10b981',
    color: 'white',
    fontWeight: 'bold',
    padding: '12px',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer'
  },
  declineButton: {
    flex: 1,
    backgroundColor: '#ef4444',
    color: 'white',
    fontWeight: 'bold',
    padding: '12px',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer'
  },
  counterButton: {
    flex: 1,
    backgroundColor: '#f57d14',
    color: 'black',
    fontWeight: 'bold',
    padding: '12px',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '12px',
    marginBottom: '20px'
  },
  statCard: {
    backgroundColor: '#1a1a23',
    borderRadius: '16px',
    padding: '16px',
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
  progressBar: {
    height: '6px',
    backgroundColor: '#2a2a35',
    borderRadius: '3px',
    marginTop: '8px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#f57d14',
    borderRadius: '3px'
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '12px',
    marginTop: '8px'
  },
  earningsChart: {
    backgroundColor: '#1a1a23',
    borderRadius: '20px',
    padding: '20px',
    marginBottom: '20px'
  },
  chartBars: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: '150px',
    marginTop: '16px'
  },
  chartBar: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px'
  },
  bar: {
    width: '30px',
    backgroundColor: '#f57d14',
    borderRadius: '6px',
    transition: 'height 0.5s ease'
  },
  achievementsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '12px',
    marginBottom: '20px'
  },
  achievementCard: {
    backgroundColor: '#1a1a23',
    borderRadius: '16px',
    padding: '12px',
    textAlign: 'center'
  },
  achievementLocked: {
    opacity: 0.5
  },
  hotZonesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '20px'
  },
  hotZoneItem: {
    backgroundColor: '#1a1a23',
    borderRadius: '16px',
    padding: '16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  demandBadge: {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: 'bold'
  },
  tabBar: {
    display: 'flex',
    gap: '8px',
    marginBottom: '20px',
    backgroundColor: '#1a1a23',
    borderRadius: '16px',
    padding: '6px'
  },
  tab: {
    flex: 1,
    padding: '12px',
    borderRadius: '12px',
    textAlign: 'center',
    cursor: 'pointer',
    border: 'none',
    background: 'none',
    color: '#9ca3af',
    fontSize: '14px'
  },
  tabActive: {
    backgroundColor: '#f57d14',
    color: 'black'
  }
}

// ============================================
// EARNINGS CHART COMPONENT
// ============================================

function EarningsChart() {
  const maxEarning = Math.max(...WEEKLY_EARNINGS.map(d => d.amount))

  return (
    <div style={styles.earningsChart}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <span style={{ fontWeight: 'bold' }}>Weekly Earnings</span>
        <span style={{ fontSize: '12px', color: '#9ca3af' }}>ETB {EARNINGS_DATA.week}</span>
      </div>
      <div style={styles.chartBars}>
        {WEEKLY_EARNINGS.map((day, idx) => (
          <div key={idx} style={styles.chartBar}>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: (day.amount / maxEarning) * 120 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              style={{ ...styles.bar, height: (day.amount / maxEarning) * 120 }}
            />
            <span style={{ fontSize: '10px', color: '#9ca3af' }}>{day.day}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================
// LIVE REQUEST CARD
// ============================================

function LiveRequestCard({ request, onAccept, onDecline, onCounter }) {
  const [timer, setTimer] = useState(15)

  useEffect(() => {
    if (timer <= 0) {
      onDecline()
      return
    }
    const interval = setInterval(() => setTimer(prev => prev - 1), 1000)
    return () => clearInterval(interval)
  }, [timer])

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      style={styles.requestCard}
    >
      <div style={styles.requestHeader}>
        <div>
          <div style={{ fontWeight: 'bold' }}>{request.riderName}</div>
          <div style={{ fontSize: '12px', color: '#9ca3af' }}>⭐ {request.riderRating}</div>
        </div>
        <div style={styles.requestTimer}>⏱️ {timer}s</div>
      </div>
      
      <div style={{ marginBottom: '8px' }}>
        <div style={{ fontSize: '13px' }}>📍 {request.pickup}</div>
        <div style={{ fontSize: '13px', color: '#9ca3af' }}>→ {request.destination}</div>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <span style={{ fontSize: '12px', color: '#9ca3af' }}>📏 {request.distance} km</span>
        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#f57d14' }}>ETB {request.offer}</span>
      </div>
      
      <div style={styles.requestActions}>
        <button onClick={onAccept} style={styles.acceptButton}>✅ Accept</button>
        <button onClick={onDecline} style={styles.declineButton}>❌ Decline</button>
        <button onClick={onCounter} style={styles.counterButton}>💰 +10</button>
      </div>
    </motion.div>
  )
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function DriverDashboard() {
  const [isOnline, setIsOnline] = useState(true)
  const [activeTab, setActiveTab] = useState('home')
  const [hasRequest, setHasRequest] = useState(true)
  const [dailyGoal, setDailyGoal] = useState(1000)
  const [currentEarnings, setCurrentEarnings] = useState(650)

  const [currentRequest, setCurrentRequest] = useState({
    riderName: 'Biruk Tesfaye',
    riderRating: 4.9,
    pickup: 'Bole Medhanealem',
    destination: 'Piassa',
    distance: 3.2,
    offer: 85
  })

  const handleAccept = () => {
    alert(`✅ Ride accepted! Pick up ${currentRequest.riderName} at ${currentRequest.pickup}`)
    setHasRequest(false)
    setCurrentEarnings(prev => prev + currentRequest.offer)
  }

  const handleDecline = () => {
    setHasRequest(false)
    setTimeout(() => {
      setHasRequest(true)
      setCurrentRequest({
        ...currentRequest,
        offer: currentRequest.offer + 5
      })
    }, 5000)
  }

  const handleCounter = () => {
    setCurrentRequest({
      ...currentRequest,
      offer: currentRequest.offer + 10
    })
    alert(`💰 Counter-offer sent: ETB ${currentRequest.offer + 10}`)
  }

  const acceptanceRate = 92
  const completionRate = 98
  const responseTime = 4.2

  const goalProgress = (currentEarnings / dailyGoal) * 100

  return (
    <div style={styles.container}>
      
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => window.history.back()}>←</button>
        <span style={styles.headerTitle}>Driver Dashboard</span>
        <div style={{ width: 40 }} />
      </div>

      {/* Status Bar */}
      <div style={styles.statusBar}>
        <div style={styles.statusRow}>
          <div style={styles.onlineStatus}>
            <div style={isOnline ? styles.onlineDot : styles.offlineDot} />
            <span style={{ fontWeight: 'bold' }}>{isOnline ? 'Online' : 'Offline'}</span>
            <span style={{ fontSize: '12px', color: '#9ca3af' }}>• Bole</span>
          </div>
          <button
            onClick={() => setIsOnline(!isOnline)}
            style={isOnline ? styles.toggleButton : { ...styles.toggleButton, ...styles.toggleOffButton }}
          >
            {isOnline ? 'Go Offline' : 'Go Online'}
          </button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: '13px', color: '#9ca3af' }}>Today's Earnings</span>
          <span style={styles.earningsToday}>ETB {currentEarnings}</span>
        </div>
      </div>

      {/* Live Request Card */}
      <AnimatePresence>
        {hasRequest && isOnline && (
          <LiveRequestCard
            request={currentRequest}
            onAccept={handleAccept}
            onDecline={handleDecline}
            onCounter={handleCounter}
          />
        )}
      </AnimatePresence>

      {/* Tab Bar */}
      <div style={styles.tabBar}>
        {['home', 'earnings', 'stats', 'profile'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              ...styles.tab,
              ...(activeTab === tab ? styles.tabActive : {})
            }}
          >
            {tab === 'home' && '🏠 Home'}
            {tab === 'earnings' && '💰 Earnings'}
            {tab === 'stats' && '📊 Stats'}
            {tab === 'profile' && '👤 Profile'}
          </button>
        ))}
      </div>

      {/* Home Tab */}
      {activeTab === 'home' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Stats Grid */}
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{EARNINGS_DATA.week}</div>
              <div style={styles.statLabel}>This Week</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{EARNINGS_DATA.month}</div>
              <div style={styles.statLabel}>This Month</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{acceptanceRate}%</div>
              <div style={styles.statLabel}>Acceptance Rate</div>
              <div style={styles.progressBar}>
                <div style={{ ...styles.progressFill, width: `${acceptanceRate}%` }} />
              </div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{completionRate}%</div>
              <div style={styles.statLabel}>Completion Rate</div>
              <div style={styles.progressBar}>
                <div style={{ ...styles.progressFill, width: `${completionRate}%` }} />
              </div>
            </div>
          </div>

          {/* Daily Goal */}
          <div style={styles.statCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: 'bold' }}>🎯 Daily Goal</span>
              <span>ETB {currentEarnings} / {dailyGoal}</span>
            </div>
            <div style={styles.progressBar}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${goalProgress}%` }}
                transition={{ duration: 0.5 }}
                style={{ ...styles.progressFill, backgroundColor: goalProgress >= 100 ? '#10b981' : '#f57d14' }}
              />
            </div>
            {goalProgress >= 100 && (
              <div style={{ marginTop: '8px', fontSize: '12px', color: '#10b981', textAlign: 'center' }}>
                🎉 Goal achieved! +50 bonus points!
              </div>
            )}
          </div>

          {/* Achievements */}
          <div style={styles.sectionTitle}>🏅 Achievements</div>
          <div style={styles.achievementsGrid}>
            {ACHIEVEMENTS.map(ach => (
              <div key={ach.id} style={{ ...styles.achievementCard, ...(!ach.unlocked ? styles.achievementLocked : {}) }}>
                <div style={{ fontSize: '24px', marginBottom: '4px' }}>{ach.icon}</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{ach.name}</div>
                <div style={{ fontSize: '9px', color: '#9ca3af' }}>{ach.description}</div>
              </div>
            ))}
          </div>

          {/* Hot Zones */}
          <div style={styles.sectionTitle}>🔥 High Demand Areas</div>
          <div style={styles.hotZonesList}>
            {HOT_ZONES.map(zone => (
              <div key={zone.zone} style={styles.hotZoneItem}>
                <div>
                  <div style={{ fontWeight: 'bold' }}>{zone.zone}</div>
                  <div style={{ fontSize: '11px', color: '#9ca3af' }}>{zone.rides} rides today</div>
                </div>
                <div style={{
                  ...styles.demandBadge,
                  backgroundColor: zone.demand === 'high' ? '#ef444420' : zone.demand === 'medium' ? '#f59e0b20' : '#10b98120',
                  color: zone.color
                }}>
                  {zone.demand === 'high' ? '🔥 High' : zone.demand === 'medium' ? '🟡 Medium' : '🟢 Low'}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Earnings Tab */}
      {activeTab === 'earnings' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <EarningsChart />
          
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statValue}>ETB {EARNINGS_DATA.today}</div>
              <div style={styles.statLabel}>Today</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statValue}>ETB {EARNINGS_DATA.week}</div>
              <div style={styles.statLabel}>This Week</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statValue}>ETB {EARNINGS_DATA.month}</div>
              <div style={styles.statLabel}>This Month</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statValue}>ETB {EARNINGS_DATA.lifetime}</div>
              <div style={styles.statLabel}>Lifetime</div>
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Average per Ride</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#f57d14' }}>ETB 85</div>
            <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '4px' }}>Based on 142 rides</div>
          </div>
        </motion.div>
      )}

      {/* Stats Tab */}
      {activeTab === 'stats' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div style={styles.statCard}>
            <div style={{ fontWeight: 'bold', marginBottom: '12px' }}>Performance Metrics</div>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '13px' }}>Acceptance Rate</span>
                <span style={{ fontSize: '13px', color: '#f57d14' }}>{acceptanceRate}%</span>
              </div>
              <div style={styles.progressBar}>
                <div style={{ ...styles.progressFill, width: `${acceptanceRate}%` }} />
              </div>
            </div>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '13px' }}>Completion Rate</span>
                <span style={{ fontSize: '13px', color: '#f57d14' }}>{completionRate}%</span>
              </div>
              <div style={styles.progressBar}>
                <div style={{ ...styles.progressFill, width: `${completionRate}%` }} />
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '13px' }}>Avg Response Time</span>
                <span style={{ fontSize: '13px', color: '#f57d14' }}>{responseTime}s</span>
              </div>
              <div style={styles.progressBar}>
                <div style={{ ...styles.progressFill, width: `${(20 - responseTime) / 20 * 100}%`, backgroundColor: '#10b981' }} />
              </div>
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={{ fontWeight: 'bold', marginBottom: '12px' }}>Ride Summary</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span>Total Rides</span>
              <span style={{ fontWeight: 'bold' }}>1,428</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span>Total Distance</span>
              <span style={{ fontWeight: 'bold' }}>4,250 km</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Total Hours</span>
              <span style={{ fontWeight: 'bold' }}>845 hrs</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <img
              src="https://randomuser.me/api/portraits/men/1.jpg"
              alt="Driver"
              style={{ width: '80px', height: '80px', borderRadius: '50%', border: '3px solid #f57d14', marginBottom: '12px' }}
            />
            <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Abebe Tilahun</div>
            <div style={{ fontSize: '12px', color: '#9ca3af' }}>⭐ 4.8 • Member since 2022</div>
          </div>

          <div style={styles.statCard}>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '4px' }}>Phone</div>
              <div style={{ fontWeight: 'bold' }}>+251-911-123456</div>
            </div>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '4px' }}>Vehicle</div>
              <div style={{ fontWeight: 'bold' }}>Toyota Corolla (Silver)</div>
            </div>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '4px' }}>Plate Number</div>
              <div style={{ fontWeight: 'bold' }}>AA-1234</div>
            </div>
            <div>
              <div style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '4px' }}>Languages</div>
              <div style={{ fontWeight: 'bold' }}>Amharic, English, Oromo</div>
            </div>
          </div>

          <button style={styles.acceptButton}>✏️ Edit Profile</button>
        </motion.div>
      )}
    </div>
  )
}