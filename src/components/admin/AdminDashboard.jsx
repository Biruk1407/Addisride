import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Users, Car, DollarSign, TrendingUp, TrendingDown, Calendar,
  BarChart3, PieChart, Activity, AlertCircle, CheckCircle,
  Clock, MapPin, Phone, Mail, Star, Award, Target,
  Download, Filter, Search, ChevronDown, MoreVertical
} from 'lucide-react'

// ============================================
// ADMIN DASHBOARD COMPONENT
// ============================================

export function AdminDashboard({ 
  data, 
  onRefresh, 
  onExport,
  className = "" 
}) {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedPeriod, setSelectedPeriod] = useState('today')
  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDriver, setSelectedDriver] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)
  const [selectedRide, setSelectedRide] = useState(null)
  
  // Mock data
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalUsers: 12500,
      activeUsers: 3420,
      totalDrivers: 342,
      activeDrivers: 158,
      totalRides: 4320,
      activeRides: 124,
      totalRevenue: 185000,
      todayRevenue: 12500,
      avgRating: 4.7,
      cancellationRate: 3.2
    },
    recentRides: [
      { id: 1, rider: "Biruk T.", driver: "Abebe T.", pickup: "Bole", destination: "Piassa", status: "active", price: 120, time: "2 min ago", rating: null },
      { id: 2, rider: "Meron D.", driver: "Dawit K.", pickup: "Mexico", destination: "Saris", status: "active", price: 85, time: "5 min ago", rating: null },
      { id: 3, rider: "Samuel G.", driver: "Henok M.", pickup: "CMC", destination: "Airport", status: "completed", price: 150, time: "12 min ago", rating: 5 },
      { id: 4, rider: "Hanna W.", driver: "Meron D.", pickup: "Piassa", destination: "Merkato", status: "pending", price: 55, time: "1 min ago", rating: null },
      { id: 5, rider: "Yonas K.", driver: "Abebe T.", pickup: "Kazanchis", destination: "Megenagna", status: "active", price: 70, time: "8 min ago", rating: null }
    ],
    drivers: [
      { id: 1, name: "Abebe Tilahun", status: "online", rating: 4.9, rides: 1240, earnings: 12450, phone: "+251-911-123456", car: "Toyota Corolla", joinDate: "2022-01-15" },
      { id: 2, name: "Meron Desta", status: "online", rating: 4.8, rides: 890, earnings: 8900, phone: "+251-922-234567", car: "Hyundai Accent", joinDate: "2022-03-20" },
      { id: 3, name: "Dawit Kebede", status: "offline", rating: 4.7, rides: 2100, earnings: 21000, phone: "+251-933-345678", car: "Kia Rio", joinDate: "2021-06-10" },
      { id: 4, name: "Sosina Alemu", status: "online", rating: 4.9, rides: 560, earnings: 5600, phone: "+251-944-456789", car: "Toyota Yaris", joinDate: "2023-01-05" },
      { id: 5, name: "Henok Mulugeta", status: "busy", rating: 4.8, rides: 1560, earnings: 15600, phone: "+251-955-567890", car: "Toyota Camry", joinDate: "2022-08-12" }
    ],
    users: [
      { id: 1, name: "Biruk Tesfaye", email: "biruk@email.com", rides: 45, totalSpent: 5400, status: "active", joined: "2024-01-15" },
      { id: 2, name: "Meron Desta", email: "meron@email.com", rides: 32, totalSpent: 3840, status: "active", joined: "2024-02-20" },
      { id: 3, name: "Samuel Girma", email: "samuel@email.com", rides: 18, totalSpent: 2160, status: "inactive", joined: "2024-03-10" },
      { id: 4, name: "Hanna Wondimu", email: "hanna@email.com", rides: 67, totalSpent: 8040, status: "active", joined: "2023-12-05" },
      { id: 5, name: "Yonas Kebede", email: "yonas@email.com", rides: 23, totalSpent: 2760, status: "active", joined: "2024-01-25" }
    ],
    revenueData: {
      daily: [12500, 14800, 13200, 15600, 18900, 14200, 10800],
      weekly: [85000, 92000, 88000, 95000, 102000],
      monthly: [320000, 345000, 380000, 410000, 435000]
    },
    alerts: [
      { id: 1, type: "warning", message: "Driver rating dropped below 4.0 for Dawit K.", time: "5 min ago" },
      { id: 2, type: "critical", message: "High cancellation rate in Bole area (15%)", time: "12 min ago" },
      { id: 3, type: "info", message: "Payment failure detected: Telebirr transaction #TX12345", time: "25 min ago" },
      { id: 4, type: "warning", message: "Driver Henok M. has been offline for 2 hours", time: "45 min ago" }
    ]
  })
  
  const [chartData, setChartData] = useState([])
  
  useEffect(() => {
    // Load chart data based on period
    if (selectedPeriod === 'today') {
      setChartData(dashboardData.revenueData.daily)
    } else if (selectedPeriod === 'week') {
      setChartData(dashboardData.revenueData.weekly)
    } else {
      setChartData(dashboardData.revenueData.monthly)
    }
  }, [selectedPeriod])
  
  const maxRevenue = Math.max(...chartData)
  
  const getStatusColor = (status) => {
    switch(status) {
      case 'online': return '#10b981'
      case 'offline': return '#6b7280'
      case 'busy': return '#f59e0b'
      case 'active': return '#10b981'
      case 'inactive': return '#6b7280'
      case 'pending': return '#f59e0b'
      case 'completed': return '#10b981'
      default: return '#6b7280'
    }
  }
  
  const getAlertIcon = (type) => {
    switch(type) {
      case 'critical': return <AlertCircle size={16} color="#ef4444" />
      case 'warning': return <AlertCircle size={16} color="#f59e0b" />
      default: return <CheckCircle size={16} color="#3b82f6" />
    }
  }
  
  const StatCard = ({ title, value, icon, trend, color }) => (
    <div style={{
      backgroundColor: '#1a1a23',
      borderRadius: '16px',
      padding: '16px',
      border: '1px solid #2a2a35'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <span style={{ fontSize: '13px', color: '#9ca3af' }}>{title}</span>
        <span style={{ fontSize: '24px', color: color || '#f57d14' }}>{icon}</span>
      </div>
      <div style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '4px' }}>
        {typeof value === 'number' ? value.toLocaleString() : value}
      </div>
      {trend && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {trend > 0 ? <TrendingUp size={14} color="#10b981" /> : <TrendingDown size={14} color="#ef4444" />}
          <span style={{ fontSize: '11px', color: trend > 0 ? '#10b981' : '#ef4444' }}>
            {Math.abs(trend)}% vs last period
          </span>
        </div>
      )}
    </div>
  )
  
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0a0a0f', 
      color: 'white',
      padding: '20px'
    }} className={className}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>Admin Dashboard</h1>
          <p style={{ fontSize: '13px', color: '#9ca3af' }}>Manage your entire AddisRide platform</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={onRefresh}
            style={{
              backgroundColor: '#1a1a23',
              border: '1px solid #2a2a35',
              borderRadius: '12px',
              padding: '10px 16px',
              color: 'white',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            🔄 Refresh
          </button>
          <button
            onClick={onExport}
            style={{
              backgroundColor: '#f57d14',
              border: 'none',
              borderRadius: '12px',
              padding: '10px 16px',
              color: 'black',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: 'bold'
            }}
          >
            📥 Export Report
          </button>
        </div>
      </div>
      
      {/* Tabs */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '24px',
        borderBottom: '1px solid #2a2a35',
        paddingBottom: '12px'
      }}>
        {['overview', 'drivers', 'users', 'rides', 'analytics', 'alerts'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '8px 20px',
              borderRadius: '40px',
              backgroundColor: activeTab === tab ? '#f57d14' : 'transparent',
              color: activeTab === tab ? 'black' : '#9ca3af',
              border: 'none',
              cursor: 'pointer',
              fontWeight: activeTab === tab ? 'bold' : 'normal',
              fontSize: '13px'
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>
      
      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Stats Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '24px'
          }}>
            <StatCard title="Total Users" value={dashboardData.stats.totalUsers} icon="👥" trend={8} />
            <StatCard title="Active Drivers" value={dashboardData.stats.activeDrivers} icon="🚖" trend={5} />
            <StatCard title="Active Rides" value={dashboardData.stats.activeRides} icon="🚗" trend={-2} />
            <StatCard title="Today's Revenue" value={`ETB ${dashboardData.stats.todayRevenue.toLocaleString()}`} icon="💰" trend={12} color="#10b981" />
            <StatCard title="Avg Rating" value={`${dashboardData.stats.avgRating}★`} icon="⭐" trend={3} />
            <StatCard title="Cancellation Rate" value={`${dashboardData.stats.cancellationRate}%`} icon="📉" trend={-1} color="#ef4444" />
          </div>
          
          {/* Revenue Chart */}
          <div style={{
            backgroundColor: '#1a1a23',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <div style={{ fontWeight: 'bold' }}>Revenue Overview</div>
                <div style={{ fontSize: '12px', color: '#9ca3af' }}>Daily revenue trend</div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['today', 'week', 'month'].map(period => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    style={{
                      padding: '4px 12px',
                      borderRadius: '20px',
                      backgroundColor: selectedPeriod === period ? '#f57d14' : '#2a2a35',
                      color: selectedPeriod === period ? 'black' : 'white',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '11px'
                    }}
                  >
                    {period === 'today' ? 'Daily' : period === 'week' ? 'Weekly' : 'Monthly'}
                  </button>
                ))}
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '200px' }}>
              {chartData.map((value, index) => (
                <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: (value / maxRevenue) * 160 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    style={{
                      width: '100%',
                      backgroundColor: '#f57d14',
                      borderRadius: '8px',
                      minHeight: '4px'
                    }}
                  />
                  <div style={{ fontSize: '10px', marginTop: '8px', color: '#9ca3af' }}>
                    {selectedPeriod === 'today' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index] : 
                     selectedPeriod === 'week' ? `Week ${index + 1}` : `Month ${index + 1}`}
                  </div>
                  <div style={{ fontSize: '10px', fontWeight: 'bold' }}>ETB {value}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Recent Rides */}
          <div style={{
            backgroundColor: '#1a1a23',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <div style={{ fontWeight: 'bold' }}>Recent Rides</div>
                <div style={{ fontSize: '12px', color: '#9ca3af' }}>Latest activity on the platform</div>
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#9ca3af',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Filter size={16} /> Filter
              </button>
            </div>
            
            {showFilters && (
              <div style={{
                display: 'flex',
                gap: '12px',
                marginBottom: '16px',
                padding: '12px',
                backgroundColor: '#0a0a0f',
                borderRadius: '12px'
              }}>
                <input
                  type="text"
                  placeholder="Search by rider or driver..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    flex: 1,
                    backgroundColor: '#1a1a23',
                    border: '1px solid #2a2a35',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    color: 'white',
                    fontSize: '12px'
                  }}
                />
                <select style={{
                  backgroundColor: '#1a1a23',
                  border: '1px solid #2a2a35',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  color: 'white',
                  fontSize: '12px'
                }}>
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Completed</option>
                  <option>Pending</option>
                </select>
              </div>
            )}
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #2a2a35', color: '#9ca3af', fontSize: '12px' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Rider</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Driver</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Route</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Price</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData.recentRides.map(ride => (
                    <tr key={ride.id} style={{ borderBottom: '1px solid #2a2a35', fontSize: '13px' }}>
                      <td style={{ padding: '12px' }}>#{ride.id}</td>
                      <td style={{ padding: '12px' }}>{ride.rider}</td>
                      <td style={{ padding: '12px' }}>{ride.driver}</td>
                      <td style={{ padding: '12px' }}>{ride.pickup} → {ride.destination}</td>
                      <td style={{ padding: '12px', color: '#f57d14', fontWeight: 'bold' }}>ETB {ride.price}</td>
                      <td style={{ padding: '12px' }}>
                        <span style={{
                          display: 'inline-block',
                          padding: '4px 8px',
                          borderRadius: '20px',
                          fontSize: '11px',
                          backgroundColor: `${getStatusColor(ride.status)}20`,
                          color: getStatusColor(ride.status)
                        }}>
                          {ride.status}
                        </span>
                      </td>
                      <td style={{ padding: '12px' }}>
                        <button
                          onClick={() => setSelectedRide(ride)}
                          style={{
                            backgroundColor: 'transparent',
                            border: 'none',
                            color: '#f57d14',
                            cursor: 'pointer'
                          }}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Alerts */}
          <div style={{
            backgroundColor: '#1a1a23',
            borderRadius: '16px',
            padding: '20px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <AlertCircle size={20} color="#f59e0b" />
              <div style={{ fontWeight: 'bold' }}>System Alerts</div>
            </div>
            
            {dashboardData.alerts.map(alert => (
              <div
                key={alert.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  backgroundColor: '#0a0a0f',
                  borderRadius: '12px',
                  marginBottom: '8px',
                  borderLeft: `3px solid ${alert.type === 'critical' ? '#ef4444' : alert.type === 'warning' ? '#f59e0b' : '#3b82f6'}`
                }}
              >
                {getAlertIcon(alert.type)}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px' }}>{alert.message}</div>
                  <div style={{ fontSize: '10px', color: '#9ca3af' }}>{alert.time}</div>
                </div>
                <button style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}>✓</button>
              </div>
            ))}
          </div>
        </motion.div>
      )}
      
      {/* Drivers Tab */}
      {activeTab === 'drivers' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div style={{
            backgroundColor: '#1a1a23',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <div style={{ fontWeight: 'bold' }}>Driver Management</div>
                <div style={{ fontSize: '12px', color: '#9ca3af' }}>Manage all registered drivers</div>
              </div>
              <button
                style={{
                  backgroundColor: '#f57d14',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '8px 16px',
                  color: 'black',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12px'
                }}
              >
                + Add Driver
              </button>
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #2a2a35', color: '#9ca3af', fontSize: '12px' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Driver</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Rating</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Rides</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Earnings</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData.drivers.map(driver => (
                    <tr key={driver.id} style={{ borderBottom: '1px solid #2a2a35', fontSize: '13px' }}>
                      <td style={{ padding: '12px' }}>#{driver.id}</td>
                      <td style={{ padding: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor: '#f57d14',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '14px',
                            fontWeight: 'bold'
                          }}>
                            {driver.name.charAt(0)}
                          </div>
                          <div>
                            <div style={{ fontWeight: 'bold' }}>{driver.name}</div>
                            <div style={{ fontSize: '10px', color: '#9ca3af' }}>{driver.car}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '12px' }}>
                        <span style={{
                          display: 'inline-block',
                          padding: '4px 8px',
                          borderRadius: '20px',
                          fontSize: '11px',
                          backgroundColor: `${getStatusColor(driver.status)}20`,
                          color: getStatusColor(driver.status)
                        }}>
                          {driver.status}
                        </span>
                      </td>
                      <td style={{ padding: '12px' }}>⭐ {driver.rating}</td>
                      <td style={{ padding: '12px' }}>{driver.rides}</td>
                      <td style={{ padding: '12px', color: '#f57d14' }}>ETB {driver.earnings}</td>
                      <td style={{ padding: '12px' }}>
                        <button
                          onClick={() => setSelectedDriver(driver)}
                          style={{
                            backgroundColor: 'transparent',
                            border: 'none',
                            color: '#f57d14',
                            cursor: 'pointer'
                          }}
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}
      
      {/* Users Tab */}
      {activeTab === 'users' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div style={{
            backgroundColor: '#1a1a23',
            borderRadius: '16px',
            padding: '20px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <div style={{ fontWeight: 'bold' }}>User Management</div>
                <div style={{ fontSize: '12px', color: '#9ca3af' }}>Manage all registered users</div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <input
                  type="text"
                  placeholder="Search users..."
                  style={{
                    backgroundColor: '#0a0a0f',
                    border: '1px solid #2a2a35',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    color: 'white',
                    fontSize: '12px',
                    width: '200px'
                  }}
                />
                <button
                  style={{
                    backgroundColor: '#f57d14',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    color: 'black',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '12px'
                  }}
                >
                  + Add User
                </button>
              </div>
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #2a2a35', color: '#9ca3af', fontSize: '12px' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>User</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Rides</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Spent</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Joined</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData.users.map(user => (
                    <tr key={user.id} style={{ borderBottom: '1px solid #2a2a35', fontSize: '13px' }}>
                      <td style={{ padding: '12px' }}>#{user.id}</td>
                      <td style={{ padding: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor: '#3b82f6',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '14px',
                            fontWeight: 'bold'
                          }}>
                            {user.name.charAt(0)}
                          </div>
                          <div style={{ fontWeight: 'bold' }}>{user.name}</div>
                        </div>
                      </td>
                      <td style={{ padding: '12px', fontSize: '12px' }}>{user.email}</td>
                      <td style={{ padding: '12px' }}>{user.rides}</td>
                      <td style={{ padding: '12px', color: '#f57d14' }}>ETB {user.totalSpent}</td>
                      <td style={{ padding: '12px' }}>
                        <span style={{
                          display: 'inline-block',
                          padding: '4px 8px',
                          borderRadius: '20px',
                          fontSize: '11px',
                          backgroundColor: user.status === 'active' ? '#10b98120' : '#6b728020',
                          color: user.status === 'active' ? '#10b981' : '#6b7280'
                        }}>
                          {user.status}
                        </span>
                      </td>
                      <td style={{ padding: '12px', fontSize: '12px' }}>{user.joined}</td>
                      <td style={{ padding: '12px' }}>
                        <button
                          onClick={() => setSelectedUser(user)}
                          style={{
                            backgroundColor: 'transparent',
                            border: 'none',
                            color: '#f57d14',
                            cursor: 'pointer'
                          }}
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}
      
      {/* Rides Tab */}
      {activeTab === 'rides' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div style={{
            backgroundColor: '#1a1a23',
            borderRadius: '16px',
            padding: '20px'
          }}>
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontWeight: 'bold' }}>Ride Monitoring</div>
              <div style={{ fontSize: '12px', color: '#9ca3af' }}>Track and manage all rides</div>
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #2a2a35', color: '#9ca3af', fontSize: '12px' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Rider</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Driver</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Route</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Price</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Time</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData.recentRides.map(ride => (
                    <tr key={ride.id} style={{ borderBottom: '1px solid #2a2a35', fontSize: '13px' }}>
                      <td style={{ padding: '12px' }}>#{ride.id}</td>
                      <td style={{ padding: '12px' }}>{ride.rider}</td>
                      <td style={{ padding: '12px' }}>{ride.driver}</td>
                      <td style={{ padding: '12px' }}>{ride.pickup} → {ride.destination}</td>
                      <td style={{ padding: '12px', color: '#f57d14', fontWeight: 'bold' }}>ETB {ride.price}</td>
                      <td style={{ padding: '12px' }}>
                        <span style={{
                          display: 'inline-block',
                          padding: '4px 8px',
                          borderRadius: '20px',
                          fontSize: '11px',
                          backgroundColor: `${getStatusColor(ride.status)}20`,
                          color: getStatusColor(ride.status)
                        }}>
                          {ride.status}
                        </span>
                      </td>
                      <td style={{ padding: '12px', fontSize: '12px' }}>{ride.time}</td>
                      <td style={{ padding: '12px' }}>
                        <button
                          onClick={() => setSelectedRide(ride)}
                          style={{
                            backgroundColor: 'transparent',
                            border: 'none',
                            color: '#f57d14',
                            cursor: 'pointer'
                          }}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}
      
      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '24px',
            marginBottom: '24px'
          }}>
            <div style={{
              backgroundColor: '#1a1a23',
              borderRadius: '16px',
              padding: '20px'
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '16px' }}>Payment Methods</div>
              <div>
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '13px' }}>
                    <span>Telebirr</span>
                    <span>45%</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: '#2a2a35', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '45%', height: '100%', backgroundColor: '#10b981' }} />
                  </div>
                </div>
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '13px' }}>
                    <span>Bank Transfer</span>
                    <span>35%</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: '#2a2a35', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '35%', height: '100%', backgroundColor: '#3b82f6' }} />
                  </div>
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '13px' }}>
                    <span>Cash</span>
                    <span>20%</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: '#2a2a35', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '20%', height: '100%', backgroundColor: '#f59e0b' }} />
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{
              backgroundColor: '#1a1a23',
              borderRadius: '16px',
              padding: '20px'
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '16px' }}>Peak Hours</div>
              <div>
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '13px' }}>
                    <span>7:00 - 9:00 AM</span>
                    <span>32%</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: '#2a2a35', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '32%', height: '100%', backgroundColor: '#f57d14' }} />
                  </div>
                </div>
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '13px' }}>
                    <span>12:00 - 2:00 PM</span>
                    <span>18%</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: '#2a2a35', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '18%', height: '100%', backgroundColor: '#f57d14' }} />
                  </div>
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '13px' }}>
                    <span>5:00 - 7:00 PM</span>
                    <span>28%</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: '#2a2a35', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '28%', height: '100%', backgroundColor: '#f57d14' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div style={{
            backgroundColor: '#1a1a23',
            borderRadius: '16px',
            padding: '20px'
          }}>
            <div style={{ fontWeight: 'bold', marginBottom: '16px' }}>Top Performing Drivers</div>
            {dashboardData.drivers.slice(0, 3).map((driver, idx) => (
              <div key={driver.id} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                backgroundColor: '#0a0a0f',
                borderRadius: '12px',
                marginBottom: '8px'
              }}>
                <span style={{ fontSize: '24px' }}>
                  {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold' }}>{driver.name}</div>
                  <div style={{ fontSize: '11px', color: '#9ca3af' }}>{driver.rides} rides • ⭐ {driver.rating}</div>
                </div>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#f57d14' }}>ETB {driver.earnings}</div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
      
      {/* Alerts Tab */}
      {activeTab === 'alerts' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div style={{
            backgroundColor: '#1a1a23',
            borderRadius: '16px',
            padding: '20px'
          }}>
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontWeight: 'bold' }}>Alert Management</div>
              <div style={{ fontSize: '12px', color: '#9ca3af' }}>Monitor system alerts and incidents</div>
            </div>
            
            {dashboardData.alerts.map(alert => (
              <div
                key={alert.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '16px',
                  backgroundColor: '#0a0a0f',
                  borderRadius: '12px',
                  marginBottom: '12px',
                  borderLeft: `4px solid ${alert.type === 'critical' ? '#ef4444' : alert.type === 'warning' ? '#f59e0b' : '#3b82f6'}`
                }}
              >
                {getAlertIcon(alert.type)}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: 'bold' }}>{alert.message}</div>
                  <div style={{ fontSize: '11px', color: '#9ca3af' }}>{alert.time}</div>
                </div>
                <button style={{
                  backgroundColor: '#1a1a23',
                  border: '1px solid #2a2a35',
                  borderRadius: '8px',
                  padding: '6px 12px',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '11px'
                }}>
                  Resolve
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      )}
      
      {/* Modals */}
      <AnimatePresence>
        {selectedDriver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000
            }}
            onClick={() => setSelectedDriver(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              style={{
                backgroundColor: '#1a1a23',
                borderRadius: '24px',
                padding: '24px',
                maxWidth: '400px',
                width: '90%'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>Driver Details</h3>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ color: '#9ca3af' }}>Name:</span> {selectedDriver.name}
              </div>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ color: '#9ca3af' }}>Phone:</span> {selectedDriver.phone}
              </div>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ color: '#9ca3af' }}>Vehicle:</span> {selectedDriver.car}
              </div>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ color: '#9ca3af' }}>Rating:</span> ⭐ {selectedDriver.rating}
              </div>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ color: '#9ca3af' }}>Total Rides:</span> {selectedDriver.rides}
              </div>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ color: '#9ca3af' }}>Total Earnings:</span> ETB {selectedDriver.earnings}
              </div>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ color: '#9ca3af' }}>Status:</span>
                <span style={{ color: getStatusColor(selectedDriver.status) }}> {selectedDriver.status}</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                <button style={{ flex: 1, backgroundColor: '#f57d14', color: 'black', padding: '10px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>Edit</button>
                <button style={{ flex: 1, backgroundColor: '#ef4444', color: 'white', padding: '10px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>Suspend</button>
                <button onClick={() => setSelectedDriver(null)} style={{ flex: 1, backgroundColor: '#2a2a35', color: 'white', padding: '10px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ============================================
// USERS TABLE COMPONENT
// ============================================

export function UsersTable({ users, onView, onBlock, onDelete }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #2a2a35', color: '#9ca3af', fontSize: '12px' }}>
            <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>User</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Rides</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Spent</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
           </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} style={{ borderBottom: '1px solid #2a2a35', fontSize: '13px' }}>
              <td style={{ padding: '12px' }}>#{user.id}</td>
              <td style={{ padding: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#3b82f6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold'
                  }}>
                    {user.name.charAt(0)}
                  </div>
                  <span style={{ fontWeight: 'bold' }}>{user.name}</span>
                </div>
              </td>
              <td style={{ padding: '12px', fontSize: '12px' }}>{user.email}</td>
              <td style={{ padding: '12px' }}>{user.rides}</td>
              <td style={{ padding: '12px', color: '#f57d14' }}>ETB {user.totalSpent}</td>
              <td style={{ padding: '12px' }}>
                <span style={{
                  display: 'inline-block',
                  padding: '4px 8px',
                  borderRadius: '20px',
                  fontSize: '11px',
                  backgroundColor: user.status === 'active' ? '#10b98120' : '#6b728020',
                  color: user.status === 'active' ? '#10b981' : '#6b7280'
                }}>
                  {user.status}
                </span>
              </td>
              <td style={{ padding: '12px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => onView?.(user)} style={{ background: 'none', border: 'none', color: '#f57d14', cursor: 'pointer' }}>
                    View
                  </button>
                  <button onClick={() => onBlock?.(user)} style={{ background: 'none', border: 'none', color: '#f59e0b', cursor: 'pointer' }}>
                    Block
                  </button>
                  <button onClick={() => onDelete?.(user)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ============================================
// DRIVERS TABLE COMPONENT
// ============================================

export function DriversTable({ drivers, onView, onApprove, onSuspend }) {
  const getStatusColor = (status) => {
    switch(status) {
      case 'online': return '#10b981'
      case 'offline': return '#6b7280'
      case 'busy': return '#f59e0b'
      default: return '#6b7280'
    }
  }
  
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #2a2a35', color: '#9ca3af', fontSize: '12px' }}>
            <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Driver</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Rating</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Rides</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Earnings</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
           </tr>
        </thead>
        <tbody>
          {drivers.map(driver => (
            <tr key={driver.id} style={{ borderBottom: '1px solid #2a2a35', fontSize: '13px' }}>
              <td style={{ padding: '12px' }}>#{driver.id}</td>
              <td style={{ padding: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#f57d14',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold'
                  }}>
                    {driver.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>{driver.name}</div>
                    <div style={{ fontSize: '10px', color: '#9ca3af' }}>{driver.car}</div>
                  </div>
                </div>
              </td>
              <td style={{ padding: '12px' }}>
                <span style={{
                  display: 'inline-block',
                  padding: '4px 8px',
                  borderRadius: '20px',
                  fontSize: '11px',
                  backgroundColor: `${getStatusColor(driver.status)}20`,
                  color: getStatusColor(driver.status)
                }}>
                  {driver.status}
                </span>
              </td>
              <td style={{ padding: '12px' }}>⭐ {driver.rating}</td>
              <td style={{ padding: '12px' }}>{driver.rides}</td>
              <td style={{ padding: '12px', color: '#f57d14' }}>ETB {driver.earnings}</td>
              <td style={{ padding: '12px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => onView?.(driver)} style={{ background: 'none', border: 'none', color: '#f57d14', cursor: 'pointer' }}>
                    View
                  </button>
                  <button onClick={() => onApprove?.(driver)} style={{ background: 'none', border: 'none', color: '#10b981', cursor: 'pointer' }}>
                    Approve
                  </button>
                  <button onClick={() => onSuspend?.(driver)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                    Suspend
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminDashboard