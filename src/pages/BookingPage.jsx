import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useRide } from '../context/RideContext'

// Addis Ababa Landmarks Data
const ADDIS_LANDMARKS = [
  { id: 1, name: "Bole Medhanealem", zone: "Bole", basePrice: 60, icon: "✈️" },
  { id: 2, name: "Piassa", zone: "Arada", basePrice: 50, icon: "🏛️" },
  { id: 3, name: "Mexico Square", zone: "Kirkos", basePrice: 55, icon: "🔄" },
  { id: 4, name: "Saris", zone: "Nifas Silk", basePrice: 65, icon: "🛣️" },
  { id: 5, name: "Ayat", zone: "Yeka", basePrice: 70, icon: "🏘️" },
  { id: 6, name: "Kazanchis", zone: "Kirkos", basePrice: 55, icon: "🏢" },
  { id: 7, name: "Megenagna", zone: "Yeka", basePrice: 65, icon: "🚉" },
  { id: 8, name: "Bole Airport", zone: "Bole", basePrice: 80, icon: "🛫" },
  { id: 9, name: "CMC", zone: "Bole", basePrice: 75, icon: "🛍️" },
  { id: 10, name: "Merkato", zone: "Addis Ketema", basePrice: 55, icon: "🛒" },
]

const searchLandmarks = (query) => {
  if (!query) return ADDIS_LANDMARKS.slice(0, 5)
  return ADDIS_LANDMARKS.filter(l => 
    l.name.toLowerCase().includes(query.toLowerCase()) ||
    l.zone.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5)
}

// Fare Negotiation Component
function FareNegotiation({ estimatedPrice, onAccept }) {
  const [suggestedPrice, setSuggestedPrice] = useState(estimatedPrice)
  const [isNegotiating, setIsNegotiating] = useState(false)
  const [message, setMessage] = useState('')
  const [counterOffer, setCounterOffer] = useState(null)

  const minPrice = Math.floor(estimatedPrice * 0.6)
  const maxPrice = Math.floor(estimatedPrice * 1.2)

  const handleSuggestPrice = () => {
    setIsNegotiating(true)
    setMessage('🤔 Finding best driver for your offer...')
    
    setTimeout(() => {
      if (suggestedPrice >= estimatedPrice * 0.8) {
        setMessage('✅ Driver accepted your offer!')
        setTimeout(() => onAccept(suggestedPrice), 1500)
      } else if (suggestedPrice >= estimatedPrice * 0.7) {
        const newOffer = Math.floor(estimatedPrice * 0.85)
        setCounterOffer(newOffer)
        setMessage(`💰 Driver counter-offer: ETB ${newOffer}`)
      } else {
        setMessage('❌ Offer too low. Please try higher amount')
        setTimeout(() => {
          setIsNegotiating(false)
          setMessage('')
        }, 2000)
      }
    }, 1500)
  }

  const acceptCounterOffer = () => {
    setMessage('✅ You accepted the counter-offer!')
    setTimeout(() => onAccept(counterOffer), 1500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        backgroundColor: '#1a1a23',
        borderRadius: '16px',
        padding: '20px',
        marginTop: '16px'
      }}
    >
      <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px' }}>💰 Fare Negotiation</h3>
      <p style={{ color: '#9ca3af', marginBottom: '12px' }}>
        Original price: <span style={{ color: '#f57d14', fontWeight: 'bold' }}>ETB {estimatedPrice}</span>
      </p>

      {!isNegotiating && !counterOffer && (
        <>
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', color: '#9ca3af', marginBottom: '8px' }}>Your offer (ETB):</label>
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              value={suggestedPrice}
              onChange={(e) => setSuggestedPrice(parseInt(e.target.value))}
              style={{ width: '100%' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
              <span style={{ color: '#9ca3af' }}>Min: ETB {minPrice}</span>
              <span style={{ color: '#f57d14', fontWeight: 'bold', fontSize: '20px' }}>ETB {suggestedPrice}</span>
              <span style={{ color: '#9ca3af' }}>Max: ETB {maxPrice}</span>
            </div>
          </div>
          <button onClick={handleSuggestPrice} style={{
            width: '100%',
            backgroundColor: '#f57d14',
            color: 'black',
            fontWeight: 'bold',
            padding: '12px',
            borderRadius: '12px',
            border: 'none',
            cursor: 'pointer'
          }}>
            Suggest This Price
          </button>
        </>
      )}

      {isNegotiating && !counterOffer && (
        <div style={{ textAlign: 'center', padding: '16px' }}>
          <div style={{ fontSize: '30px', animation: 'spin 1s linear infinite' }}>⏳</div>
          <p style={{ marginTop: '8px' }}>{message}</p>
        </div>
      )}

      {counterOffer && (
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#f57d14', marginBottom: '12px' }}>{message}</p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={acceptCounterOffer} style={{
              flex: 1,
              backgroundColor: '#10b981',
              color: 'white',
              fontWeight: 'bold',
              padding: '12px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer'
            }}>
              Accept ETB {counterOffer}
            </button>
            <button onClick={() => {
              setCounterOffer(null)
              setIsNegotiating(false)
              setMessage('')
            }} style={{
              flex: 1,
              backgroundColor: '#ef4444',
              color: 'white',
              fontWeight: 'bold',
              padding: '12px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer'
            }}>
              Decline
            </button>
          </div>
        </div>
      )}
    </motion.div>
  )
}

export default function BookingPage() {
  const navigate = useNavigate()
  const { startBooking, startSearching, rideState } = useRide()
  
  const [pickup, setPickup] = useState(null)
  const [destination, setDestination] = useState(null)
  const [searchPickup, setSearchPickup] = useState('')
  const [searchDest, setSearchDest] = useState('')
  const [showPickupResults, setShowPickupResults] = useState(false)
  const [showDestResults, setShowDestResults] = useState(false)
  const [showNegotiation, setShowNegotiation] = useState(false)

  const pickupResults = searchLandmarks(searchPickup)
  const destResults = searchLandmarks(searchDest)

  const handlePickupSelect = (landmark) => {
    setPickup(landmark)
    setSearchPickup(landmark.name)
    setShowPickupResults(false)
  }

  const handleDestSelect = (landmark) => {
    setDestination(landmark)
    setSearchDest(landmark.name)
    setShowDestResults(false)
    setShowNegotiation(true)
  }

  const calculateEstimatedPrice = () => {
    if (pickup && destination) {
      return Math.floor((pickup.basePrice + destination.basePrice) / 2)
    }
    return 0
  }

  const handleAcceptPrice = (finalPrice) => {
    const estimatedPrice = calculateEstimatedPrice()
    // Store in global context
    startBooking(pickup, destination)
    startSearching(finalPrice, estimatedPrice)
    
    // Navigate to waiting page with animation
    setTimeout(() => {
      navigate('/waiting')
    }, 500)
  }

  const skipNegotiation = () => {
    const estimatedPrice = calculateEstimatedPrice()
    startBooking(pickup, destination)
    startSearching(estimatedPrice, estimatedPrice)
    
    setTimeout(() => {
      navigate('/waiting')
    }, 500)
  }

  const estimatedPrice = calculateEstimatedPrice()

  return (
    <div style={{
      minHeight: '100vh',
      padding: '20px',
      backgroundColor: '#0a0a0f',
      paddingBottom: '100px',
      maxWidth: '500px',
      margin: '0 auto'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: '#f57d14', fontSize: '24px', cursor: 'pointer' }}>←</button>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>Where to?</h1>
      </div>

      {/* Pickup Location */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', color: '#9ca3af', marginBottom: '8px' }}>📍 Pickup</label>
        <input
          type="text"
          placeholder="Search pickup location..."
          value={searchPickup}
          onChange={(e) => {
            setSearchPickup(e.target.value)
            setShowPickupResults(true)
          }}
          onFocus={() => setShowPickupResults(true)}
          style={{
            width: '100%',
            backgroundColor: '#1a1a23',
            border: '1px solid #2a2a35',
            borderRadius: '12px',
            padding: '14px',
            color: 'white'
          }}
        />
        {showPickupResults && pickupResults.length > 0 && (
          <div style={{
            backgroundColor: '#1a1a23',
            borderRadius: '12px',
            marginTop: '8px',
            border: '1px solid #2a2a35',
            overflow: 'hidden'
          }}>
            {pickupResults.map(l => (
              <div
                key={l.id}
                onClick={() => handlePickupSelect(l)}
                style={{
                  padding: '12px',
                  borderBottom: '1px solid #2a2a35',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span>{l.icon}</span>
                <span style={{ fontWeight: 'bold' }}>{l.name}</span>
                <span style={{ color: '#9ca3af', fontSize: '12px', marginLeft: 'auto' }}>{l.zone}</span>
                <span style={{ color: '#f57d14' }}>ETB {l.basePrice}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Destination */}
      <div style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', color: '#9ca3af', marginBottom: '8px' }}>🏁 Destination</label>
        <input
          type="text"
          placeholder="Search destination..."
          value={searchDest}
          onChange={(e) => {
            setSearchDest(e.target.value)
            setShowDestResults(true)
          }}
          onFocus={() => setShowDestResults(true)}
          style={{
            width: '100%',
            backgroundColor: '#1a1a23',
            border: '1px solid #2a2a35',
            borderRadius: '12px',
            padding: '14px',
            color: 'white'
          }}
        />
        {showDestResults && destResults.length > 0 && (
          <div style={{
            backgroundColor: '#1a1a23',
            borderRadius: '12px',
            marginTop: '8px',
            border: '1px solid #2a2a35',
            overflow: 'hidden'
          }}>
            {destResults.map(l => (
              <div
                key={l.id}
                onClick={() => handleDestSelect(l)}
                style={{
                  padding: '12px',
                  borderBottom: '1px solid #2a2a35',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span>{l.icon}</span>
                <span style={{ fontWeight: 'bold' }}>{l.name}</span>
                <span style={{ color: '#9ca3af', fontSize: '12px', marginLeft: 'auto' }}>{l.zone}</span>
                <span style={{ color: '#f57d14' }}>ETB {l.basePrice}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {pickup && destination && (
        <>
          <div style={{
            backgroundColor: '#1a1a23',
            borderRadius: '16px',
            padding: '16px',
            marginBottom: '16px'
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
              <span style={{ color: '#9ca3af' }}>Estimated:</span>
              <span style={{ color: '#f57d14', fontWeight: 'bold' }}>ETB {estimatedPrice}</span>
            </div>
          </div>

          <FareNegotiation estimatedPrice={estimatedPrice} onAccept={handleAcceptPrice} />
          
          <button
            onClick={skipNegotiation}
            style={{
              width: '100%',
              backgroundColor: 'transparent',
              border: '1px solid #2a2a35',
              borderRadius: '12px',
              padding: '14px',
              color: '#9ca3af',
              cursor: 'pointer',
              marginTop: '12px'
            }}
          >
            Skip Negotiation - Pay ETB {estimatedPrice}
          </button>
        </>
      )}
    </div>
  )
}