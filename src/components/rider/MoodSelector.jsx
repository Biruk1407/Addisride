import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ============================================
// MOOD OPTIONS
// ============================================

const MOOD_OPTIONS = [
  {
    id: 'quiet',
    icon: '😌',
    label: 'Quiet Ride',
    description: 'Peaceful journey, minimal conversation',
    color: '#3b82f6',
    tags: ['Peaceful', 'Relaxing', 'Silent']
  },
  {
    id: 'talkative',
    icon: '💬',
    label: 'Talkative',
    description: 'Friendly chat with your driver',
    color: '#10b981',
    tags: ['Friendly', 'Social', 'Engaging']
  },
  {
    id: 'music',
    icon: '🎵',
    label: 'Music Vibes',
    description: 'Enjoy curated Ethiopian tunes',
    color: '#ec4899',
    tags: ['Energetic', 'Fun', 'Melodic']
  },
  {
    id: 'entertainment',
    icon: '📺',
    label: 'Entertainment',
    description: 'News, podcasts, or sports',
    color: '#8b5cf6',
    tags: ['Informed', 'Engaged', 'Current']
  },
  {
    id: 'work',
    icon: '💼',
    label: 'Work Mode',
    description: 'Quiet environment for calls/work',
    color: '#f59e0b',
    tags: ['Productive', 'Professional', 'Focused']
  },
  {
    id: 'sightseeing',
    icon: '🏙️',
    label: 'Sightseeing',
    description: 'Learn about Addis landmarks',
    color: '#06b6d4',
    tags: ['Touristy', 'Informative', 'Fun']
  }
]

// ============================================
// MOOD SELECTOR COMPONENT
// ============================================

export function MoodSelector({ value, onChange, className = "" }) {
  const [selectedMood, setSelectedMood] = useState(value || 'quiet')
  const [showDetails, setShowDetails] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  
  const filteredMoods = MOOD_OPTIONS.filter(mood =>
    mood.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mood.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mood.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  )
  
  const handleSelect = (moodId) => {
    setSelectedMood(moodId)
    if (onChange) onChange(moodId)
  }
  
  const selectedMoodData = MOOD_OPTIONS.find(m => m.id === selectedMood)
  
  return (
    <div style={{ marginBottom: '20px' }} className={className}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px'
      }}>
        <div>
          <div style={{ fontSize: '14px', fontWeight: 'bold' }}>🎭 Ride Mood</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Choose your preferred ride experience</div>
        </div>
        <button
          onClick={() => setShowDetails(!showDetails)}
          style={{
            background: 'none',
            border: 'none',
            color: '#9ca3af',
            fontSize: '20px',
            cursor: 'pointer'
          }}
        >
          {showDetails ? '▲' : '▼'}
        </button>
      </div>
      
      {/* Search */}
      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden', marginBottom: '16px' }}
          >
            <input
              type="text"
              placeholder="Search mood or vibe..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                backgroundColor: '#0a0a0f',
                border: '1px solid #2a2a35',
                borderRadius: '12px',
                padding: '10px 12px',
                color: 'white',
                fontSize: '13px'
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Mood Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
        gap: '12px'
      }}>
        {filteredMoods.map((mood) => {
          const isSelected = selectedMood === mood.id
          
          return (
            <motion.button
              key={mood.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSelect(mood.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                padding: '16px 12px',
                backgroundColor: isSelected ? `${mood.color}20` : '#1a1a23',
                border: isSelected ? `2px solid ${mood.color}` : '1px solid #2a2a35',
                borderRadius: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <span style={{ fontSize: '32px' }}>{mood.icon}</span>
              <span style={{
                fontSize: '13px',
                fontWeight: isSelected ? 'bold' : 'normal',
                color: isSelected ? mood.color : 'white'
              }}>
                {mood.label}
              </span>
              {showDetails && (
                <span style={{
                  fontSize: '10px',
                  color: '#9ca3af',
                  textAlign: 'center'
                }}>
                  {mood.description.substring(0, 20)}...
                </span>
              )}
            </motion.button>
          )
        })}
      </div>
      
      {/* Selected Mood Details */}
      {selectedMoodData && showDetails && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            marginTop: '16px',
            padding: '16px',
            backgroundColor: `${selectedMoodData.color}10`,
            borderRadius: '16px',
            border: `1px solid ${selectedMoodData.color}30`
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span style={{ fontSize: '32px' }}>{selectedMoodData.icon}</span>
            <div>
              <div style={{ fontWeight: 'bold' }}>{selectedMoodData.label}</div>
              <div style={{ fontSize: '12px', color: selectedMoodData.color }}>{selectedMoodData.description}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {selectedMoodData.tags.map(tag => (
              <span
                key={tag}
                style={{
                  backgroundColor: `${selectedMoodData.color}20`,
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '10px',
                  color: selectedMoodData.color
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}

// ============================================
// MOOD STATS COMPONENT
// ============================================

export function MoodStats({ rides = [] }) {
  // Calculate mood distribution
  const moodCount = {}
  MOOD_OPTIONS.forEach(mood => { moodCount[mood.id] = 0 })
  
  rides.forEach(ride => {
    if (ride.mood && moodCount[ride.mood] !== undefined) {
      moodCount[ride.mood]++
    }
  })
  
  const totalRides = rides.length
  const topMood = Object.entries(moodCount).sort((a, b) => b[1] - a[1])[0]
  const topMoodData = MOOD_OPTIONS.find(m => m.id === topMood?.[0])
  
  return (
    <div style={{
      backgroundColor: '#1a1a23',
      borderRadius: '16px',
      padding: '16px',
      marginBottom: '16px'
    }}>
      <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px' }}>
        Your Mood Preferences
      </div>
      
      {totalRides > 0 ? (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <span style={{ fontSize: '40px' }}>{topMoodData?.icon || '😌'}</span>
            <div>
              <div style={{ fontSize: '13px', color: '#9ca3af' }}>Most selected mood</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{topMoodData?.label || 'Quiet Ride'}</div>
              <div style={{ fontSize: '11px', color: '#10b981' }}>
                {topMood?.[1]} out of {totalRides} rides
              </div>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
            {MOOD_OPTIONS.slice(0, 4).map(mood => (
              <div key={mood.id} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '20px' }}>{mood.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '10px', color: '#9ca3af' }}>{mood.label}</div>
                  <div style={{
                    height: '4px',
                    backgroundColor: '#2a2a35',
                    borderRadius: '2px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${(moodCount[mood.id] / totalRides) * 100}%`,
                      height: '100%',
                      backgroundColor: mood.color
                    }} />
                  </div>
                </div>
                <span style={{ fontSize: '11px', fontWeight: 'bold', color: mood.color }}>
                  {Math.round((moodCount[mood.id] / totalRides) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p style={{ textAlign: 'center', fontSize: '12px', color: '#9ca3af' }}>
          Complete rides to see your mood preferences
        </p>
      )}
    </div>
  )
}

// ============================================
// MOOD RECOMMENDATION COMPONENT
// ============================================

export function MoodRecommendation({ timeOfDay, weather = 'clear', previousMood }) {
  const getRecommendation = () => {
    const hour = new Date().getHours()
    
    if (hour >= 22 || hour <= 5) {
      return { mood: 'quiet', reason: 'Late night ride - perfect for a peaceful journey', icon: '🌙' }
    }
    if (hour >= 7 && hour <= 9) {
      return { mood: 'work', reason: 'Morning commute - get ready for your day', icon: '☀️' }
    }
    if (hour >= 17 && hour <= 19) {
      return { mood: 'entertainment', reason: 'Evening ride - unwind after work', icon: '🌆' }
    }
    if (weather === 'rainy') {
      return { mood: 'quiet', reason: 'Rainy day - enjoy a calm ride', icon: '🌧️' }
    }
    if (previousMood) {
      return { mood: previousMood, reason: 'Based on your previous preference', icon: '🔄' }
    }
    return { mood: 'music', reason: 'Default recommendation - most popular choice', icon: '🎵' }
  }
  
  const recommendation = getRecommendation()
  const moodData = MOOD_OPTIONS.find(m => m.id === recommendation.mood)
  
  return (
    <div style={{
      backgroundColor: '#1a1a23',
      borderRadius: '16px',
      padding: '12px',
      marginBottom: '16px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    }}>
      <span style={{ fontSize: '32px' }}>{recommendation.icon}</span>
      <div>
        <div style={{ fontSize: '11px', color: '#9ca3af' }}>Recommended for you</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '20px' }}>{moodData?.icon}</span>
          <span style={{ fontSize: '13px', fontWeight: 'bold' }}>{moodData?.label}</span>
        </div>
        <div style={{ fontSize: '10px', color: '#f57d14' }}>{recommendation.reason}</div>
      </div>
    </div>
  )
}

export default MoodSelector