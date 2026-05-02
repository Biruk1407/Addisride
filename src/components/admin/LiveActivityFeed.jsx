import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, AlertCircle, CheckCircle, Car, User, DollarSign, Clock, X } from 'lucide-react'

// ============================================
// LIVE ACTIVITY FEED COMPONENT
// ============================================

export function LiveActivityFeed({ maxItems = 20, autoScroll = true }) {
  const [activities, setActivities] = useState([])
  const [isPaused, setIsPaused] = useState(false)
  const [filter, setFilter] = useState('all')
  const [showNotifications, setShowNotifications] = useState(true)

  // Sample activity templates
  const activityTemplates = [
    { type: 'ride_request', icon: <Car size={16} />, color: '#3b82f6', bg: '#3b82f620', message: 'New ride requested from {pickup} to {destination}' },
    { type: 'ride_started', icon: <Car size={16} />, color: '#10b981', bg: '#10b98120', message: 'Ride started: {driver} is picking up {rider}' },
    { type: 'ride_completed', icon: <CheckCircle size={16} />, color: '#10b981', bg: '#10b98120', message: 'Ride completed: {rider} to {destination}' },
    { type: 'driver_online', icon: <User size={16} />, color: '#f59e0b', bg: '#f59e0b20', message: '{driver} is now online' },
    { type: 'driver_offline', icon: <User size={16} />, color: '#6b7280', bg: '#6b728020', message: '{driver} went offline' },
    { type: 'payment', icon: <DollarSign size={16} />, color: '#f57d14', bg: '#f57d1420', message: 'Payment of ETB {amount} received via {method}' },
    { type: 'alert', icon: <AlertCircle size={16} />, color: '#ef4444', bg: '#ef444420', message: '{message}' },
    { type: 'new_user', icon: <User size={16} />, color: '#8b5cf6', bg: '#8b5cf620', message: 'New user registered: {name}' },
    { type: 'cancellation', icon: <X size={16} />, color: '#ef4444', bg: '#ef444420', message: 'Ride cancelled: {reason}' }
  ]

  // Sample data generators
  const pickupLocations = ['Bole Medhanealem', 'Piassa', 'Mexico Square', 'CMC', 'Saris', 'Kazanchis', 'Megenagna', 'Ayat']
  const destinationLocations = ['Bole Airport', 'Merkato', 'Piassa', 'Mexico Square', 'Saris', 'CMC', 'Kazanchis']
  const driverNames = ['Abebe T.', 'Meron D.', 'Dawit K.', 'Sosina A.', 'Henok M.', 'Tigist W.', 'Samuel G.', 'Hanna B.']
  const riderNames = ['Biruk T.', 'Meron D.', 'Samuel G.', 'Hanna W.', 'Yonas K.', 'Selam A.', 'Ermias M.', 'Mekdes H.']
  const paymentMethods = ['Telebirr', 'CBE', 'Dashen', 'Awash', 'Cash']
  const cancellationReasons = ['Driver not found', 'User cancelled', 'Payment issue', 'Long wait time']

  // Generate random activity
  const generateRandomActivity = () => {
    const template = activityTemplates[Math.floor(Math.random() * activityTemplates.length)]
    const timestamp = new Date()
    
    let message = template.message
    let details = {}
    
    switch(template.type) {
      case 'ride_request':
        const pickup = pickupLocations[Math.floor(Math.random() * pickupLocations.length)]
        const destination = destinationLocations[Math.floor(Math.random() * destinationLocations.length)]
        message = message.replace('{pickup}', pickup).replace('{destination}', destination)
        details = { pickup, destination }
        break
      case 'ride_started':
        const driver = driverNames[Math.floor(Math.random() * driverNames.length)]
        const rider = riderNames[Math.floor(Math.random() * riderNames.length)]
        message = message.replace('{driver}', driver).replace('{rider}', rider)
        details = { driver, rider }
        break
      case 'ride_completed':
        const riderName = riderNames[Math.floor(Math.random() * riderNames.length)]
        const dest = destinationLocations[Math.floor(Math.random() * destinationLocations.length)]
        message = message.replace('{rider}', riderName).replace('{destination}', dest)
        details = { rider: riderName, destination: dest }
        break
      case 'driver_online':
      case 'driver_offline':
        const driverName = driverNames[Math.floor(Math.random() * driverNames.length)]
        message = message.replace('{driver}', driverName)
        details = { driver: driverName }
        break
      case 'payment':
        const amount = 50 + Math.floor(Math.random() * 150)
        const method = paymentMethods[Math.floor(Math.random() * paymentMethods.length)]
        message = message.replace('{amount}', amount).replace('{method}', method)
        details = { amount, method }
        break
      case 'alert':
        const alertMessages = ['High cancellation rate detected', 'Driver reported issue', 'Payment gateway delay', 'System update scheduled']
        const alertMsg = alertMessages[Math.floor(Math.random() * alertMessages.length)]
        message = message.replace('{message}', alertMsg)
        details = { alert: alertMsg }
        break
      case 'new_user':
        const newUserName = riderNames[Math.floor(Math.random() * riderNames.length)]
        message = message.replace('{name}', newUserName)
        details = { name: newUserName }
        break
      case 'cancellation':
        const reason = cancellationReasons[Math.floor(Math.random() * cancellationReasons.length)]
        message = message.replace('{reason}', reason)
        details = { reason }
        break
    }
    
    return {
      id: Date.now() + Math.random(),
      type: template.type,
      message,
      icon: template.icon,
      color: template.color,
      backgroundColor: template.bg,
      timestamp,
      timeAgo: 'just now',
      details,
      read: false
    }
  }

  // Add new activity periodically
  useEffect(() => {
    if (isPaused) return
    
    const interval = setInterval(() => {
      const newActivity = generateRandomActivity()
      setActivities(prev => [newActivity, ...prev].slice(0, maxItems))
      
      // Play sound for critical alerts (optional)
      if (newActivity.type === 'alert') {
        // You could play a sound here
        console.log('🔔 Critical alert:', newActivity.message)
      }
    }, 8000) // New activity every 8 seconds
    
    return () => clearInterval(interval)
  }, [isPaused, maxItems])

  // Update time ago strings
  useEffect(() => {
    const timer = setInterval(() => {
      setActivities(prev => prev.map(activity => ({
        ...activity,
        timeAgo: getTimeAgo(activity.timestamp)
      })))
    }, 60000) // Update every minute
    
    return () => clearInterval(timer)
  }, [])

  const getTimeAgo = (timestamp) => {
    const seconds = Math.floor((new Date() - new Date(timestamp)) / 1000)
    if (seconds < 60) return 'just now'
    if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hr ago`
    return `${Math.floor(seconds / 86400)} days ago`
  }

  const filteredActivities = activities.filter(activity => 
    filter === 'all' || activity.type === filter
  )

  const markAsRead = (id) => {
    setActivities(prev => prev.map(activity =>
      activity.id === id ? { ...activity, read: true } : activity
    ))
  }

  const markAllAsRead = () => {
    setActivities(prev => prev.map(activity => ({ ...activity, read: true })))
  }

  const clearAll = () => {
    setActivities([])
  }

  const unreadCount = activities.filter(a => !a.read).length

  // Auto-scroll to bottom
  useEffect(() => {
    if (autoScroll && !isPaused) {
      const container = document.getElementById('activity-feed-container')
      if (container) {
        container.scrollTop = 0
      }
    }
  }, [activities, autoScroll, isPaused])

  return (
    <div style={{ 
      backgroundColor: '#1a1a23', 
      borderRadius: '20px', 
      overflow: 'hidden',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid #2a2a35',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: '#10b981',
            animation: 'pulse 1s infinite'
          }} />
          <h3 style={{ fontSize: '16px', fontWeight: 'bold' }}>Live Activity Feed</h3>
          {unreadCount > 0 && (
            <span style={{
              backgroundColor: '#ef4444',
              color: 'white',
              borderRadius: '20px',
              padding: '2px 8px',
              fontSize: '11px',
              fontWeight: 'bold'
            }}>
              {unreadCount} new
            </span>
          )}
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setIsPaused(!isPaused)}
            style={{
              padding: '6px 12px',
              backgroundColor: isPaused ? '#ef444410' : '#10b98110',
              border: `1px solid ${isPaused ? '#ef4444' : '#10b981'}`,
              borderRadius: '8px',
              color: isPaused ? '#ef4444' : '#10b981',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            {isPaused ? '▶️ Resume' : '⏸️ Pause'}
          </button>
          <button
            onClick={markAllAsRead}
            style={{
              padding: '6px 12px',
              backgroundColor: '#0a0a0f',
              border: '1px solid #2a2a35',
              borderRadius: '8px',
              color: '#9ca3af',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            Mark all read
          </button>
          <button
            onClick={clearAll}
            style={{
              padding: '6px 12px',
              backgroundColor: '#0a0a0f',
              border: '1px solid #2a2a35',
              borderRadius: '8px',
              color: '#ef4444',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            Clear
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex',
        gap: '8px',
        padding: '12px 20px',
        borderBottom: '1px solid #2a2a35',
        flexWrap: 'wrap'
      }}>
        {[
          { id: 'all', label: 'All', icon: <Bell size={14} /> },
          { id: 'ride_request', label: 'Requests', icon: <Car size={14} /> },
          { id: 'ride_started', label: 'Started', icon: <Car size={14} /> },
          { id: 'ride_completed', label: 'Completed', icon: <CheckCircle size={14} /> },
          { id: 'payment', label: 'Payments', icon: <DollarSign size={14} /> },
          { id: 'alert', label: 'Alerts', icon: <AlertCircle size={14} /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              backgroundColor: filter === tab.id ? '#f57d14' : '#0a0a0f',
              border: filter === tab.id ? 'none' : '1px solid #2a2a35',
              borderRadius: '20px',
              color: filter === tab.id ? 'black' : '#9ca3af',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Activity List */}
      <div 
        id="activity-feed-container"
        style={{
          flex: 1,
          overflowY: 'auto',
          maxHeight: '500px',
          padding: '12px'
        }}
      >
        <AnimatePresence>
          {filteredActivities.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px', color: '#9ca3af' }}>
              <Bell size={48} strokeWidth={1} style={{ marginBottom: '16px', opacity: 0.5 }} />
              <p>No activities yet</p>
              <p style={{ fontSize: '12px', marginTop: '8px' }}>Live updates will appear here</p>
            </div>
          ) : (
            filteredActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => markAsRead(activity.id)}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  padding: '14px',
                  marginBottom: '8px',
                  backgroundColor: activity.read ? 'transparent' : `${activity.backgroundColor}`,
                  borderRadius: '12px',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                  border: '1px solid transparent'
                }}
                whileHover={{ borderColor: '#2a2a35' }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '10px',
                  backgroundColor: activity.backgroundColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: activity.color
                }}>
                  {activity.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', lineHeight: 1.4 }}>{activity.message}</div>
                  <div style={{ fontSize: '10px', color: '#9ca3af', marginTop: '4px' }}>
                    {activity.timeAgo}
                  </div>
                </div>
                {!activity.read && (
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#f57d14'
                  }} />
                )}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Footer Stats */}
      <div style={{
        padding: '12px 20px',
        borderTop: '1px solid #2a2a35',
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '11px',
        color: '#9ca3af'
      }}>
        <span>Total activities: {activities.length}</span>
        <span>Live updates every 8s</span>
      </div>

      <style>
        {`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}
      </style>
    </div>
  )
}

export default LiveActivityFeed