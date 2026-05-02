import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ============================================
// FARE NEGOTIATION COMPONENT
// ============================================

export function FareNegotiation({
  estimatedPrice,
  onAccept,
  onNegotiate,
  minPercentage = 60,
  maxPercentage = 130,
  driverResponseTime = 1500,
  className = ""
}) {
  const [suggestedPrice, setSuggestedPrice] = useState(estimatedPrice)
  const [isNegotiating, setIsNegotiating] = useState(false)
  const [isNegotiated, setIsNegotiated] = useState(false)
  const [message, setMessage] = useState('')
  const [counterOffer, setCounterOffer] = useState(null)
  const [negotiationHistory, setNegotiationHistory] = useState([])
  const [showTips, setShowTips] = useState(false)
  
  const minPrice = Math.floor(estimatedPrice * (minPercentage / 100))
  const maxPrice = Math.floor(estimatedPrice * (maxPercentage / 100))
  
  // Price feedback based on offer
  const getPriceFeedback = (price) => {
    const percentage = (price / estimatedPrice) * 100
    if (percentage >= 90) {
      return { text: "✅ Excellent offer! Drivers will accept quickly", type: "excellent", color: "#10b981" }
    } else if (percentage >= 80) {
      return { text: "👍 Good offer - high chance of acceptance", type: "good", color: "#f59e0b" }
    } else if (percentage >= 70) {
      return { text: "⚠️ Fair offer - some drivers may accept", type: "fair", color: "#f59e0b" }
    } else if (percentage >= 60) {
      return { text: "❌ Low offer - unlikely to be accepted", type: "low", color: "#ef4444" }
    } else {
      return { text: "❌ Too low - drivers will reject", type: "veryLow", color: "#ef4444" }
    }
  }
  
  const feedback = getPriceFeedback(suggestedPrice)
  
  // Helper function to add to negotiation history
  const addToHistory = (type, amount, response) => {
    setNegotiationHistory(prev => [{
      id: Date.now(),
      type,
      amount,
      response,
      time: new Date().toLocaleTimeString()
    }, ...prev].slice(0, 10))
  }
  
  // Handle suggest price
  const handleSuggestPrice = () => {
    setIsNegotiating(true)
    setMessage('🤔 Finding best driver for your offer...')
    addToHistory('offer', suggestedPrice, 'pending')
    
    setTimeout(() => {
      const percentage = (suggestedPrice / estimatedPrice) * 100
      
      if (percentage >= 85) {
        // Driver accepts
        setMessage(`✅ ${getRandomDriverName()} accepted your offer!`)
        addToHistory('offer', suggestedPrice, 'accepted')
        setTimeout(() => {
          setIsNegotiating(false)
          setIsNegotiated(true)
          onAccept(suggestedPrice)
        }, 1000)
      } 
      else if (percentage >= 70) {
        // Counter offer
        const counterAmount = Math.floor(estimatedPrice * 0.85)
        setCounterOffer(counterAmount)
        setMessage(`💰 ${getRandomDriverName()} counter-offer: ETB ${counterAmount}`)
        addToHistory('offer', suggestedPrice, 'countered')
        addToHistory('counter', counterAmount, 'offered')
      } 
      else if (percentage >= 60) {
        // Low offer - counter with higher
        const counterAmount = Math.floor(estimatedPrice * 0.8)
        setCounterOffer(counterAmount)
        setMessage(`💰 ${getRandomDriverName()} suggests ETB ${counterAmount}`)
        addToHistory('offer', suggestedPrice, 'rejected')
        addToHistory('counter', counterAmount, 'offered')
      } 
      else {
        // Too low - rejected
        setMessage('❌ Offer too low. Try increasing your offer')
        addToHistory('offer', suggestedPrice, 'rejected')
        setTimeout(() => {
          setIsNegotiating(false)
          setMessage('')
        }, 2000)
      }
    }, driverResponseTime)
  }
  
  // Accept counter offer
  const acceptCounterOffer = () => {
    setMessage('✅ You accepted the counter-offer!')
    addToHistory('accept', counterOffer, 'accepted')
    setTimeout(() => {
      setIsNegotiating(false)
      setIsNegotiated(true)
      onAccept(counterOffer)
    }, 1000)
  }
  
  // Decline counter offer
  const declineCounterOffer = () => {
    setCounterOffer(null)
    setIsNegotiating(false)
    setMessage('')
    addToHistory('decline', null, 'declined')
  }
  
  // Suggest different amount
  const suggestDifferentAmount = () => {
    setCounterOffer(null)
    setIsNegotiating(false)
    setMessage('')
  }
  
  // Get random driver name
  const getRandomDriverName = () => {
    const drivers = ['Abebe', 'Meron', 'Dawit', 'Sosina', 'Henok', 'Tigist']
    return drivers[Math.floor(Math.random() * drivers.length)]
  }
  
  // Get price suggestion tips
  const getPriceTips = () => {
    const tips = [
      { text: "Offer 80-90% of original price for best results", icon: "💡" },
      { text: "Peak hours (7-9AM, 5-7PM) may need higher offers", icon: "⏰" },
      { text: "Drivers prefer fair prices during bad weather", icon: "🌧️" },
      { text: "Popular routes have more drivers available", icon: "📍" }
    ]
    return tips
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        backgroundColor: '#1a1a23',
        borderRadius: '20px',
        padding: '20px',
        marginBottom: '16px'
      }}
      className={className}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>💰 Fare Negotiation</h3>
        <button
          onClick={() => setShowTips(!showTips)}
          style={{
            background: 'none',
            border: 'none',
            color: '#9ca3af',
            cursor: 'pointer',
            fontSize: '18px'
          }}
        >
          {showTips ? '✕' : '💡'}
        </button>
      </div>
      
      {/* Original Price */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: '16px',
        paddingBottom: '12px',
        borderBottom: '1px solid #2a2a35'
      }}>
        <span style={{ color: '#9ca3af', fontSize: '13px' }}>Original price:</span>
        <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#f57d14' }}>
          ETB {estimatedPrice}
        </span>
      </div>
      
      {/* Tips Section */}
      <AnimatePresence>
        {showTips && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden', marginBottom: '16px' }}
          >
            <div style={{
              backgroundColor: '#0a0a0f',
              borderRadius: '12px',
              padding: '12px'
            }}>
              {getPriceTips().map((tip, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '11px', color: '#9ca3af' }}>
                  <span>{tip.icon}</span>
                  <span>{tip.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Not Negotiating */}
      {!isNegotiating && !counterOffer && !isNegotiated && (
        <>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', color: '#9ca3af', marginBottom: '8px', fontSize: '13px' }}>
              Your offer (ETB):
            </label>
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              step={5}
              value={suggestedPrice}
              onChange={(e) => setSuggestedPrice(parseInt(e.target.value))}
              style={{
                width: '100%',
                height: '4px',
                borderRadius: '2px',
                backgroundColor: '#2a2a35',
                WebkitAppearance: 'none'
              }}
            />
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '8px',
              alignItems: 'baseline'
            }}>
              <span style={{ fontSize: '12px', color: '#9ca3af' }}>Min: ETB {minPrice}</span>
              <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#f57d14' }}>
                ETB {suggestedPrice}
              </span>
              <span style={{ fontSize: '12px', color: '#9ca3af' }}>Max: ETB {maxPrice}</span>
            </div>
          </div>
          
          {/* Price Feedback */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              backgroundColor: `${feedback.color}20`,
              marginBottom: '16px',
              textAlign: 'center',
              fontSize: '12px',
              color: feedback.color
            }}
          >
            {feedback.text}
          </motion.div>
          
          {/* Suggested Price Button */}
          <button
            onClick={handleSuggestPrice}
            style={{
              width: '100%',
              backgroundColor: '#f57d14',
              color: 'black',
              fontWeight: 'bold',
              padding: '14px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            Suggest This Price
          </button>
        </>
      )}
      
      {/* Negotiating */}
      {isNegotiating && !counterOffer && (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            style={{ fontSize: '40px', marginBottom: '12px' }}
          >
            ⏳
          </motion.div>
          <p style={{ fontSize: '14px', color: '#9ca3af' }}>{message}</p>
        </div>
      )}
      
      {/* Counter Offer */}
      {counterOffer && (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={{ textAlign: 'center' }}
        >
          <div style={{
            backgroundColor: '#0a0a0f',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '16px'
          }}>
            <p style={{ fontSize: '14px', color: '#f57d14', marginBottom: '8px' }}>{message}</p>
            <div style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px' }}>
              ETB {counterOffer}
            </div>
            <p style={{ fontSize: '11px', color: '#9ca3af' }}>
              Original: ETB {estimatedPrice} • You save ETB {estimatedPrice - counterOffer}
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={acceptCounterOffer}
              style={{
                flex: 1,
                backgroundColor: '#10b981',
                color: 'white',
                fontWeight: 'bold',
                padding: '12px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Accept ETB {counterOffer}
            </button>
            <button
              onClick={declineCounterOffer}
              style={{
                flex: 1,
                backgroundColor: '#ef4444',
                color: 'white',
                fontWeight: 'bold',
                padding: '12px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Decline
            </button>
          </div>
          
          <button
            onClick={suggestDifferentAmount}
            style={{
              width: '100%',
              backgroundColor: 'transparent',
              border: 'none',
              color: '#9ca3af',
              fontSize: '12px',
              marginTop: '12px',
              cursor: 'pointer'
            }}
          >
            Suggest different amount
          </button>
        </motion.div>
      )}
      
      {/* Negotiated Success */}
      {isNegotiated && (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring' }}
            style={{ fontSize: '48px', marginBottom: '12px' }}
          >
            ✅
          </motion.div>
          <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#10b981', marginBottom: '4px' }}>
            Negotiation Complete!
          </p>
          <p style={{ fontSize: '13px', color: '#9ca3af' }}>
            Final price: ETB {suggestedPrice || counterOffer}
          </p>
        </div>
      )}
      
      {/* Negotiation History */}
      {negotiationHistory.length > 0 && !isNegotiating && !counterOffer && !isNegotiated && (
        <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #2a2a35' }}>
          <div style={{ fontSize: '11px', color: '#9ca3af', marginBottom: '8px' }}>
            Recent Negotiations
          </div>
          <div style={{ fontSize: '10px' }}>
            {negotiationHistory.slice(0, 3).map(entry => (
              <div key={entry.id} style={{ display: 'flex', justifyContent: 'space-between', color: '#6b7280', marginBottom: '4px' }}>
                <span>
                  {entry.type === 'offer' ? 'You offered' : entry.type === 'counter' ? 'Driver offered' : entry.type === 'accept' ? 'Accepted' : 'Declined'}
                </span>
                <span style={{ color: entry.response === 'accepted' ? '#10b981' : '#f57d14' }}>
                  {entry.amount ? `ETB ${entry.amount}` : '-'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}

// ============================================
// PRICE BREAKDOWN COMPONENT
// ============================================

export function PriceBreakdown({ basePrice, surgeMultiplier = 1, discount = 0, finalPrice, showSavings = true }) {
  const surgeAmount = Math.floor(basePrice * (surgeMultiplier - 1))
  const serviceFee = Math.floor(finalPrice * 0.1)
  const driverEarnings = Math.floor(finalPrice * 0.7)
  const savings = showSavings ? Math.floor(basePrice - finalPrice) : 0
  
  return (
    <div style={{
      backgroundColor: '#1a1a23',
      borderRadius: '16px',
      padding: '16px',
      marginBottom: '16px'
    }}>
      <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px' }}>
        Price Breakdown
      </div>
      
      <div style={{ marginBottom: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12px' }}>
          <span style={{ color: '#9ca3af' }}>Base fare</span>
          <span>ETB {basePrice}</span>
        </div>
        
        {surgeMultiplier > 1 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12px' }}>
            <span style={{ color: '#9ca3af' }}>Surge pricing ({(surgeMultiplier - 1) * 100}%)</span>
            <span style={{ color: '#f59e0b' }}>+ ETB {surgeAmount}</span>
          </div>
        )}
        
        {discount > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12px' }}>
            <span style={{ color: '#9ca3af' }}>Discount</span>
            <span style={{ color: '#10b981' }}>- ETB {discount}</span>
          </div>
        )}
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12px' }}>
          <span style={{ color: '#9ca3af' }}>Service fee</span>
          <span>ETB {serviceFee}</span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12px' }}>
          <span style={{ color: '#9ca3af' }}>Driver earnings</span>
          <span>ETB {driverEarnings}</span>
        </div>
      </div>
      
      <div style={{
        borderTop: '1px solid #2a2a35',
        paddingTop: '12px',
        marginTop: '8px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline'
      }}>
        <span style={{ fontWeight: 'bold' }}>Total</span>
        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#f57d14' }}>ETB {finalPrice}</span>
      </div>
      
      {savings > 0 && (
        <div style={{
          marginTop: '8px',
          padding: '8px',
          backgroundColor: '#10b98120',
          borderRadius: '8px',
          textAlign: 'center',
          fontSize: '11px',
          color: '#10b981'
        }}>
          🎉 You saved ETB {savings} with negotiation!
        </div>
      )}
    </div>
  )
}

export default FareNegotiation