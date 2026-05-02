import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useRide } from '../context/RideContext'

export default function DriverFoundPage() {
  const navigate = useNavigate()
  const { rideState, startRide } = useRide()
  const { pickup, destination, price, driver } = rideState
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    if (!driver) {
      navigate('/booking')
    }
  }, [driver])

  const handleConfirm = () => {
    startRide()
    navigate('/payment')
  }

  const handleCancel = () => {
    navigate('/booking')
  }

  if (!driver || !pickup || !destination) {
    return null
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      backgroundColor: '#0a0a0f',
      maxWidth: '500px',
      margin: '0 auto'
    }}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring" }}
        style={{ width: '100%' }}
      >
        <div style={{
          background: 'linear-gradient(135deg, #f57d14 0%, #d97706 100%)',
          borderRadius: '20px 20px 0 0',
          padding: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '40px', marginBottom: '8px' }}>✨</div>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: 'white' }}>Driver Found!</h1>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)' }}>Arriving in {driver.arrivalTime}</p>
        </div>

        <div style={{
          backgroundColor: '#1a1a23',
          borderRadius: '0 0 20px 20px',
          padding: '20px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
            <img src={driver.photo} alt={driver.name} style={{ width: '70px', height: '70px', borderRadius: '50%', border: '2px solid #f57d14' }} />
            <div>
              <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{driver.name}</div>
              <div style={{ fontSize: '13px', color: '#9ca3af' }}>⭐ {driver.rating} • {driver.totalRides} rides</div>
              <div style={{ fontSize: '12px', color: '#f57d14' }}>{driver.carModel} ({driver.carColor})</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
            <div style={{ textAlign: 'center', padding: '8px', backgroundColor: '#0a0a0f', borderRadius: '12px' }}>
              <div style={{ fontSize: '20px' }}>🎭</div>
              <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{driver.personality.style}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', backgroundColor: '#0a0a0f', borderRadius: '12px' }}>
              <div style={{ fontSize: '20px' }}>🎵</div>
              <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{driver.personality.music}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', backgroundColor: '#0a0a0f', borderRadius: '12px' }}>
              <div style={{ fontSize: '20px' }}>💬</div>
              <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{driver.personality.talkative}</div>
            </div>
          </div>

          <button
            onClick={() => setExpanded(!expanded)}
            style={{
              width: '100%',
              backgroundColor: '#2a2a35',
              color: '#f57d14',
              padding: '12px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              marginBottom: '16px'
            }}
          >
            {expanded ? '▲ Show Less' : '▼ Driver Details'}
          </button>

          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              style={{ overflow: 'hidden', marginBottom: '16px' }}
            >
              <div style={{ backgroundColor: '#0a0a0f', borderRadius: '12px', padding: '12px' }}>
                <p style={{ fontSize: '13px', marginBottom: '8px' }}>{driver.personality.bio}</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {driver.languages.map(lang => (
                    <span key={lang} style={{ backgroundColor: '#2a2a35', padding: '4px 8px', borderRadius: '20px', fontSize: '11px' }}>{lang}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={handleConfirm} style={{
              flex: 1,
              backgroundColor: '#f57d14',
              color: 'black',
              fontWeight: 'bold',
              padding: '14px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer'
            }}>
              Confirm Ride
            </button>
            <button onClick={handleCancel} style={{
              flex: 1,
              backgroundColor: 'transparent',
              border: '1px solid #ef4444',
              color: '#ef4444',
              padding: '14px',
              borderRadius: '12px',
              cursor: 'pointer'
            }}>
              Cancel
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}