import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

// ============================================
// RIDE REQUEST CARD COMPONENT
// ============================================

export function RideRequestCard({ 
  request, 
  onAccept, 
  onDecline, 
  onCounter,
  showTimer = true,
  timerDuration = 15,
  className = ""
}) {
  const [timeLeft, setTimeLeft] = useState(timerDuration)
  const [isHovered, setIsHovered] = useState(false)
  const [showCounterModal, setShowCounterModal] = useState(false)
  const [counterAmount, setCounterAmount] = useState(request.offer + 20)
  
  useEffect(() => {
    if (!showTimer) return
    
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          onDecline?.()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    
    return () => clearInterval(interval)
  }, [showTimer, onDecline])
  
  const getTimerColor = () => {
    if (timeLeft > 10) return '#10b981'
    if (timeLeft > 5) return '#f59e0b'
    return '#ef4444'
  }
  
  const handleCounterSubmit = () => {
    onCounter?.(counterAmount)
    setShowCounterModal(false)
  }
  
  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        whileHover={{ scale: 1.02 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        style={{
          backgroundColor: '#1a1a23',
          borderRadius: '20px',
          padding: '20px',
          border: `2px solid ${isHovered ? '#f57d14' : '#2a2a35'}`,
          transition: 'all 0.2s',
          cursor: 'pointer',
          position: 'relative',
          overflow: 'hidden'
        }}
        className={className}
      >
        {/* Timer Bar */}
        {showTimer && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '3px',
            width: `${(timeLeft / timerDuration) * 100}%`,
            backgroundColor: getTimerColor(),
            transition: 'width 1s linear'
          }} />
        )}
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{ fontSize: '24px' }}>🚖</span>
              <span style={{ fontSize: '16px', fontWeight: 'bold' }}>New Ride Request</span>
            </div>
            {showTimer && (
              <div style={{ fontSize: '12px', color: getTimerColor() }}>
                ⏱️ Expires in {timeLeft} seconds
              </div>
            )}
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f57d14' }}>
              ETB {request.offer}
            </div>
            <div style={{ fontSize: '10px', color: '#9ca3af' }}>Offered price</div>
          </div>
        </div>
        
        {/* Rider Info */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '16px',
          padding: '12px',
          backgroundColor: '#0a0a0f',
          borderRadius: '12px'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: '#f57d14',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
            fontWeight: 'bold'
          }}>
            {request.riderName?.charAt(0) || 'R'}
          </div>
          <div>
            <div style={{ fontWeight: 'bold' }}>{request.riderName}</div>
            <div style={{ fontSize: '12px', color: '#9ca3af' }}>
              ⭐ {request.riderRating} • {request.riderRides || '50+'} rides
            </div>
          </div>
        </div>
        
        {/* Route Info */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '8px' }}>
            <div style={{ minWidth: '24px', textAlign: 'center' }}>📍</div>
            <div>
              <div style={{ fontSize: '11px', color: '#9ca3af' }}>Pickup</div>
              <div style={{ fontWeight: '500' }}>{request.pickup}</div>
            </div>
          </div>
          <div style={{ marginLeft: '10px', marginBottom: '8px', paddingLeft: '2px' }}>
            <div style={{ width: '2px', height: '20px', backgroundColor: '#2a2a35' }} />
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ minWidth: '24px', textAlign: 'center' }}>🎯</div>
            <div>
              <div style={{ fontSize: '11px', color: '#9ca3af' }}>Destination</div>
              <div style={{ fontWeight: '500' }}>{request.destination}</div>
            </div>
          </div>
        </div>
        
        {/* Trip Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px',
          marginBottom: '16px',
          padding: '12px',
          backgroundColor: '#0a0a0f',
          borderRadius: '12px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: '#9ca3af' }}>Distance</div>
            <div style={{ fontSize: '14px', fontWeight: 'bold' }}>{request.distance} km</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: '#9ca3af' }}>Est. Time</div>
            <div style={{ fontSize: '14px', fontWeight: 'bold' }}>{Math.floor(request.distance * 3)} min</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: '#9ca3af' }}>Est. Earnings</div>
            <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#10b981' }}>
              ETB {Math.floor(request.offer * 0.8)}
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onAccept?.()
            }}
            style={{
              flex: 1,
              backgroundColor: '#10b981',
              color: 'white',
              fontWeight: 'bold',
              padding: '14px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'all 0.2s'
            }}
          >
            <span>✅</span> Accept
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setShowCounterModal(true)
            }}
            style={{
              flex: 1,
              backgroundColor: '#f57d14',
              color: 'black',
              fontWeight: 'bold',
              padding: '14px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <span>💰</span> Counter
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDecline?.()
            }}
            style={{
              flex: 1,
              backgroundColor: '#ef4444',
              color: 'white',
              fontWeight: 'bold',
              padding: '14px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <span>❌</span> Decline
          </button>
        </div>
      </motion.div>
      
      {/* Counter Offer Modal */}
      {showCounterModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000
        }} onClick={() => setShowCounterModal(false)}>
          <div style={{
            backgroundColor: '#1a1a23',
            borderRadius: '24px',
            padding: '24px',
            width: '300px'
          }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>Counter Offer</h3>
            <p style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '16px' }}>
              Rider offered ETB {request.offer}
            </p>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
                Your counter offer (ETB):
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                  onClick={() => setCounterAmount(prev => Math.max(request.offer + 10, prev - 10))}
                  style={{ width: '40px', height: '40px', borderRadius: '12px', backgroundColor: '#2a2a35', border: 'none', color: 'white', fontSize: '20px', cursor: 'pointer' }}
                >
                  -
                </button>
                <input
                  type="number"
                  value={counterAmount}
                  onChange={(e) => setCounterAmount(parseInt(e.target.value))}
                  style={{
                    flex: 1,
                    backgroundColor: '#0a0a0f',
                    border: '1px solid #2a2a35',
                    borderRadius: '12px',
                    padding: '12px',
                    color: 'white',
                    textAlign: 'center',
                    fontSize: '18px',
                    fontWeight: 'bold'
                  }}
                />
                <button
                  onClick={() => setCounterAmount(prev => prev + 10)}
                  style={{ width: '40px', height: '40px', borderRadius: '12px', backgroundColor: '#2a2a35', border: 'none', color: 'white', fontSize: '20px', cursor: 'pointer' }}
                >
                  +
                </button>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleCounterSubmit} style={{ flex: 1, backgroundColor: '#f57d14', color: 'black', fontWeight: 'bold', padding: '12px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>
                Send Counter
              </button>
              <button onClick={() => setShowCounterModal(false)} style={{ flex: 1, backgroundColor: '#2a2a35', color: 'white', padding: '12px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// ============================================
// RIDE STATUS CARD
// ============================================

export function RideStatusCard({ ride, status, onComplete, onCancel }) {
  const statusConfig = {
    accepted: { icon: '✅', color: '#10b981', text: 'Accepted' },
    arrived: { icon: '📍', color: '#3b82f6', text: 'Arrived at Pickup' },
    started: { icon: '🚗', color: '#f59e0b', text: 'Ride Started' },
    completed: { icon: '🏁', color: '#10b981', text: 'Completed' },
    cancelled: { icon: '❌', color: '#ef4444', text: 'Cancelled' }
  }
  
  const config = statusConfig[status] || statusConfig.accepted
  
  return (
    <div style={{
      backgroundColor: '#1a1a23',
      borderRadius: '16px',
      padding: '16px',
      marginBottom: '16px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '24px' }}>{config.icon}</span>
          <span style={{ fontWeight: 'bold', color: config.color }}>{config.text}</span>
        </div>
        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#f57d14' }}>ETB {ride.offer}</span>
      </div>
      
      <div style={{ marginBottom: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ color: '#9ca3af' }}>Rider:</span>
          <span>{ride.riderName}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ color: '#9ca3af' }}>Pickup:</span>
          <span>{ride.pickup}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: '#9ca3af' }}>Destination:</span>
          <span>{ride.destination}</span>
        </div>
      </div>
      
      {status === 'accepted' && (
        <button onClick={onComplete} style={{
          width: '100%',
          backgroundColor: '#10b981',
          color: 'white',
          padding: '10px',
          borderRadius: '12px',
          border: 'none',
          cursor: 'pointer'
        }}>
          Arrived at Pickup
        </button>
      )}
      
      {status === 'arrived' && (
        <button onClick={onComplete} style={{
          width: '100%',
          backgroundColor: '#f57d14',
          color: 'black',
          padding: '10px',
          borderRadius: '12px',
          border: 'none',
          cursor: 'pointer'
        }}>
          Start Ride
        </button>
      )}
      
      {status === 'started' && (
        <button onClick={onComplete} style={{
          width: '100%',
          backgroundColor: '#10b981',
          color: 'white',
          padding: '10px',
          borderRadius: '12px',
          border: 'none',
          cursor: 'pointer'
        }}>
          Complete Ride
        </button>
      )}
      
      {(status === 'accepted' || status === 'arrived') && (
        <button onClick={onCancel} style={{
          width: '100%',
          backgroundColor: 'transparent',
          border: '1px solid #ef4444',
          color: '#ef4444',
          padding: '10px',
          borderRadius: '12px',
          marginTop: '12px',
          cursor: 'pointer'
        }}>
          Cancel Ride
        </button>
      )}
    </div>
  )
}

export default RideRequestCard