import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { 
  ArrowLeft, Menu, X, Bell, User, Settings, LogOut,
  Moon, Sun, Wifi, WifiOff, Battery, Signal
} from 'lucide-react'

// ============================================
// HEADER COMPONENT
// ============================================

export function Header({ 
  title, 
  showBack = false, 
  onBack,
  showMenu = true,
  showNotifications = true,
  showProfile = true,
  transparent = false,
  className = '',
  rightComponent = null
}) {
  const navigate = useNavigate()
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  // Mock notifications
  useEffect(() => {
    const mockNotifications = [
      { id: 1, title: 'Ride Completed', message: 'Your ride to Bole is complete', time: '5 min ago', read: false },
      { id: 2, title: 'Payment Received', message: 'ETB 120 received via Telebirr', time: '10 min ago', read: false },
      { id: 3, title: 'Promotion', message: '20% off your next ride!', time: '1 hour ago', read: true }
    ]
    setNotifications(mockNotifications)
    setUnreadCount(mockNotifications.filter(n => !n.read).length)
  }, [])
  
  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      navigate(-1)
    }
  }
  
  const handleNotificationClick = () => {
    setShowDropdown(!showDropdown)
  }
  
  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
    setUnreadCount(prev => Math.max(0, prev - 1))
  }
  
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    setUnreadCount(0)
  }
  
  const headerStyle = {
    position: 'sticky',
    top: 0,
    backgroundColor: transparent && !isScrolled ? 'transparent' : '#0a0a0f',
    backdropFilter: 'blur(10px)',
    borderBottom: isScrolled ? '1px solid #2a2a35' : 'none',
    padding: '12px 16px',
    zIndex: 100,
    transition: 'all 0.3s ease'
  }
  
  return (
    <div style={headerStyle} className={className}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Left Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {showBack && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleBack}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                padding: '8px'
              }}
            >
              <ArrowLeft size={24} />
            </motion.button>
          )}
          
          {title && (
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}
            >
              {title}
            </motion.h1>
          )}
        </div>
        
        {/* Right Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {showNotifications && (
            <div style={{ position: 'relative' }}>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleNotificationClick}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'white',
                  position: 'relative',
                  padding: '8px'
                }}
              >
                <Bell size={22} />
                {unreadCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '0',
                    right: '0',
                    backgroundColor: '#ef4444',
                    color: 'white',
                    borderRadius: '10px',
                    padding: '2px 6px',
                    fontSize: '10px',
                    minWidth: '18px'
                  }}>
                    {unreadCount}
                  </span>
                )}
              </motion.button>
              
              {/* Notifications Dropdown */}
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      width: '320px',
                      maxHeight: '400px',
                      backgroundColor: '#1a1a23',
                      borderRadius: '16px',
                      marginTop: '8px',
                      overflow: 'hidden',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                      border: '1px solid #2a2a35',
                      zIndex: 200
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px 16px',
                      borderBottom: '1px solid #2a2a35'
                    }}>
                      <span style={{ fontWeight: 'bold' }}>Notifications</span>
                      <button
                        onClick={markAllAsRead}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#f57d14',
                          fontSize: '12px',
                          cursor: 'pointer'
                        }}
                      >
                        Mark all read
                      </button>
                    </div>
                    
                    <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                      {notifications.length === 0 ? (
                        <div style={{ padding: '40px', textAlign: 'center', color: '#9ca3af' }}>
                          <Bell size={32} strokeWidth={1} />
                          <p style={{ marginTop: '8px', fontSize: '13px' }}>No notifications</p>
                        </div>
                      ) : (
                        notifications.map(notification => (
                          <div
                            key={notification.id}
                            onClick={() => markAsRead(notification.id)}
                            style={{
                              padding: '12px 16px',
                              borderBottom: '1px solid #2a2a35',
                              backgroundColor: notification.read ? 'transparent' : 'rgba(245,125,20,0.1)',
                              cursor: 'pointer'
                            }}
                          >
                            <div style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '4px' }}>
                              {notification.title}
                            </div>
                            <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>
                              {notification.message}
                            </div>
                            <div style={{ fontSize: '10px', color: '#6b7280' }}>{notification.time}</div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
          
          {showProfile && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/profile')}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'white',
                padding: '8px'
              }}
            >
              <User size={22} />
            </motion.button>
          )}
          
          {rightComponent && rightComponent}
        </div>
      </div>
    </div>
  )
}

// ============================================
// STATUS BAR COMPONENT
// ============================================

export function StatusBar({ transparent = false, className = '' }) {
  const [time, setTime] = useState(new Date())
  const [isOnline, setIsOnline] = useState(true)
  const [batteryLevel, setBatteryLevel] = useState(85)
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  
  const formattedTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  
  const statusStyle = {
    padding: '8px 16px',
    backgroundColor: transparent ? 'transparent' : '#0a0a0f',
    fontSize: '13px',
    color: '#9ca3af',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }
  
  return (
    <div style={statusStyle} className={className}>
      <div>{formattedTime}</div>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        {isOnline ? <Wifi size={14} /> : <WifiOff size={14} />}
        <Signal size={14} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
          <span style={{ fontSize: '11px' }}>{batteryLevel}%</span>
          <Battery size={14} />
        </div>
      </div>
    </div>
  )
}

// ============================================
// SEARCH HEADER COMPONENT
// ============================================

export function SearchHeader({ 
  placeholder = 'Search...', 
  onSearch, 
  onFilter,
  showFilters = true 
}) {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  
  const handleSubmit = (e) => {
    e.preventDefault()
    if (onSearch) onSearch(query)
  }
  
  return (
    <div style={{ padding: '16px', backgroundColor: '#0a0a0f', borderBottom: '1px solid #2a2a35' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '12px' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <span style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#9ca3af'
          }}>
            🔍
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            style={{
              width: '100%',
              padding: '12px 12px 12px 40px',
              backgroundColor: '#1a1a23',
              border: isFocused ? '1px solid #f57d14' : '1px solid #2a2a35',
              borderRadius: '12px',
              color: 'white',
              outline: 'none',
              transition: 'all 0.2s'
            }}
          />
        </div>
        
        {showFilters && (
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={onFilter}
            style={{
              padding: '0 16px',
              backgroundColor: '#1a1a23',
              border: '1px solid #2a2a35',
              borderRadius: '12px',
              color: '#9ca3af',
              cursor: 'pointer'
            }}
          >
            ⚡ Filter
          </motion.button>
        )}
      </form>
    </div>
  )
}

export default Header