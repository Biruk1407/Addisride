import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ============================================
// STYLES
// ============================================

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#0a0a0f',
    color: 'white',
    padding: '20px',
    paddingBottom: '40px',
    maxWidth: '500px',
    margin: '0 auto',
    position: 'relative',
    overflow: 'hidden'
  },
  confettiContainer: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
    zIndex: 10,
    overflow: 'hidden'
  },
  confettiPiece: {
    position: 'absolute',
    width: '10px',
    height: '10px',
    borderRadius: '2px'
  },
  successHeader: {
    textAlign: 'center',
    marginBottom: '24px',
    paddingTop: '20px'
  },
  checkmarkCircle: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    backgroundColor: '#10b981',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px',
    boxShadow: '0 0 30px rgba(16,185,129,0.4)'
  },
  successTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#10b981',
    marginBottom: '4px'
  },
  successSubtitle: {
    fontSize: '14px',
    color: '#9ca3af'
  },
  summaryCard: {
    backgroundColor: '#1a1a23',
    borderRadius: '24px',
    padding: '24px',
    marginBottom: '20px',
    border: '1px solid rgba(245,125,20,0.2)',
    position: 'relative',
    overflow: 'hidden'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '12px',
    fontSize: '14px'
  },
  summaryAmount: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#f57d14',
    textAlign: 'center',
    marginTop: '8px',
    marginBottom: '16px'
  },
  driverSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '20px',
    paddingBottom: '20px',
    borderBottom: '1px solid #2a2a35'
  },
  driverPhoto: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #f57d14'
  },
  driverInfo: {
    flex: 1
  },
  driverName: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '4px'
  },
  driverRating: {
    fontSize: '13px',
    color: '#fbbf24',
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
  },
  ratingSection: {
    backgroundColor: '#1a1a23',
    borderRadius: '20px',
    padding: '20px',
    marginBottom: '20px',
    textAlign: 'center'
  },
  ratingTitle: {
    fontSize: '14px',
    color: '#9ca3af',
    marginBottom: '12px'
  },
  starsContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '16px'
  },
  starButton: {
    background: 'none',
    border: 'none',
    fontSize: '32px',
    cursor: 'pointer',
    transition: 'transform 0.2s',
    color: '#4a4a5a'
  },
  starActive: {
    color: '#fbbf24'
  },
  tagsContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    flexWrap: 'wrap',
    marginTop: '16px'
  },
  tag: {
    backgroundColor: '#0a0a0f',
    border: '1px solid #2a2a35',
    borderRadius: '40px',
    padding: '8px 16px',
    fontSize: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  tagSelected: {
    backgroundColor: '#f57d14',
    borderColor: '#f57d14',
    color: 'black'
  },
  commentInput: {
    width: '100%',
    backgroundColor: '#0a0a0f',
    border: '1px solid #2a2a35',
    borderRadius: '16px',
    padding: '12px',
    color: 'white',
    fontSize: '14px',
    marginTop: '16px',
    resize: 'none'
  },
  insightsCard: {
    backgroundColor: '#1a1a23',
    borderRadius: '20px',
    padding: '20px',
    marginBottom: '20px'
  },
  insightItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '12px'
  },
  loyaltyCard: {
    background: 'linear-gradient(135deg, #f57d1420 0%, #d9770620 100%)',
    borderRadius: '20px',
    padding: '20px',
    marginBottom: '20px',
    textAlign: 'center',
    border: '1px solid rgba(245,125,20,0.3)'
  },
  pointsAmount: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#f57d14',
    marginBottom: '8px'
  },
  progressBar: {
    height: '8px',
    backgroundColor: '#2a2a35',
    borderRadius: '4px',
    overflow: 'hidden',
    marginTop: '12px'
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#f57d14',
    borderRadius: '4px',
    transition: 'width 0.5s ease'
  },
  receiptButton: {
    backgroundColor: '#1a1a23',
    border: '1px solid #2a2a35',
    borderRadius: '16px',
    padding: '14px',
    color: '#f57d14',
    fontSize: '14px',
    cursor: 'pointer',
    width: '100%',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  },
  actionButton: {
    width: '100%',
    backgroundColor: '#f57d14',
    color: 'black',
    fontWeight: 'bold',
    fontSize: '16px',
    padding: '16px',
    borderRadius: '16px',
    border: 'none',
    cursor: 'pointer',
    marginBottom: '12px'
  },
  secondaryButton: {
    width: '100%',
    backgroundColor: 'transparent',
    border: '1px solid #2a2a35',
    borderRadius: '16px',
    padding: '16px',
    color: 'white',
    fontSize: '16px',
    cursor: 'pointer'
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.95)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  modalContent: {
    backgroundColor: '#1a1a23',
    borderRadius: '24px',
    padding: '24px',
    textAlign: 'center',
    maxWidth: '300px',
    width: '90%'
  }
}

// ============================================
// CONFETTI COMPONENT
// ============================================

function Confetti() {
  const [pieces, setPieces] = useState([])

  useEffect(() => {
    const colors = ['#f57d14', '#10b981', '#fbbf24', '#ef4444', '#3b82f6', '#8b5cf6']
    const newPieces = []
    for (let i = 0; i < 100; i++) {
      newPieces.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 1 + Math.random() * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 8 + Math.random() * 12
      })
    }
    setPieces(newPieces)
  }, [])

  return (
    <div style={styles.confettiContainer}>
      {pieces.map(piece => (
        <motion.div
          key={piece.id}
          initial={{ y: -20, x: `${piece.left}%`, opacity: 1, rotate: 0 }}
          animate={{ y: '100vh', opacity: 0, rotate: 360 }}
          transition={{ duration: piece.duration, delay: piece.delay, ease: 'easeOut' }}
          style={{
            ...styles.confettiPiece,
            left: `${piece.left}%`,
            backgroundColor: piece.color,
            width: piece.size,
            height: piece.size,
            position: 'absolute',
            top: -20
          }}
        />
      ))}
    </div>
  )
}

// ============================================
// RECEIPT MODAL
// ============================================

function ReceiptModal({ paymentData, onClose, onDownload }) {
  const handleDownload = () => {
    const html = `
      <!DOCTYPE html>
      <html>
      <head><title>AddisRide Receipt</title>
      <style>
        body { font-family: Arial; padding: 40px; background: #0a0a0f; color: white; }
        .receipt { max-width: 400px; margin: 0 auto; background: #1a1a23; border-radius: 20px; padding: 30px; }
        .header { text-align: center; border-bottom: 1px solid #333; padding-bottom: 20px; }
        .logo { font-size: 40px; }
        .title { font-size: 20px; color: #f57d14; font-weight: bold; }
        .row { display: flex; justify-content: space-between; margin-bottom: 12px; }
        .total { border-top: 1px solid #333; padding-top: 15px; margin-top: 15px; font-size: 18px; font-weight: bold; color: #f57d14; }
        .footer { text-align: center; margin-top: 30px; font-size: 11px; color: #666; }
      </style>
      </head>
      <body>
      <div class="receipt">
        <div class="header"><div class="logo">🚖</div><div class="title">AddisRide</div><div>Smart Taxi Booking</div></div>
        <div class="row"><span>Receipt No:</span><strong>${paymentData.receiptNo}</strong></div>
        <div class="row"><span>Date:</span><strong>${paymentData.date}</strong></div>
        <div class="row"><span>Time:</span><strong>${paymentData.time}</strong></div>
        <div class="row"><span>From:</span><strong>${paymentData.pickup}</strong></div>
        <div class="row"><span>To:</span><strong>${paymentData.destination}</strong></div>
        <div class="row"><span>Driver:</span><strong>${paymentData.driverName}</strong></div>
        <div class="row"><span>Payment:</span><strong>${paymentData.method}</strong></div>
        <div class="total">Total Paid: ETB ${paymentData.amount}</div>
        <div class="footer">Thank you for riding with AddisRide!<br>❤️ Made for Addis Ababa</div>
      </div>
      </body>
      </html>
    `
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `AddisRide_Receipt_${paymentData.receiptNo}.html`
    a.click()
    URL.revokeObjectURL(url)
    onDownload()
  }

  return (
    <div style={styles.modal} onClick={onClose}>
      <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>📄</div>
        <h3 style={{ marginBottom: '8px' }}>Receipt Ready</h3>
        <p style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '16px' }}>Download your ride receipt</p>
        <button onClick={handleDownload} style={styles.actionButton}>📥 Download PDF</button>
        <button onClick={onClose} style={styles.secondaryButton}>Close</button>
      </div>
    </div>
  )
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function TripSummaryPage() {
  const [showConfetti, setShowConfetti] = useState(true)
  const [rating, setRating] = useState(0)
  const [selectedTags, setSelectedTags] = useState([])
  const [comment, setComment] = useState('')
  const [showReceipt, setShowReceipt] = useState(false)
  const [pointsProgress, setPointsProgress] = useState(0)

  // Trip data (in real app, this would come from props/state)
  const tripData = {
    pickup: "Bole Medhanealem",
    destination: "Piassa",
    distance: "3.2 km",
    duration: "9 min",
    amount: 120,
    originalAmount: 150,
    savings: 30,
    driver: {
      name: "Abebe Tilahun",
      photo: "https://randomuser.me/api/portraits/men/1.jpg",
      rating: 4.8,
      carModel: "Toyota Corolla",
      carColor: "Silver",
      plateNumber: "AA-1234"
    },
    paymentMethod: "CBE",
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    time: new Date().toLocaleTimeString(),
    receiptNo: `AR-${Math.random().toString(36).substr(2, 8).toUpperCase()}`
  }

  const pointsEarned = Math.floor(tripData.amount / 10)
  const totalPoints = 60
  const nextRewardPoints = 100

  useEffect(() => {
    // Hide confetti after 4 seconds
    const timer = setTimeout(() => setShowConfetti(false), 4000)
    // Animate progress bar
    setTimeout(() => setPointsProgress((totalPoints / nextRewardPoints) * 100), 500)
    return () => clearTimeout(timer)
  }, [])

  const handleRating = (value) => {
    setRating(value)
  }

  const handleTagToggle = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  const handleSubmitFeedback = () => {
    alert(`Thank you for your feedback! ⭐ ${rating} stars\nTags: ${selectedTags.join(', ')}\nComment: ${comment || 'No comment'}`)
  }

  const tags = ['Friendly 😊', 'Clean 🚗', 'Fast ⚡', 'Safe 🛡️', 'Smooth 🎯']

  const insights = [
    { icon: '⏱️', text: `You saved ${tripData.savings} ETB with negotiation!` },
    { icon: '🚦', text: 'Traffic was moderate today - good timing!' },
    { icon: '📏', text: `You traveled ${tripData.distance} in ${tripData.duration}` },
    { icon: '🎯', text: 'Matched with a top-rated driver!' }
  ]

  const paymentData = {
    receiptNo: tripData.receiptNo,
    date: tripData.date,
    time: tripData.time,
    pickup: tripData.pickup,
    destination: tripData.destination,
    driverName: tripData.driver.name,
    method: tripData.paymentMethod,
    amount: tripData.amount
  }

  return (
    <div style={styles.container}>
      
      {/* Confetti Animation */}
      {showConfetti && <Confetti />}

      {/* Success Header */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
        style={styles.successHeader}
      >
        <div style={styles.checkmarkCircle}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.4 }}
            style={{ fontSize: '40px' }}
          >
            ✓
          </motion.div>
        </div>
        <div style={styles.successTitle}>🎉 Ride Completed!</div>
        <div style={styles.successSubtitle}>Thank you for riding with AddisRide</div>
      </motion.div>

      {/* Summary Card */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={styles.summaryCard}
      >
        <div style={styles.summaryRow}>
          <span style={{ color: '#9ca3af' }}>From:</span>
          <span style={{ fontWeight: 'bold' }}>{tripData.pickup}</span>
        </div>
        <div style={styles.summaryRow}>
          <span style={{ color: '#9ca3af' }}>To:</span>
          <span style={{ fontWeight: 'bold' }}>{tripData.destination}</span>
        </div>
        <div style={styles.summaryRow}>
          <span style={{ color: '#9ca3af' }}>Distance:</span>
          <span>{tripData.distance}</span>
        </div>
        <div style={styles.summaryRow}>
          <span style={{ color: '#9ca3af' }}>Duration:</span>
          <span>{tripData.duration}</span>
        </div>
        <div style={styles.summaryAmount}>ETB {tripData.amount}</div>
        {tripData.savings > 0 && (
          <div style={{ textAlign: 'center', color: '#10b981', fontSize: '13px', marginTop: '8px' }}>
            🎉 You saved ETB {tripData.savings} with negotiation!
          </div>
        )}
      </motion.div>

      {/* Driver Recap */}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={styles.driverSection}
      >
        <img src={tripData.driver.photo} alt={tripData.driver.name} style={styles.driverPhoto} />
        <div style={styles.driverInfo}>
          <div style={styles.driverName}>{tripData.driver.name}</div>
          <div style={styles.driverRating}>
            <span>⭐</span> {tripData.driver.rating} • {tripData.driver.carModel} ({tripData.driver.carColor})
          </div>
          <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '4px' }}>
            {tripData.driver.plateNumber}
          </div>
        </div>
      </motion.div>

      {/* Rating Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={styles.ratingSection}
      >
        <div style={styles.ratingTitle}>How was your ride with {tripData.driver.name}?</div>
        <div style={styles.starsContainer}>
          {[1, 2, 3, 4, 5].map(star => (
            <motion.button
              key={star}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleRating(star)}
              style={{
                ...styles.starButton,
                ...(rating >= star ? styles.starActive : {})
              }}
            >
              ★
            </motion.button>
          ))}
        </div>
        
        {/* Quick Tags */}
        <div style={styles.tagsContainer}>
          {tags.map(tag => (
            <motion.button
              key={tag}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleTagToggle(tag)}
              style={{
                ...styles.tag,
                ...(selectedTags.includes(tag) ? styles.tagSelected : {})
              }}
            >
              {tag}
            </motion.button>
          ))}
        </div>

        {/* Comment Box */}
        <textarea
          placeholder="Leave a comment about your ride..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          style={styles.commentInput}
          rows="3"
        />

        {/* Submit Feedback Button */}
        {(rating > 0 || selectedTags.length > 0 || comment) && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleSubmitFeedback}
            style={{ ...styles.receiptButton, backgroundColor: '#f57d14', color: 'black', border: 'none', marginTop: '16px' }}
          >
            📝 Submit Feedback
          </motion.button>
        )}
      </motion.div>

      {/* Trip Insights */}
      <motion.div
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        style={styles.insightsCard}
      >
        <div style={{ fontSize: '14px', color: '#9ca3af', marginBottom: '12px' }}>📊 Trip Insights</div>
        {insights.map((insight, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + idx * 0.1 }}
            style={styles.insightItem}
          >
            <span style={{ fontSize: '20px' }}>{insight.icon}</span>
            <span style={{ fontSize: '13px' }}>{insight.text}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Loyalty Points */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8 }}
        style={styles.loyaltyCard}
      >
        <div style={{ fontSize: '32px' }}>⭐</div>
        <div style={styles.pointsAmount}>+{pointsEarned} Points Earned!</div>
        <div style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '12px' }}>
          You now have {totalPoints} points • {nextRewardPoints - totalPoints} points to next reward
        </div>
        <div style={styles.progressBar}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pointsProgress}%` }}
            transition={{ duration: 0.8 }}
            style={styles.progressFill}
          />
        </div>
        <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '8px' }}>
          🎁 Next reward: ETB 20 off your next ride!
        </div>
      </motion.div>

      {/* Receipt Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        onClick={() => setShowReceipt(true)}
        style={styles.receiptButton}
      >
        📄 View & Download Receipt
      </motion.button>

      {/* Action Buttons */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        onClick={() => window.location.href = '/booking'}
        style={styles.actionButton}
      >
        🚖 Book Another Ride
      </motion.button>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        onClick={() => window.location.href = '/'}
        style={styles.secondaryButton}
      >
        🏠 Back to Home
      </motion.button>

      {/* Receipt Modal */}
      <AnimatePresence>
        {showReceipt && (
          <ReceiptModal
            paymentData={paymentData}
            onClose={() => setShowReceipt(false)}
            onDownload={() => {}}
          />
        )}
      </AnimatePresence>
    </div>
  )
}