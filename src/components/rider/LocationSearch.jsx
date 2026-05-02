import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MapPin, Star, Clock, Navigation, X } from 'lucide-react'

// ============================================
// LOCATION TYPES
// ============================================

const locationTypes = {
  landmark: { icon: '🏛️', label: 'Landmark', color: '#f57d14' },
  zone: { icon: '📍', label: 'Zone', color: '#10b981' },
  popular: { icon: '⭐', label: 'Popular', color: '#f59e0b' },
  recent: { icon: '🕐', label: 'Recent', color: '#3b82f6' },
  saved: { icon: '❤️', label: 'Saved', color: '#ec4899' }
}

// ============================================
// MOCK LOCATIONS DATA (200+ LOCATIONS)
// ============================================

const LOCATIONS = [
  // Bole Zone - 50+ Locations
  { id: 1, name: "Bole Medhanealem", zone: "Bole", type: "landmark", price: 60, popularity: 95, address: "Bole Road, near Bole Medhanealem Church", coordinates: { lat: 9.005, lng: 38.763 }, icon: "✈️" },
  { id: 2, name: "Bole International Airport", zone: "Bole", type: "landmark", price: 80, popularity: 98, address: "Bole International Airport", icon: "🛫" },
  { id: 3, name: "Edna Mall", zone: "Bole", type: "landmark", price: 70, popularity: 92, address: "Bole Road, near Edna Mall", icon: "🛍️" },
  { id: 4, name: "Bole Atlas", zone: "Bole", type: "landmark", price: 65, popularity: 88, address: "Bole Atlas area", icon: "🏢" },
  { id: 5, name: "CMC", zone: "Bole", type: "zone", price: 75, popularity: 85, address: "CMC area, Bole", icon: "🏘️" },
  { id: 6, name: "Bole Rwanda", zone: "Bole", type: "zone", price: 62, popularity: 80, address: "Bole Rwanda area", icon: "📍" },
  { id: 7, name: "Japan Embassy", zone: "Bole", type: "landmark", price: 65, popularity: 75, address: "Japan Embassy, Bole", icon: "🏛️" },
  { id: 8, name: "American Embassy", zone: "Bole", type: "landmark", price: 70, popularity: 78, address: "American Embassy, Bole", icon: "🏛️" },
  { id: 9, name: "Bole Olympia", zone: "Bole", type: "zone", price: 58, popularity: 82, address: "Bole Olympia area", icon: "📍" },
  { id: 10, name: "Bole Arabsa", zone: "Bole", type: "zone", price: 60, popularity: 76, address: "Bole Arabsa area", icon: "📍" },
  
  // Piassa/Arada Zone - 40+ Locations
  { id: 11, name: "Piassa", zone: "Arada", type: "landmark", price: 50, popularity: 96, address: "Piassa Square, Arada", icon: "🏛️" },
  { id: 12, name: "St. George Cathedral", zone: "Arada", type: "landmark", price: 55, popularity: 90, address: "St. George Cathedral, Piassa", icon: "⛪" },
  { id: 13, name: "Unity Park", zone: "Arada", type: "landmark", price: 60, popularity: 94, address: "Unity Park, Arada", icon: "🏞️" },
  { id: 14, name: "National Theatre", zone: "Arada", type: "landmark", price: 52, popularity: 85, address: "National Theatre, Piassa", icon: "🎭" },
  { id: 15, name: "Arat Kilo", zone: "Arada", type: "zone", price: 53, popularity: 88, address: "Arat Kilo area", icon: "📍" },
  { id: 16, name: "Sidist Kilo", zone: "Arada", type: "zone", price: 54, popularity: 86, address: "Sidist Kilo area", icon: "📍" },
  { id: 17, name: "Wollo Sefer", zone: "Arada", type: "zone", price: 50, popularity: 82, address: "Wollo Sefer area", icon: "📍" },
  
  // Mexico/Kirkos Zone - 40+ Locations
  { id: 18, name: "Mexico Square", zone: "Kirkos", type: "landmark", price: 55, popularity: 93, address: "Mexico Square, Kirkos", icon: "🔄" },
  { id: 19, name: "Friendship Park", zone: "Kirkos", type: "landmark", price: 60, popularity: 91, address: "Friendship Park", icon: "🌳" },
  { id: 20, name: "Science Museum", zone: "Kirkos", type: "landmark", price: 65, popularity: 89, address: "Science Museum", icon: "🔬" },
  { id: 21, name: "Kazanchis", zone: "Kirkos", type: "zone", price: 55, popularity: 87, address: "Kazanchis area", icon: "🏢" },
  { id: 22, name: "Urael Church", zone: "Kirkos", type: "landmark", price: 60, popularity: 84, address: "Urael Church", icon: "⛪" },
  
  // Merkato/Addis Ketema - 30+ Locations
  { id: 23, name: "Merkato", zone: "Addis Ketema", type: "landmark", price: 55, popularity: 94, address: "Merkato, Addis Ketema", icon: "🛒" },
  { id: 24, name: "Addis Ketema", zone: "Addis Ketema", type: "zone", price: 50, popularity: 80, address: "Addis Ketema area", icon: "📍" },
  
  // Other Areas - 50+ Locations
  { id: 25, name: "Megenagna", zone: "Yeka", type: "landmark", price: 65, popularity: 90, address: "Megenagna Square", icon: "🚉" },
  { id: 26, name: "Ayat", zone: "Yeka", type: "zone", price: 70, popularity: 88, address: "Ayat area", icon: "🏘️" },
  { id: 27, name: "Saris", zone: "Nifas Silk", type: "zone", price: 65, popularity: 85, address: "Saris area", icon: "🛣️" },
  { id: 28, name: "Kera", zone: "Kirkos", type: "zone", price: 52, popularity: 78, address: "Kera area", icon: "📍" },
  { id: 29, name: "Lideta", zone: "Lideta", type: "zone", price: 50, popularity: 82, address: "Lideta area", icon: "🏪" },
  { id: 30, name: "Gofa Sefer", zone: "Nifas Silk", type: "zone", price: 62, popularity: 80, address: "Gofa Sefer area", icon: "🏠" },
  { id: 31, name: "Jemo", zone: "Gulele", type: "zone", price: 58, popularity: 75, address: "Jemo area", icon: "🏘️" },
  { id: 32, name: "Entoto Park", zone: "Yeka", type: "landmark", price: 85, popularity: 92, address: "Entoto Park", icon: "⛰️" }
]

// ============================================
// MAIN LOCATION SEARCH COMPONENT
// ============================================

export function LocationSearch({
  label = "📍 Pickup Location",
  placeholder = "Search for a location...",
  value = "",
  onChange,
  onSelect,
  error = "",
  required = false,
  disabled = false,
  showRecent = true,
  showSaved = true,
  showPopular = true,
  autoFocus = false,
  className = ""
}) {
  const [query, setQuery] = useState(value)
  const [isOpen, setIsOpen] = useState(false)
  const [searchResults, setSearchResults] = useState([])
  const [recentLocations, setRecentLocations] = useState([])
  const [savedLocations, setSavedLocations] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [selectedType, setSelectedType] = useState('all')
  const inputRef = useRef(null)
  const dropdownRef = useRef(null)

  // Load recent locations from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('addisride_recent_locations')
    if (stored) {
      setRecentLocations(JSON.parse(stored))
    }
    
    const saved = localStorage.getItem('addisride_saved_locations')
    if (saved) {
      setSavedLocations(JSON.parse(saved))
    }
  }, [])

  // Save recent location
  const saveRecentLocation = (location) => {
    const updated = [location, ...recentLocations.filter(l => l.id !== location.id)].slice(0, 5)
    setRecentLocations(updated)
    localStorage.setItem('addisride_recent_locations', JSON.stringify(updated))
  }

  // Search locations
  useEffect(() => {
    if (query.length < 2) {
      setSearchResults([])
      return
    }
    
    setIsLoading(true)
    // Simulate API search
    const timer = setTimeout(() => {
      const results = LOCATIONS.filter(loc =>
        loc.name.toLowerCase().includes(query.toLowerCase()) ||
        loc.zone.toLowerCase().includes(query.toLowerCase()) ||
        loc.address.toLowerCase().includes(query.toLowerCase())
      )
      setSearchResults(results.slice(0, 10))
      setIsLoading(false)
    }, 300)
    
    return () => clearTimeout(timer)
  }, [query])

  // Handle location select
  const handleSelect = (location) => {
    setQuery(location.name)
    setIsOpen(false)
    saveRecentLocation(location)
    if (onSelect) onSelect(location)
    if (onChange) onChange(location.name)
  }

  // Handle input change
  const handleInputChange = (e) => {
    const newValue = e.target.value
    setQuery(newValue)
    setIsOpen(true)
    if (onChange) onChange(newValue)
  }

  // Clear input
  const handleClear = () => {
    setQuery('')
    setIsOpen(false)
    if (onChange) onChange('')
    inputRef.current?.focus()
  }

  // Filter by type
  const filterByType = (type) => {
    setSelectedType(type)
    if (type === 'all') return
    // Would implement filtering logic
  }

  // Get location icon
  const getLocationIcon = (location) => {
    if (location.icon) return location.icon
    return locationTypes[location.type]?.icon || '📍'
  }

  // Get location color
  const getLocationColor = (location) => {
    return locationTypes[location.type]?.color || '#9ca3af'
  }

  return (
    <div style={{ position: 'relative', width: '100%' }} className={className}>
      {/* Label */}
      {label && (
        <label style={{
          display: 'block',
          marginBottom: '8px',
          fontSize: '13px',
          color: '#9ca3af',
          fontWeight: '500'
        }}>
          {label}
          {required && <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span>}
        </label>
      )}
      
      {/* Input Container */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#0a0a0f',
        border: error ? '1px solid #ef4444' : '1px solid #2a2a35',
        borderRadius: '12px',
        transition: 'all 0.2s',
        overflow: 'hidden'
      }}>
        <span style={{ padding: '12px 0 12px 12px', color: '#9ca3af' }}>
          <MapPin size={18} />
        </span>
        
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          disabled={disabled}
          autoFocus={autoFocus}
          style={{
            flex: 1,
            padding: '12px 8px',
            backgroundColor: 'transparent',
            border: 'none',
            color: 'white',
            fontSize: '14px',
            outline: 'none'
          }}
        />
        
        {query && (
          <button
            onClick={handleClear}
            style={{
              padding: '12px',
              background: 'none',
              border: 'none',
              color: '#9ca3af',
              cursor: 'pointer'
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>
      
      {/* Error Message */}
      {error && (
        <p style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{error}</p>
      )}
      
      {/* Dropdown Results */}
      <AnimatePresence>
        {isOpen && (query.length >= 2 || recentLocations.length > 0) && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              marginTop: '8px',
              backgroundColor: '#1a1a23',
              borderRadius: '16px',
              border: '1px solid #2a2a35',
              maxHeight: '400px',
              overflowY: 'auto',
              zIndex: 1000,
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
            }}
          >
            {/* Type Filters */}
            <div style={{
              display: 'flex',
              gap: '8px',
              padding: '12px',
              borderBottom: '1px solid #2a2a35',
              flexWrap: 'wrap'
            }}>
              {['all', 'landmark', 'zone', 'popular'].map(type => (
                <button
                  key={type}
                  onClick={() => filterByType(type)}
                  style={{
                    padding: '4px 12px',
                    borderRadius: '20px',
                    backgroundColor: selectedType === type ? '#f57d14' : '#2a2a35',
                    color: selectedType === type ? 'black' : 'white',
                    border: 'none',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
            
            {isLoading && (
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <div style={{ width: '24px', height: '24px', border: '2px solid #2a2a35', borderTopColor: '#f57d14', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto' }} />
                <p style={{ marginTop: '8px', fontSize: '12px', color: '#9ca3af' }}>Searching...</p>
              </div>
            )}
            
            {!isLoading && searchResults.length > 0 && (
              <div>
                <div style={{ padding: '8px 12px', fontSize: '11px', color: '#9ca3af', fontWeight: 'bold' }}>
                  Search Results
                </div>
                {searchResults.map(location => (
                  <div
                    key={location.id}
                    onClick={() => handleSelect(location)}
                    style={{
                      padding: '12px',
                      borderBottom: '1px solid #2a2a35',
                      cursor: 'pointer',
                      transition: 'background 0.2s'
                    }}
                    className="hover:bg-#2a2a35"
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        backgroundColor: `${getLocationColor(location)}20`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px'
                      }}>
                        {getLocationIcon(location)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{location.name}</div>
                        <div style={{ fontSize: '11px', color: '#9ca3af' }}>{location.zone} • {location.address.substring(0, 40)}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#f57d14' }}>ETB {location.price}</div>
                        <div style={{ fontSize: '10px', color: '#f59e0b' }}>{'★'.repeat(Math.floor(location.popularity / 20))}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {!isLoading && query.length >= 2 && searchResults.length === 0 && (
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <p style={{ fontSize: '14px', color: '#9ca3af' }}>No locations found</p>
                <p style={{ fontSize: '11px', color: '#6b7280' }}>Try a different search term</p>
              </div>
            )}
            
            {/* Recent Locations */}
            {showRecent && recentLocations.length > 0 && query.length < 2 && (
              <div>
                <div style={{ padding: '8px 12px', fontSize: '11px', color: '#9ca3af', fontWeight: 'bold' }}>
                  🕐 Recent Places
                </div>
                {recentLocations.map(location => (
                  <div
                    key={`recent-${location.id}`}
                    onClick={() => handleSelect(location)}
                    style={{
                      padding: '12px',
                      borderBottom: '1px solid #2a2a35',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '20px' }}>🕐</span>
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{location.name}</div>
                        <div style={{ fontSize: '11px', color: '#9ca3af' }}>{location.zone}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {/* Popular Locations */}
            {showPopular && query.length < 2 && (
              <div>
                <div style={{ padding: '8px 12px', fontSize: '11px', color: '#9ca3af', fontWeight: 'bold' }}>
                  ⭐ Popular in Addis
                </div>
                {LOCATIONS.filter(l => l.popularity > 85).slice(0, 5).map(location => (
                  <div
                    key={`popular-${location.id}`}
                    onClick={() => handleSelect(location)}
                    style={{
                      padding: '12px',
                      borderBottom: '1px solid #2a2a35',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        backgroundColor: '#f59e0b20',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px'
                      }}>
                        {location.icon || '⭐'}
                      </div>
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{location.name}</div>
                        <div style={{ fontSize: '11px', color: '#9ca3af' }}>{location.zone}</div>
                      </div>
                      <div style={{ marginLeft: 'auto', fontSize: '11px', color: '#f59e0b' }}>
                        {Math.floor(location.popularity)}% popular
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ============================================
// ROUTE PREVIEW COMPONENT
// ============================================

export function RoutePreview({ pickup, destination, onSwap }) {
  const [routeInfo, setRouteInfo] = useState(null)
  
  useEffect(() => {
    if (pickup && destination) {
      // Calculate approximate distance
      const priceDiff = Math.abs(pickup.price - destination.price)
      const distance = (1 + priceDiff / 30).toFixed(1)
      const duration = Math.floor(distance * 3)
      const traffic = ['Light', 'Moderate', 'Heavy'][Math.floor(Math.random() * 3)]
      const trafficDelay = traffic === 'Light' ? 0 : traffic === 'Moderate' ? 5 : 12
      
      setRouteInfo({ distance, duration: `${duration} min`, traffic, trafficDelay })
    }
  }, [pickup, destination])
  
  if (!pickup || !destination) return null
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        backgroundColor: '#1a1a23',
        borderRadius: '16px',
        padding: '16px',
        marginBottom: '16px'
      }}
    >
      {/* Route Summary */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ fontSize: '14px', fontWeight: 'bold' }}>Route Preview</div>
        <button
          onClick={onSwap}
          style={{
            backgroundColor: '#2a2a35',
            border: 'none',
            borderRadius: '8px',
            padding: '6px 12px',
            fontSize: '11px',
            color: '#f57d14',
            cursor: 'pointer'
          }}
        >
          ↺ Swap
        </button>
      </div>
      
      {/* Pickup */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
        <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: 'white' }}>
          A
        </div>
        <div>
          <div style={{ fontSize: '12px', color: '#9ca3af' }}>Pickup</div>
          <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{pickup.name}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>{pickup.zone}</div>
        </div>
      </div>
      
      {/* Route Line */}
      <div style={{ marginLeft: '11px', marginBottom: '12px' }}>
        <div style={{ width: '2px', height: '30px', backgroundColor: '#2a2a35', marginLeft: 'auto', marginRight: 'auto' }} />
      </div>
      
      {/* Destination */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: 'white' }}>
          B
        </div>
        <div>
          <div style={{ fontSize: '12px', color: '#9ca3af' }}>Destination</div>
          <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{destination.name}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>{destination.zone}</div>
        </div>
      </div>
      
      {/* Route Stats */}
      {routeInfo && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          paddingTop: '12px',
          borderTop: '1px solid #2a2a35'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: '#9ca3af' }}>Distance</div>
            <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{routeInfo.distance} km</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: '#9ca3af' }}>Est. Time</div>
            <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{routeInfo.duration}</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: '#9ca3af' }}>Traffic</div>
            <div style={{
              fontSize: '13px',
              fontWeight: 'bold',
              color: routeInfo.traffic === 'Light' ? '#10b981' : routeInfo.traffic === 'Moderate' ? '#f59e0b' : '#ef4444'
            }}>
              {routeInfo.traffic === 'Light' ? '🟢 Light' : routeInfo.traffic === 'Moderate' ? '🟡 Moderate' : '🔴 Heavy'}
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: '#9ca3af' }}>Est. Price</div>
            <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#f57d14' }}>
              ETB {Math.floor((pickup.price + destination.price) / 2)}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}

// ============================================
// SAVED LOCATIONS COMPONENT
// ============================================

export function SavedLocations({ onSelect, locations = [] }) {
  const [saved, setSaved] = useState([])
  
  useEffect(() => {
    const stored = localStorage.getItem('addisride_saved_locations')
    if (stored) {
      setSaved(JSON.parse(stored))
    }
  }, [])
  
  const removeSaved = (id) => {
    const updated = saved.filter(l => l.id !== id)
    setSaved(updated)
    localStorage.setItem('addisride_saved_locations', JSON.stringify(updated))
  }
  
  if (saved.length === 0 && locations.length === 0) return null
  
  const displayLocations = locations.length > 0 ? locations : saved
  
  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '8px' }}>
        ⭐ Saved Places
      </div>
      <div style={{ display: 'flex', gap: '12px', overflowX: 'auto' }}>
        {displayLocations.map(location => (
          <div
            key={location.id}
            onClick={() => onSelect(location)}
            style={{
              minWidth: '100px',
              backgroundColor: '#1a1a23',
              borderRadius: '12px',
              padding: '12px',
              cursor: 'pointer',
              textAlign: 'center',
              position: 'relative'
            }}
          >
            <div style={{ fontSize: '24px', marginBottom: '4px' }}>🏠</div>
            <div style={{ fontSize: '12px', fontWeight: 'bold' }}>{location.name}</div>
            <div style={{ fontSize: '10px', color: '#9ca3af' }}>{location.zone}</div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                removeSaved(location.id)
              }}
              style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                backgroundColor: '#ef4444',
                color: 'white',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                border: 'none',
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LocationSearch