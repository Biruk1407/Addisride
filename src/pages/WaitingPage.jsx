import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useRide } from '../context/RideContext'

// Mock drivers
const DRIVERS = [
  { id: 1, name: "Abebe Tilahun", photo: "https://randomuser.me/api/portraits/men/1.jpg", carModel: "Toyota Corolla", carColor: "Silver", plateNumber: "AA-1234", rating: 4.8, totalRides: 1240, arrivalTime: "3 min", distance: "0.8 km", personality: { style: "Calm & Professional", music: "Ethio-jazz", talkative: "Speaks when spoken to", bio: "15 years experience" }, languages: ["Amharic", "English"] },
  { id: 2, name: "Meron Desta", photo: "https://randomuser.me/api/portraits/women/2.jpg", carModel: "Hyundai Accent", carColor: "White", plateNumber: "AA-5678", rating: 4.9, totalRides: 890, arrivalTime: "4 min", distance: "1.2 km", personality: { style: "Friendly", music: "Ethiopian pop", talkative: "Loves conversation", bio: "Friendly driver" }, languages: ["Amharic", "English", "Oromo"] }
]

export default function WaitingPage() {
  const navigate = useNavigate()
  const { rideState, driverFound } = useRide()
  const { pickup, destination, price, originalPrice } = rideState
  
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState('🔍 Finding nearest drivers...')
  const [funFactIndex, setFunFactIndex] = useState(0)

  const funFacts = [
    "💡 Did you know? Addis Ababa has over 10,000 taxis!",
    "🚖 Fun fact: Blue taxis are the most common in Addis!",
    "⭐ Over 95% of riders rate their experience 5 stars!",
    "💰 Negotiating fare is common and respected in Addis!",
    "🌍 Addis Ababa means 'New Flower' in Amharic!",
    "🏔️ Addis is the 3rd highest capital city in the world!"
  ]

  const messages = [
    "🔍 Finding nearest drivers...",
    "📡 Contacting drivers near you...",
    "💰 Matching with best fares...",
    "⭐ Checking driver ratings...",
    "🚗 Assigning your driver...",
    "🎉 Almost there!",
    "✨ Driver confirmed!"
  ]

  useEffect(() => {
    if (!pickup || !destination) {
      navigate('/booking')
      return
    }

    let progressValue = 0
    const interval = setInterval(() => {
      progressValue += 5
      setProgress(progressValue)
      
      const messageIndex = Math.floor(progressValue / 15)
      if (messageIndex < messages.length) {
        setMessage(messages[messageIndex])
      }
      
      if (progressValue >= 100) {
        clearInterval(interval)
        // Select random driver
        const randomDriver = DRIVERS[Math.floor(Math.random() * DRIVERS.length)]
        driverFound(randomDriver)
        setTimeout(() => {
          navigate('/driver-found')
        }, 1000)
      }
    }, 200)

    const funInterval = setInterval(() => {
      setFunFactIndex(prev => (prev + 1) % funFacts.length)
    }, 3000)

    return () => {
      clearInterval(interval)
      clearInterval(funInterval)
    }
  }, [pickup, destination])

  if (!pickup || !destination) {
    return null
  }

  const savings = originalPrice && originalPrice > price ? originalPrice - price : 0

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
      <div style={{ textAlign: 'center', width: '100%' }}>
        <motion.div
          animate={{ x: [-10, 10, -10] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ fontSize: '60px', marginBottom: '24px' }}
        >
          🚖
        </motion.div>

        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>Finding Your Driver</h1>
        <p style={{ color: '#9ca3af', marginBottom: '24px' }}>{message}</p>

        <div style={{ height: '6px', backgroundColor: '#2a2a35', borderRadius: '3px', overflow: 'hidden', marginBottom: '24px' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            style={{ height: '100%', backgroundColor: '#f57d14' }}
          />
        </div>

        <div style={{
          backgroundColor: '#1a1a23',
          borderRadius: '16px',
          padding: '16px',
          marginBottom: '24px',
          border: '1px solid #2a2a35'
        }}>
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>🎲</div>
          <p style={{ fontSize: '13px', color: '#9ca3af' }}>{funFacts[funFactIndex]}</p>
        </div>

        <div style={{
          backgroundColor: '#1a1a23',
          borderRadius: '16px',
          padding: '16px',
          textAlign: 'left'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: '#9ca3af' }}>From:</span>
            <span style={{ fontWeight: 'bold' }}>{pickup.name}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: '#9ca3af' }}>To:</span>
            <span style={{ fontWeight: 'bold' }}>{destination.name}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px', borderTop: '1px solid #2a2a35' }}>
            <span style={{ color: '#9ca3af' }}>Your Price:</span>
            <span style={{ color: '#f57d14', fontWeight: 'bold' }}>ETB {price}</span>
          </div>
          {savings > 0 && (
            <div style={{ marginTop: '8px', padding: '8px', backgroundColor: '#10b98120', borderRadius: '8px', textAlign: 'center', fontSize: '12px', color: '#10b981' }}>
              🎉 You saved ETB {savings}!
            </div>
          )}
        </div>
      </div>
    </div>
  )
}