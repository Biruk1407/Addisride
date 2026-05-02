import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

// ============================================
// ANALYTICS CHART COMPONENT
// ============================================

export function AnalyticsChart({ 
  data, 
  type = 'line',
  height = 300,
  showGrid = true,
  showLabels = true,
  animate = true,
  color = '#f57d14'
}) {
  const [animatedData, setAnimatedData] = useState([])
  
  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => {
        setAnimatedData(data)
      }, 100)
      return () => clearTimeout(timer)
    } else {
      setAnimatedData(data)
    }
  }, [data, animate])
  
  const maxValue = Math.max(...data.map(d => d.value))
  const chartHeight = height - 50
  
  if (type === 'bar') {
    return (
      <div style={{ height: height, width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '100%' }}>
          {data.map((item, index) => (
            <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: animatedData[index] ? (item.value / maxValue) * chartHeight : 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                style={{
                  width: '100%',
                  backgroundColor: color,
                  borderRadius: '8px',
                  minHeight: '4px'
                }}
              />
              {showLabels && (
                <div style={{ fontSize: '11px', marginTop: '8px', color: '#9ca3af' }}>
                  {item.label}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }
  
  if (type === 'line') {
    const points = data.map((item, index) => {
      const x = (index / (data.length - 1)) * 100
      const y = 100 - (item.value / maxValue) * 100
      return `${x},${y}`
    }).join(' ')
    
    return (
      <div style={{ height: height, width: '100%', position: 'relative' }}>
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          {showGrid && (
            <>
              <line x1="0" y1="0" x2="100" y2="0" stroke="#2a2a35" strokeWidth="0.5" />
              <line x1="0" y1="25" x2="100" y2="25" stroke="#2a2a35" strokeWidth="0.5" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="#2a2a35" strokeWidth="0.5" />
              <line x1="0" y1="75" x2="100" y2="75" stroke="#2a2a35" strokeWidth="0.5" />
              <line x1="0" y1="100" x2="100" y2="100" stroke="#2a2a35" strokeWidth="0.5" />
            </>
          )}
          <polyline
            points={points}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={points.split(' ')[points.split(' ').length - 1]?.split(',')[0]} cy={points.split(' ')[points.split(' ').length - 1]?.split(',')[1]} r="2" fill={color} />
        </svg>
      </div>
    )
  }
  
  if (type === 'pie') {
    let currentAngle = 0
    const slices = data.map((item, index) => {
      const angle = (item.value / maxValue) * 360
      const startAngle = currentAngle
      currentAngle += angle
      const endAngle = currentAngle
      
      const startRad = (startAngle - 90) * Math.PI / 180
      const endRad = (endAngle - 90) * Math.PI / 180
      
      const x1 = 50 + 40 * Math.cos(startRad)
      const y1 = 50 + 40 * Math.sin(startRad)
      const x2 = 50 + 40 * Math.cos(endRad)
      const y2 = 50 + 40 * Math.sin(endRad)
      
      const largeArcFlag = angle > 180 ? 1 : 0
      
      return {
        ...item,
        path: `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2} Z`,
        angle: angle
      }
    })
    
    return (
      <div style={{ height: height, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <svg width="200" height="200" viewBox="0 0 100 100">
          {slices.map((slice, index) => (
            <path
              key={index}
              d={slice.path}
              fill={slice.color || `hsl(${index * 45}, 70%, 50%)`}
              stroke="#0a0a0f"
              strokeWidth="1"
            />
          ))}
        </svg>
        <div style={{ marginLeft: '20px' }}>
          {slices.map((slice, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: slice.color || `hsl(${index * 45}, 70%, 50%)` }} />
              <span style={{ fontSize: '12px' }}>{slice.label}</span>
              <span style={{ fontSize: '12px', color: '#f57d14' }}>{slice.value}%</span>
            </div>
          ))}
        </div>
      </div>
    )
  }
  
  return null
}

// ============================================
// STATS CARD COMPONENT
// ============================================

export function StatsCard({ title, value, icon, trend, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      style={{
        backgroundColor: '#1a1a23',
        borderRadius: '16px',
        padding: '16px',
        border: '1px solid #2a2a35'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <span style={{ fontSize: '13px', color: '#9ca3af' }}>{title}</span>
        <span style={{ fontSize: '24px', color: color || '#f57d14' }}>{icon}</span>
      </div>
      <div style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '4px' }}>
        {typeof value === 'number' ? value.toLocaleString() : value}
      </div>
      {trend && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {trend > 0 ? <span>📈</span> : <span>📉</span>}
          <span style={{ fontSize: '11px', color: trend > 0 ? '#10b981' : '#ef4444' }}>
            {Math.abs(trend)}% vs last period
          </span>
        </div>
      )}
    </motion.div>
  )
}

// ============================================
// LIVE ACTIVITY FEED COMPONENT
// ============================================

export function LiveActivityFeed({ activities, maxItems = 10 }) {
  const [items, setItems] = useState(activities || [])
  
  useEffect(() => {
    // Simulate live updates
    const interval = setInterval(() => {
      const newActivity = {
        id: Date.now(),
        type: ['ride', 'driver', 'payment'][Math.floor(Math.random() * 3)],
        message: getRandomMessage(),
        time: new Date().toLocaleTimeString()
      }
      setItems(prev => [newActivity, ...prev].slice(0, maxItems))
    }, 10000)
    
    return () => clearInterval(interval)
  }, [maxItems])
  
  const getRandomMessage = () => {
    const messages = [
      'New ride requested from Bole to Piassa',
      'Driver Abebe T. went online',
      'Payment completed: ETB 120 via Telebirr',
      'New user registered: Biruk T.',
      'Driver Dawit K. completed a ride',
      'Promo code "WELCOME20" was used',
      'High demand detected in Bole area'
    ]
    return messages[Math.floor(Math.random() * messages.length)]
  }
  
  const getActivityIcon = (type) => {
    switch(type) {
      case 'ride': return '🚖'
      case 'driver': return '👤'
      case 'payment': return '💰'
      default: return '📢'
    }
  }
  
  return (
    <div style={{
      backgroundColor: '#1a1a23',
      borderRadius: '16px',
      padding: '20px',
      height: '100%',
      overflowY: 'auto'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', animation: 'pulse 1s infinite' }} />
        <div style={{ fontWeight: 'bold' }}>Live Activity Feed</div>
      </div>
      
      {items.map(activity => (
        <div
          key={activity.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px',
            backgroundColor: '#0a0a0f',
            borderRadius: '12px',
            marginBottom: '8px',
            animation: 'slideIn 0.3s ease'
          }}
        >
          <span style={{ fontSize: '20px' }}>{getActivityIcon(activity.type)}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13px' }}>{activity.message}</div>
            <div style={{ fontSize: '10px', color: '#9ca3af' }}>{activity.time}</div>
          </div>
        </div>
      ))}
      
      <style>
        {`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          @keyframes slideIn {
            from { opacity: 0; transform: translateX(-20px); }
            to { opacity: 1; transform: translateX(0); }
          }
        `}
      </style>
    </div>
  )
}

export default AnalyticsChart