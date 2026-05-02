import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ============================================
// MOCK DATA
// ============================================

const KPI_DATA = {
  activeRides: 124,
  onlineDrivers: 58,
  completedToday: 430,
  revenueToday: 85000,
  totalUsers: 12500,
  totalDrivers: 342,
  avgRating: 4.7,
  cancellationRate: 3.2
}

const RECENT_RIDES = [
  { id: 1, rider: "Biruk T.", driver: "Abebe T.", pickup: "Bole", destination: "Piassa", status: "active", price: 120, time: "2 min ago" },
  { id: 2, rider: "Meron D.", driver: "Dawit K.", pickup: "Mexico", destination: "Saris", status: "active", price: 85, time: "5 min ago" },
  { id: 3, rider: "Samuel G.", driver: "Henok M.", pickup: "CMC", destination: "Airport", status: "completed", price: 150, time: "12 min ago" },
  { id: 4, rider: "Hanna W.", driver: "Meron D.", pickup: "Piassa", destination: "Merkato", status: "pending", price: 55, time: "1 min ago" },
  { id: 5, rider: "Yonas K.", driver: "Abebe T.", pickup: "Kazanchis", destination: "Megenagna", status: "active", price: 70, time: "8 min ago" }
]

const DRIVERS = [
  { id: 1, name: "Abebe Tilahun", status: "online", rating: 4.9, rides: 1240, earnings: 12450, phone: "+251-911-123456", car: "Toyota Corolla" },
  { id: 2, name: "Meron Desta", status: "online", rating: 4.8, rides: 890, earnings: 8900, phone: "+251-922-234567", car: "Hyundai Accent" },
  { id: 3, name: "Dawit Kebede", status: "offline", rating: 4.7, rides: 2100, earnings: 21000, phone: "+251-933-345678", car: "Kia Rio" },
  { id: 4, name: "Sosina Alemu", status: "online", rating: 4.9, rides: 560, earnings: 5600, phone: "+251-944-456789", car: "Toyota Yaris" },
  { id: 5, name: "Henok Mulugeta", status: "busy", rating: 4.8, rides: 1560, earnings: 15600, phone: "+251-955-567890", car: "Toyota Camry" }
]

const USERS = [
  { id: 1, name: "Biruk Tesfaye", email: "biruk@email.com", rides: 45, totalSpent: 5400, status: "active", joined: "2024-01-15" },
  { id: 2, name: "Meron Desta", email: "meron@email.com", rides: 32, totalSpent: 3840, status: "active", joined: "2024-02-20" },
  { id: 3, name: "Samuel Girma", email: "samuel@email.com", rides: 18, totalSpent: 2160, status: "inactive", joined: "2024-03-10" },
  { id: 4, name: "Hanna Wondimu", email: "hanna@email.com", rides: 67, totalSpent: 8040, status: "active", joined: "2023-12-05" },
  { id: 5, name: "Yonas Kebede", email: "yonas@email.com", rides: 23, totalSpent: 2760, status: "active", joined: "2024-01-25" }
]

const WEEKLY_REVENUE = [
  { day: 'Mon', amount: 12500 },
  { day: 'Tue', amount: 14800 },
  { day: 'Wed', amount: 13200 },
  { day: 'Thu', amount: 15600 },
  { day: 'Fri', amount: 18900 },
  { day: 'Sat', amount: 14200 },
  { day: 'Sun', amount: 10800 }
]

const ALERTS = [
  { id: 1, type: 'warning', message: 'Driver rating dropped below 4.0 for Dawit K.', time: '5 min ago' },
  { id: 2, type: 'critical', message: 'High cancellation rate in Bole area (15%)', time: '12 min ago' },
  { id: 3, type: 'info', message: 'Payment failure detected: Telebirr transaction #TX12345', time: '25 min ago' },
  { id: 4, type: 'warning', message: 'Driver Henok M. has been offline for 2 hours', time: '45 min ago' }
]

// ============================================
// STYLES
// ============================================

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#0a0a0f',
    color: 'white',
    display: 'flex'
  },
  sidebar: {
    width: '260px',
    backgroundColor: '#1a1a23',
    minHeight: '100vh',
    padding: '20px',
    borderRight: '1px solid #2a2a35',
    position: 'fixed',
    left: 0,
    top: 0,
    bottom: 0
  },
  logo: {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '1px solid #2a2a35'
  },
  logoAccent: {
    color: '#f57d14'
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    borderRadius: '12px',
    marginBottom: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  navItemActive: {
    backgroundColor: '#f57d14',
    color: 'black'
  },
  mainContent: {
    flex: 1,
    marginLeft: '260px',
    padding: '20px',
    overflowX: 'auto'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px'
  },
  headerTitle: {
    fontSize: '24px',
    fontWeight: 'bold'
  },
  kpiGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '24px'
  },
  kpiCard: {
    backgroundColor: '#1a1a23',
    borderRadius: '16px',
    padding: '20px',
    border: '1px solid #2a2a35'
  },
  kpiValue: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#f57d14',
    marginBottom: '4px'
  },
  kpiLabel: {
    fontSize: '12px',
    color: '#9ca3af'
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '16px',
    marginTop: '8px'
  },
  table: {
    width: '100%',
    backgroundColor: '#1a1a23',
    borderRadius: '16px',
    overflow: 'hidden',
    marginBottom: '24px'
  },
  tableHeader: {
    display: 'grid',
    padding: '12px 16px',
    backgroundColor: '#0f0f15',
    borderBottom: '1px solid #2a2a35',
    fontSize: '12px',
    color: '#9ca3af'
  },
  tableRow: {
    display: 'grid',
    padding: '12px 16px',
    borderBottom: '1px solid #2a2a35',
    fontSize: '13px',
    cursor: 'pointer'
  },
  statusBadge: {
    display: 'inline-block',
    padding: '4px 8px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: 'bold'
  },
  statusActive: {
    backgroundColor: '#10b98120',
    color: '#10b981'
  },
  statusOnline: {
    backgroundColor: '#10b98120',
    color: '#10b981'
  },
  statusOffline: {
    backgroundColor: '#ef444420',
    color: '#ef4444'
  },
  statusBusy: {
    backgroundColor: '#f59e0b20',
    color: '#f59e0b'
  },
  alertCard: {
    backgroundColor: '#1a1a23',
    borderRadius: '12px',
    padding: '12px',
    marginBottom: '8px',
    borderLeft: '3px solid'
  },
  chartContainer: {
    backgroundColor: '#1a1a23',
    borderRadius: '16px',
    padding: '20px',
    marginBottom: '24px'
  },
  chartBars: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: '200px',
    marginTop: '20px'
  },
  chartBar: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px'
  },
  bar: {
    width: '40px',
    backgroundColor: '#f57d14',
    borderRadius: '8px'
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.9)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  modalContent: {
    backgroundColor: '#1a1a23',
    borderRadius: '24px',
    padding: '24px',
    maxWidth: '500px',
    width: '90%'
  },
  progressBar: {
  height: '6px',
  backgroundColor: '#2a2a35',
  borderRadius: '3px',
  overflow: 'hidden'
},
  progressFill: {
  height: '100%',
  backgroundColor: '#f57d14',
  borderRadius: '3px'

}
}
// ============================================
// KPI CARD COMPONENT
// ============================================

function KPICard({ label, value, prefix = '', suffix = '' }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 1000
    const step = value / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [value])

  return (
    <div style={styles.kpiCard}>
      <div style={styles.kpiValue}>{prefix}{count.toLocaleString()}{suffix}</div>
      <div style={styles.kpiLabel}>{label}</div>
    </div>
  )
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [selectedDriver, setSelectedDriver] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)
  const [selectedRide, setSelectedRide] = useState(null)

  const maxRevenue = Math.max(...WEEKLY_REVENUE.map(d => d.amount))

  const navItems = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'drivers', label: '🚖 Drivers', icon: '🚖' },
    { id: 'users', label: '👥 Users', icon: '👥' },
    { id: 'rides', label: '🚗 Rides', icon: '🚗' },
    { id: 'analytics', label: '📈 Analytics', icon: '📈' },
    { id: 'alerts', label: '⚠️ Alerts', icon: '⚠️' }
  ]

  return (
    <div style={styles.container}>
      
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.logo}>
          Addis<span style={styles.logoAccent}>Admin</span>
        </div>
        
        {navItems.map(item => (
          <div
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            style={{
              ...styles.navItem,
              ...(activeTab === item.id ? styles.navItemActive : {})
            }}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerTitle}>
            {navItems.find(i => i.id === activeTab)?.label}
          </div>
          <div style={{ fontSize: '12px', color: '#9ca3af' }}>
            Last updated: {new Date().toLocaleTimeString()}
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* KPI Grid */}
            <div style={styles.kpiGrid}>
              <KPICard label="Active Rides" value={KPI_DATA.activeRides} />
              <KPICard label="Online Drivers" value={KPI_DATA.onlineDrivers} />
              <KPICard label="Completed Today" value={KPI_DATA.completedToday} />
              <KPICard label="Revenue Today" value={KPI_DATA.revenueToday} prefix="ETB " />
              <KPICard label="Total Users" value={KPI_DATA.totalUsers} />
              <KPICard label="Total Drivers" value={KPI_DATA.totalDrivers} />
              <KPICard label="Avg Rating" value={KPI_DATA.avgRating} suffix="★" />
              <KPICard label="Cancellation Rate" value={KPI_DATA.cancellationRate} suffix="%" />
            </div>

            {/* Revenue Chart */}
            <div style={styles.chartContainer}>
              <div style={{ fontWeight: 'bold', marginBottom: '16px' }}>Weekly Revenue</div>
              <div style={styles.chartBars}>
                {WEEKLY_REVENUE.map((day, idx) => (
                  <div key={idx} style={styles.chartBar}>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: (day.amount / maxRevenue) * 150 }}
                      transition={{ duration: 0.5, delay: idx * 0.05 }}
                      style={{ ...styles.bar, height: (day.amount / maxRevenue) * 150 }}
                    />
                    <span style={{ fontSize: '11px', color: '#9ca3af' }}>{day.day}</span>
                    <span style={{ fontSize: '10px', color: '#f57d14' }}>ETB {day.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Rides */}
            <div style={styles.sectionTitle}>Recent Rides</div>
            <div style={styles.table}>
              <div style={{ ...styles.tableHeader, gridTemplateColumns: '1fr 1fr 2fr 2fr 1fr 1fr' }}>
                <span>ID</span><span>Rider</span><span>Pickup</span><span>Destination</span><span>Status</span><span>Price</span>
              </div>
              {RECENT_RIDES.map(ride => (
                <div
                  key={ride.id}
                  onClick={() => setSelectedRide(ride)}
                  style={{ ...styles.tableRow, gridTemplateColumns: '1fr 1fr 2fr 2fr 1fr 1fr', cursor: 'pointer' }}
                >
                  <span>{ride.id}</span>
                  <span>{ride.rider}</span>
                  <span>{ride.pickup}</span>
                  <span>{ride.destination}</span>
                  <span>
                    <span style={{
                      ...styles.statusBadge,
                      ...(ride.status === 'active' ? styles.statusActive : ride.status === 'completed' ? { backgroundColor: '#10b98120', color: '#10b981' } : { backgroundColor: '#f59e0b20', color: '#f59e0b' })
                    }}>
                      {ride.status}
                    </span>
                  </span>
                  <span style={{ color: '#f57d14' }}>ETB {ride.price}</span>
                </div>
              ))}
            </div>

            {/* Alerts */}
            <div style={styles.sectionTitle}>System Alerts</div>
            {ALERTS.map(alert => (
              <div
                key={alert.id}
                style={{
                  ...styles.alertCard,
                  borderLeftColor: alert.type === 'critical' ? '#ef4444' : alert.type === 'warning' ? '#f59e0b' : '#3b82f6'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '13px' }}>{alert.message}</span>
                  <span style={{ fontSize: '10px', color: '#9ca3af' }}>{alert.time}</span>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Drivers Tab */}
        {activeTab === 'drivers' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={styles.table}>
              <div style={{ ...styles.tableHeader, gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr 2fr' }}>
                <span>ID</span><span>Name</span><span>Status</span><span>Rating</span><span>Rides</span><span>Phone</span>
              </div>
              {DRIVERS.map(driver => (
                <div
                  key={driver.id}
                  onClick={() => setSelectedDriver(driver)}
                  style={{ ...styles.tableRow, gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr 2fr', cursor: 'pointer' }}
                >
                  <span>{driver.id}</span>
                  <span style={{ fontWeight: 'bold' }}>{driver.name}</span>
                  <span>
                    <span style={{
                      ...styles.statusBadge,
                      ...(driver.status === 'online' ? styles.statusOnline : driver.status === 'offline' ? styles.statusOffline : styles.statusBusy)
                    }}>
                      {driver.status}
                    </span>
                  </span>
                  <span>⭐ {driver.rating}</span>
                  <span>{driver.rides}</span>
                  <span style={{ fontSize: '11px' }}>{driver.phone}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={styles.table}>
              <div style={{ ...styles.tableHeader, gridTemplateColumns: '1fr 2fr 2fr 1fr 1fr 1fr' }}>
                <span>ID</span><span>Name</span><span>Email</span><span>Rides</span><span>Spent</span><span>Status</span>
              </div>
              {USERS.map(user => (
                <div
                  key={user.id}
                  onClick={() => setSelectedUser(user)}
                  style={{ ...styles.tableRow, gridTemplateColumns: '1fr 2fr 2fr 1fr 1fr 1fr', cursor: 'pointer' }}
                >
                  <span>{user.id}</span>
                  <span style={{ fontWeight: 'bold' }}>{user.name}</span>
                  <span style={{ fontSize: '12px' }}>{user.email}</span>
                  <span>{user.rides}</span>
                  <span>ETB {user.totalSpent}</span>
                  <span>
                    <span style={{ ...styles.statusBadge, ...styles.statusActive }}>{user.status}</span>
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Rides Tab */}
        {activeTab === 'rides' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={styles.table}>
              <div style={{ ...styles.tableHeader, gridTemplateColumns: '1fr 2fr 2fr 2fr 1fr 1fr' }}>
                <span>ID</span><span>Rider</span><span>Driver</span><span>Route</span><span>Status</span><span>Price</span>
              </div>
              {RECENT_RIDES.map(ride => (
                <div key={ride.id} style={{ ...styles.tableRow, gridTemplateColumns: '1fr 2fr 2fr 2fr 1fr 1fr' }}>
                  <span>{ride.id}</span>
                  <span>{ride.rider}</span>
                  <span>{ride.driver}</span>
                  <span>{ride.pickup} → {ride.destination}</span>
                  <span>
                    <span style={{ ...styles.statusBadge, ...styles.statusActive }}>{ride.status}</span>
                  </span>
                  <span style={{ color: '#f57d14' }}>ETB {ride.price}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={styles.kpiGrid}>
              <KPICard label="Peak Hour" value="7-9 AM" />
              <KPICard label="Most Active Area" value="Bole" />
              <KPICard label="Avg Ride Cost" value={85} prefix="ETB " />
              <KPICard label="Top Driver" value="Abebe T." />
            </div>
            
            <div style={styles.chartContainer}>
              <div style={{ fontWeight: 'bold', marginBottom: '16px' }}>Payment Methods Breakdown</div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Telebirr</span>
                  <span>45%</span>
                </div>
                <div style={styles.progressBar}><div style={{ ...styles.progressFill, width: '45%' }} /></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', marginTop: '12px' }}>
                  <span>Bank Transfer</span>
                  <span>35%</span>
                </div>
                <div style={styles.progressBar}><div style={{ ...styles.progressFill, width: '35%' }} /></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', marginTop: '12px' }}>
                  <span>Cash</span>
                  <span>20%</span>
                </div>
                <div style={styles.progressBar}><div style={{ ...styles.progressFill, width: '20%' }} /></div>
              </div>
            </div>

            <div style={styles.chartContainer}>
              <div style={{ fontWeight: 'bold', marginBottom: '16px' }}>Top Performing Drivers</div>
              {DRIVERS.slice(0, 3).map((driver, idx) => (
                <div key={driver.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '18px' }}>{idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}</span>
                    <span style={{ fontWeight: 'bold' }}>{driver.name}</span>
                  </div>
                  <div>
                    <span>⭐ {driver.rating}</span>
                    <span style={{ marginLeft: '16px', color: '#f57d14' }}>ETB {driver.earnings}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Alerts Tab */}
        {activeTab === 'alerts' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {ALERTS.map(alert => (
              <div
                key={alert.id}
                style={{
                  ...styles.alertCard,
                  borderLeftColor: alert.type === 'critical' ? '#ef4444' : alert.type === 'warning' ? '#f59e0b' : '#3b82f6'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '14px' }}>{alert.message}</span>
                  <span style={{ fontSize: '10px', color: '#9ca3af' }}>{alert.time}</span>
                </div>
                <div style={{ fontSize: '11px', color: alert.type === 'critical' ? '#ef4444' : alert.type === 'warning' ? '#f59e0b' : '#3b82f6' }}>
                  {alert.type === 'critical' ? '🔴 Critical' : alert.type === 'warning' ? '🟡 Warning' : '🔵 Info'}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Driver Detail Modal */}
      <AnimatePresence>
        {selectedDriver && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={styles.modal} onClick={() => setSelectedDriver(null)}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginBottom: '16px' }}>Driver Details</h3>
              <div><strong>Name:</strong> {selectedDriver.name}</div>
              <div><strong>Phone:</strong> {selectedDriver.phone}</div>
              <div><strong>Vehicle:</strong> {selectedDriver.car}</div>
              <div><strong>Rating:</strong> ⭐ {selectedDriver.rating}</div>
              <div><strong>Total Rides:</strong> {selectedDriver.rides}</div>
              <div><strong>Total Earnings:</strong> ETB {selectedDriver.earnings}</div>
              <button onClick={() => setSelectedDriver(null)} style={{ marginTop: '16px', ...styles.kpiCard, cursor: 'pointer', width: '100%' }}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* User Detail Modal */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={styles.modal} onClick={() => setSelectedUser(null)}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginBottom: '16px' }}>User Details</h3>
              <div><strong>Name:</strong> {selectedUser.name}</div>
              <div><strong>Email:</strong> {selectedUser.email}</div>
              <div><strong>Total Rides:</strong> {selectedUser.rides}</div>
              <div><strong>Total Spent:</strong> ETB {selectedUser.totalSpent}</div>
              <div><strong>Joined:</strong> {selectedUser.joined}</div>
              <div><strong>Status:</strong> {selectedUser.status}</div>
              <button onClick={() => setSelectedUser(null)} style={{ marginTop: '16px', ...styles.kpiCard, cursor: 'pointer', width: '100%' }}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}