import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  TrendingUp, TrendingDown, DollarSign, Car, Star, Clock, 
  MapPin, Phone, MessageCircle, Navigation, Award, Target,
  Calendar, BarChart3, Users, CheckCircle, XCircle, AlertCircle
} from 'lucide-react'

// ============================================
// DRIVER DASHBOARD COMPONENT
// ============================================

export function DriverDashboard({ driverData, onStatusChange, onAcceptRide, onRejectRide }) {
  const [isOnline, setIsOnline] = useState(true)
  const [currentEarnings, setCurrentEarnings] = useState(0)
  const [weeklyEarnings, setWeeklyEarnings] = useState([])
  const [activeRide, setActiveRide] = useState(null)
  const [incomingRequest, setIncomingRequest] = useState(null)
  const [showStats, setShowStats] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState('week')
  const [notifications, setNotifications] = useState([])
  const [currentLocation, setCurrentLocation] = useState({ zone: 'Bole', landmark: 'Bole Medhanealem' })
  
  // Driver data (mock)
  const driver = driverData || {
    id: 1,
    name: "Abebe Tilahun",
    photo: "https://randomuser.me/api/portraits/men/1.jpg",
    rating: 4.8,
    totalRides: 1240,
    acceptanceRate: 92,
    completionRate: 98,
    responseTime: 4.2,
    earnings: {
      today: 850,
      week: 4850,
      month: 18500,
      lifetime: 125000
    },
    vehicle: {
      model: "Toyota Corolla",
      color: "Silver",
      plateNumber: "AA-1234",
      year: 2020
    },
    stats: {
      avgDistance: 4.2,
      avgDuration: 12,
      favoriteZone: "Bole",
      peakHours: "7-9 AM, 5-7 PM"
    }
  }
  
  // Weekly earnings data
  useEffect(() => {
    const weekData = [
      { day: 'Mon', earnings: 650, rides: 8 },
      { day: 'Tue', earnings: 720, rides: 9 },
      { day: 'Wed', earnings: 580, rides: 7 },
      { day: 'Thu', earnings: 890, rides: 11 },
      { day: 'Fri', earnings: 950, rides: 12 },
      { day: 'Sat', earnings: 720, rides: 9 },
      { day: 'Sun', earnings: 340, rides: 4 }
    ]
    setWeeklyEarnings(weekData)
    setCurrentEarnings(driver.earnings.today)
  }, [])
  
  // Simulate incoming ride requests when online
  useEffect(() => {
    if (!isOnline) return
    
    const interval = setInterval(() => {
      if (!incomingRequest && !activeRide && Math.random() > 0.7) {
        const request = {
          id: Date.now(),
          rider: {
            name: ['Biruk', 'Meron', 'Samuel', 'Hanna', 'Yonas'][Math.floor(Math.random() * 5)],
            rating: 4.5 + Math.random() * 0.5,
            pickup: ['Bole Medhanealem', 'Piassa', 'Mexico Square', 'CMC', 'Saris'][Math.floor(Math.random() * 5)],
            destination: ['Airport', 'Merkato', 'Megenagna', 'Kazanchis', 'Ayat'][Math.floor(Math.random() * 5)],
            distance: (1 + Math.random() * 8).toFixed(1)
          },
          offeredPrice: Math.floor(40 + Math.random() * 100),
          expiresIn: 15
        }
        setIncomingRequest(request)
        
        // Add notification
        addNotification('New ride request received!', 'info')
        
        // Auto-expire after 15 seconds
        setTimeout(() => {
          setIncomingRequest(prev => prev?.id === request.id ? null : prev)
        }, 15000)
      }
    }, 20000)
    
    return () => clearInterval(interval)
  }, [isOnline, incomingRequest, activeRide])
  
  const addNotification = (message, type = 'info') => {
    const newNotification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date().toLocaleTimeString()
    }
    setNotifications(prev => [newNotification, ...prev].slice(0, 10))
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== newNotification.id))
    }, 5000)
  }
  
  const handleAcceptRide = () => {
    if (incomingRequest) {
      setActiveRide(incomingRequest)
      setIncomingRequest(null)
      addNotification(`Ride accepted! Pick up ${incomingRequest.rider.name} at ${incomingRequest.rider.pickup}`, 'success')
      if (onAcceptRide) onAcceptRide(incomingRequest)
    }
  }
  
  const handleRejectRide = () => {
    if (incomingRequest) {
      setIncomingRequest(null)
      addNotification('Ride request declined', 'warning')
      if (onRejectRide) onRejectRide()
    }
  }
  
  const handleCounterOffer = () => {
    if (incomingRequest) {
      const newOffer = incomingRequest.offeredPrice + 20
      addNotification(`Counter-offer sent: ETB ${newOffer}`, 'info')
      setIncomingRequest(null)
    }
  }
  
  const handleCompleteRide = () => {
    if (activeRide) {
      const earnings = activeRide.offeredPrice
      setCurrentEarnings(prev => prev + earnings)
      addNotification(`Ride completed! +ETB ${earnings} earned`, 'success')
      setActiveRide(null)
    }
  }
  
  const toggleOnlineStatus = () => {
    setIsOnline(!isOnline)
    addNotification(isOnline ? 'Going offline' : 'Going online', 'info')
    if (onStatusChange) onStatusChange(!isOnline)
  }
  
  const maxEarnings = Math.max(...weeklyEarnings.map(d => d.earnings))
  
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0a0a0f',
      color: 'white',
      padding: '16px',
      maxWidth: '500px',
      margin: '0 auto'
    }}>
      
      {/* Notifications */}
      <AnimatePresence>
        {notifications.map(notification => (
          <motion.div
            key={notification.id}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            style={{
              position: 'fixed',
              top: '70px',
              right: '16px',
              left: 'auto',
              backgroundColor: '#1a1a23',
              borderRadius: '12px',
              padding: '12px 16px',
              zIndex: 1000,
              borderLeft: `4px solid ${notification.type === 'success' ? '#10b981' : notification.type === 'warning' ? '#f59e0b' : '#3b82f6'}`
            }}
          >
            <div style={{ fontSize: '13px' }}>{notification.message}</div>
            <div style={{ fontSize: '10px', color: '#9ca3af' }}>{notification.timestamp}</div>
          </motion.div>
        ))}
      </AnimatePresence>
      
      {/* Incoming Ride Request Modal */}
      <AnimatePresence>
        {incomingRequest && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            style={{
              position: 'fixed',
              top: '16px',
              left: '16px',
              right: '16px',
              backgroundColor: '#1a1a23',
              borderRadius: '20px',
              padding: '20px',
              zIndex: 1000,
              border: '2px solid #f57d14',
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '18px' }}>🚖 New Ride Request!</div>
                <div style={{ fontSize: '12px', color: '#f57d14' }}>Expires in {incomingRequest.expiresIn}s</div>
              </div>
              <button onClick={() => setIncomingRequest(null)} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}>✕</button>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#9ca3af' }}>Rider:</span>
                <span style={{ fontWeight: 'bold' }}>{incomingRequest.rider.name} ⭐ {incomingRequest.rider.rating}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#9ca3af' }}>Pickup:</span>
                <span>{incomingRequest.rider.pickup}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#9ca3af' }}>Destination:</span>
                <span>{incomingRequest.rider.destination}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#9ca3af' }}>Distance:</span>
                <span>{incomingRequest.rider.distance} km</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px', borderTop: '1px solid #2a2a35' }}>
                <span style={{ color: '#9ca3af' }}>Offer:</span>
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#f57d14' }}>ETB {incomingRequest.offeredPrice}</span>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleAcceptRide} style={{ flex: 1, backgroundColor: '#10b981', color: 'white', fontWeight: 'bold', padding: '12px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>
                ✅ Accept
              </button>
              <button onClick={handleCounterOffer} style={{ flex: 1, backgroundColor: '#f57d14', color: 'black', fontWeight: 'bold', padding: '12px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>
                💰 +20
              </button>
              <button onClick={handleRejectRide} style={{ flex: 1, backgroundColor: '#ef4444', color: 'white', fontWeight: 'bold', padding: '12px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>
                ❌ Decline
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Driver Dashboard</div>
          <div style={{ fontSize: '12px', color: '#9ca3af' }}>Welcome back, {driver.name.split(' ')[0]}</div>
        </div>
        <button
          onClick={toggleOnlineStatus}
          style={{
            backgroundColor: isOnline ? '#10b981' : '#ef4444',
            color: 'white',
            fontWeight: 'bold',
            padding: '8px 20px',
            borderRadius: '40px',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          {isOnline ? '🟢 Online' : '⚫ Offline'}
        </button>
      </div>
      
      {/* Status Bar */}
      <div style={{
        backgroundColor: '#1a1a23',
        borderRadius: '16px',
        padding: '16px',
        marginBottom: '16px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div>
            <div style={{ fontSize: '12px', color: '#9ca3af' }}>Current Location</div>
            <div style={{ fontWeight: 'bold' }}>{currentLocation.landmark}, {currentLocation.zone}</div>
          </div>
          <div>
            <div style={{ fontSize: '12px', color: '#9ca3af' }}>Today's Earnings</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f57d14' }}>ETB {currentEarnings}</div>
          </div>
        </div>
        
        {activeRide && (
          <div style={{
            backgroundColor: '#0a0a0f',
            borderRadius: '12px',
            padding: '12px',
            marginTop: '8px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: '#9ca3af' }}>Active Ride</span>
              <span style={{ fontSize: '12px', color: '#10b981' }}>In Progress</span>
            </div>
            <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{activeRide.rider.pickup} → {activeRide.rider.destination}</div>
            <div style={{ fontSize: '12px', color: '#9ca3af' }}>Rider: {activeRide.rider.name}</div>
            <button onClick={handleCompleteRide} style={{
              width: '100%',
              backgroundColor: '#10b981',
              color: 'white',
              padding: '10px',
              borderRadius: '10px',
              border: 'none',
              marginTop: '12px',
              cursor: 'pointer'
            }}>
              Complete Ride
            </button>
          </div>
        )}
      </div>
      
      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '12px',
        marginBottom: '16px'
      }}>
        <div style={{ backgroundColor: '#1a1a23', borderRadius: '16px', padding: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#f57d14' }}>{driver.totalRides}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Total Rides</div>
        </div>
        <div style={{ backgroundColor: '#1a1a23', borderRadius: '16px', padding: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#f57d14' }}>⭐ {driver.rating}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Rating</div>
        </div>
        <div style={{ backgroundColor: '#1a1a23', borderRadius: '16px', padding: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>{driver.acceptanceRate}%</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Acceptance</div>
        </div>
        <div style={{ backgroundColor: '#1a1a23', borderRadius: '16px', padding: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>{driver.completionRate}%</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Completion</div>
        </div>
      </div>
      
      {/* Earnings Chart */}
      <div style={{
        backgroundColor: '#1a1a23',
        borderRadius: '16px',
        padding: '16px',
        marginBottom: '16px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ fontWeight: 'bold' }}>Weekly Earnings</div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['day', 'week', 'month'].map(period => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                style={{
                  padding: '4px 12px',
                  borderRadius: '20px',
                  backgroundColor: selectedPeriod === period ? '#f57d14' : '#2a2a35',
                  color: selectedPeriod === period ? 'black' : 'white',
                  border: 'none',
                  fontSize: '11px',
                  cursor: 'pointer'
                }}
              >
                {period === 'day' ? 'Day' : period === 'week' ? 'Week' : 'Month'}
              </button>
            ))}
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '150px' }}>
          {weeklyEarnings.map((day, index) => (
            <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: (day.earnings / maxEarnings) * 120 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                style={{
                  width: '100%',
                  backgroundColor: '#f57d14',
                  borderRadius: '8px',
                  minHeight: '4px'
                }}
              />
              <div style={{ fontSize: '10px', marginTop: '8px', color: '#9ca3af' }}>{day.day}</div>
              <div style={{ fontSize: '10px', fontWeight: 'bold' }}>ETB {day.earnings}</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Performance Stats */}
      <div style={{
        backgroundColor: '#1a1a23',
        borderRadius: '16px',
        padding: '16px',
        marginBottom: '16px'
      }}>
        <div style={{ fontWeight: 'bold', marginBottom: '12px' }}>Performance Stats</div>
        
        <div style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12px' }}>
            <span style={{ color: '#9ca3af' }}>Acceptance Rate</span>
            <span>{driver.acceptanceRate}%</span>
          </div>
          <div style={{ height: '6px', backgroundColor: '#2a2a35', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${driver.acceptanceRate}%`, height: '100%', backgroundColor: '#f57d14' }} />
          </div>
        </div>
        
        <div style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12px' }}>
            <span style={{ color: '#9ca3af' }}>Completion Rate</span>
            <span>{driver.completionRate}%</span>
          </div>
          <div style={{ height: '6px', backgroundColor: '#2a2a35', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${driver.completionRate}%`, height: '100%', backgroundColor: '#10b981' }} />
          </div>
        </div>
        
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12px' }}>
            <span style={{ color: '#9ca3af' }}>Response Time</span>
            <span>{driver.responseTime} seconds</span>
          </div>
          <div style={{ height: '6px', backgroundColor: '#2a2a35', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${(20 - driver.responseTime) / 20 * 100}%`, height: '100%', backgroundColor: '#3b82f6' }} />
          </div>
        </div>
      </div>
      
      {/* Vehicle Info */}
      <div style={{
        backgroundColor: '#1a1a23',
        borderRadius: '16px',
        padding: '16px',
        marginBottom: '16px'
      }}>
        <div style={{ fontWeight: 'bold', marginBottom: '12px' }}>Vehicle Information</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '13px' }}>
          <div>
            <div style={{ color: '#9ca3af' }}>Model</div>
            <div style={{ fontWeight: 'bold' }}>{driver.vehicle.model}</div>
          </div>
          <div>
            <div style={{ color: '#9ca3af' }}>Color</div>
            <div style={{ fontWeight: 'bold' }}>{driver.vehicle.color}</div>
          </div>
          <div>
            <div style={{ color: '#9ca3af' }}>Plate Number</div>
            <div style={{ fontWeight: 'bold' }}>{driver.vehicle.plateNumber}</div>
          </div>
          <div>
            <div style={{ color: '#9ca3af' }}>Year</div>
            <div style={{ fontWeight: 'bold' }}>{driver.vehicle.year}</div>
          </div>
        </div>
      </div>
      
      {/* Achievement Badges */}
      <div style={{
        backgroundColor: '#1a1a23',
        borderRadius: '16px',
        padding: '16px',
        marginBottom: '16px'
      }}>
        <div style={{ fontWeight: 'bold', marginBottom: '12px' }}>Achievements</div>
        <div style={{ display: 'flex', gap: '12px', overflowX: 'auto' }}>
          {driver.totalRides > 1000 && (
            <div style={{ textAlign: 'center', minWidth: '70px' }}>
              <div style={{ fontSize: '32px' }}>🏆</div>
              <div style={{ fontSize: '10px', fontWeight: 'bold' }}>Veteran</div>
              <div style={{ fontSize: '9px', color: '#9ca3af' }}>1000+ rides</div>
            </div>
          )}
          {driver.rating >= 4.8 && (
            <div style={{ textAlign: 'center', minWidth: '70px' }}>
              <div style={{ fontSize: '32px' }}>⭐</div>
              <div style={{ fontSize: '10px', fontWeight: 'bold' }}>Top Rated</div>
              <div style={{ fontSize: '9px', color: '#9ca3af' }}>4.8+ stars</div>
            </div>
          )}
          {driver.acceptanceRate >= 90 && (
            <div style={{ textAlign: 'center', minWidth: '70px' }}>
              <div style={{ fontSize: '32px' }}>⚡</div>
              <div style={{ fontSize: '10px', fontWeight: 'bold' }}>Fast Responder</div>
              <div style={{ fontSize: '9px', color: '#9ca3af' }}>90% accept rate</div>
            </div>
          )}
          <div style={{ textAlign: 'center', minWidth: '70px' }}>
            <div style={{ fontSize: '32px' }}>🎯</div>
            <div style={{ fontSize: '10px', fontWeight: 'bold' }}>Punctual</div>
            <div style={{ fontSize: '9px', color: '#9ca3af' }}>98% on time</div>
          </div>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div style={{ display: 'flex', gap: '12px' }}>
        <button style={{ flex: 1, backgroundColor: '#1a1a23', border: '1px solid #2a2a35', borderRadius: '12px', padding: '12px', cursor: 'pointer' }}>
          📞 Contact Support
        </button>
        <button style={{ flex: 1, backgroundColor: '#1a1a23', border: '1px solid #2a2a35', borderRadius: '12px', padding: '12px', cursor: 'pointer' }}>
          📊 View Reports
        </button>
      </div>
    </div>
  )
}

// ============================================
// EARNINGS CHART COMPONENT
// ============================================

export function EarningsChart({ data, period = 'weekly', height = 200 }) {
  const maxValue = Math.max(...data.map(d => d.amount))
  
  return (
    <div style={{ width: '100%', height: height }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '100%' }}>
        {data.map((item, index) => (
          <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: (item.amount / maxValue) * (height - 30) }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              style={{
                width: '100%',
                backgroundColor: '#f57d14',
                borderRadius: '6px',
                minHeight: '4px'
              }}
            />
            <div style={{ fontSize: '10px', marginTop: '8px', color: '#9ca3af' }}>{item.label}</div>
            <div style={{ fontSize: '10px', fontWeight: 'bold' }}>ETB {item.amount}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================
// RIDE REQUEST CARD COMPONENT
// ============================================

export function RideRequestCard({ request, onAccept, onDecline, onCounter, timer = 15 }) {
  const [timeLeft, setTimeLeft] = useState(timer)
  
  useEffect(() => {
    if (timeLeft <= 0) {
      onDecline?.()
      return
    }
    const interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000)
    return () => clearInterval(interval)
  }, [timeLeft])
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      style={{
        backgroundColor: '#1a1a23',
        borderRadius: '20px',
        padding: '20px',
        border: '2px solid #f57d14'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div>
          <div style={{ fontWeight: 'bold', fontSize: '18px' }}>New Ride Request</div>
          <div style={{ fontSize: '12px', color: '#ef4444' }}>Expires in {timeLeft}s</div>
        </div>
        <span style={{ fontSize: '32px' }}>🚖</span>
      </div>
      
      <div style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ color: '#9ca3af' }}>Rider:</span>
          <span style={{ fontWeight: 'bold' }}>{request.riderName} ⭐ {request.riderRating}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ color: '#9ca3af' }}>Pickup:</span>
          <span>{request.pickup}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ color: '#9ca3af' }}>Destination:</span>
          <span>{request.destination}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ color: '#9ca3af' }}>Distance:</span>
          <span>{request.distance} km</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px', borderTop: '1px solid #2a2a35' }}>
          <span style={{ color: '#9ca3af' }}>Offer:</span>
          <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#f57d14' }}>ETB {request.offer}</span>
        </div>
      </div>
      
      <div style={{ display: 'flex', gap: '12px' }}>
        <button onClick={onAccept} style={{ flex: 1, backgroundColor: '#10b981', color: 'white', fontWeight: 'bold', padding: '12px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>
          Accept
        </button>
        <button onClick={onCounter} style={{ flex: 1, backgroundColor: '#f57d14', color: 'black', fontWeight: 'bold', padding: '12px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>
          Counter
        </button>
        <button onClick={onDecline} style={{ flex: 1, backgroundColor: '#ef4444', color: 'white', fontWeight: 'bold', padding: '12px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>
          Decline
        </button>
      </div>
    </motion.div>
  )
}

// ============================================
// DRIVER STATS COMPONENT
// ============================================

export function DriverStats({ driver }) {
  const stats = [
    { label: 'Total Earnings', value: `ETB ${driver.earnings?.lifetime?.toLocaleString() || '0'}`, icon: '💰', color: '#f57d14' },
    { label: 'Total Rides', value: driver.totalRides?.toLocaleString() || '0', icon: '🚖', color: '#3b82f6' },
    { label: 'Avg Rating', value: `⭐ ${driver.rating || '0'}`, icon: '⭐', color: '#f59e0b' },
    { label: 'Acceptance Rate', value: `${driver.acceptanceRate || '0'}%`, icon: '✓', color: '#10b981' },
    { label: 'Completion Rate', value: `${driver.completionRate || '0'}%`, icon: '✅', color: '#10b981' },
    { label: 'Response Time', value: `${driver.responseTime || '0'}s`, icon: '⚡', color: '#8b5cf6' }
  ]
  
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '12px'
    }}>
      {stats.map((stat, index) => (
        <div key={index} style={{
          backgroundColor: '#1a1a23',
          borderRadius: '16px',
          padding: '16px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>{stat.icon}</div>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: stat.color }}>{stat.value}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>{stat.label}</div>
        </div>
      ))}
    </div>
  )
}

// ============================================
// DRIVER PROFILE COMPONENT
// ============================================

export function DriverProfile({ driver, onEdit }) {
  return (
    <div style={{
      backgroundColor: '#1a1a23',
      borderRadius: '20px',
      padding: '20px'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <img
          src={driver.photo}
          alt={driver.name}
          style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            border: '3px solid #f57d14',
            marginBottom: '12px'
          }}
        />
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{driver.name}</div>
        <div style={{ fontSize: '13px', color: '#9ca3af' }}>Driver since 2022</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '8px' }}>
          <span style={{ backgroundColor: '#f57d14', color: 'black', padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' }}>
            ⭐ {driver.rating}
          </span>
          <span style={{ backgroundColor: '#10b981', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' }}>
            {driver.totalRides}+ rides
          </span>
        </div>
      </div>
      
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px' }}>Contact Information</div>
        <div style={{ marginBottom: '8px', fontSize: '13px' }}>
          <span style={{ color: '#9ca3af' }}>📞 Phone:</span> {driver.phone || '+251-911-123456'}
        </div>
        <div style={{ fontSize: '13px' }}>
          <span style={{ color: '#9ca3af' }}>✉️ Email:</span> {driver.email || 'abebe@addisride.com'}
        </div>
      </div>
      
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>Vehicle Details</div>
        <div style={{ fontSize: '13px' }}>
          <div><span style={{ color: '#9ca3af' }}>🚗 Model:</span> {driver.vehicle?.model}</div>
          <div><span style={{ color: '#9ca3af' }}>🎨 Color:</span> {driver.vehicle?.color}</div>
          <div><span style={{ color: '#9ca3af' }}>🔢 Plate:</span> {driver.vehicle?.plateNumber}</div>
        </div>
      </div>
      
      <button
        onClick={onEdit}
        style={{
          width: '100%',
          backgroundColor: '#f57d14',
          color: 'black',
          fontWeight: 'bold',
          padding: '12px',
          borderRadius: '12px',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        Edit Profile
      </button>
    </div>
  )
}

export default DriverDashboard