import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, MoreVertical, Eye, Ban, CheckCircle, Star, Car, Phone, Mail, MapPin } from 'lucide-react'

// ============================================
// DRIVERS TABLE COMPONENT
// ============================================

export function DriversTable({ drivers, onViewDriver, onSuspendDriver, onActivateDriver }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [ratingFilter, setRatingFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedDriver, setSelectedDriver] = useState(null)
  const [showActionMenu, setShowActionMenu] = useState(null)
  
  const itemsPerPage = 10

  // Filter drivers
  const filteredDrivers = drivers.filter(driver => {
    const matchesSearch = driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          driver.phone.includes(searchTerm) ||
                          driver.carModel.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || driver.status === statusFilter
    const matchesRating = ratingFilter === 'all' || 
                          (ratingFilter === 'high' && driver.rating >= 4.5) ||
                          (ratingFilter === 'medium' && driver.rating >= 3.5 && driver.rating < 4.5) ||
                          (ratingFilter === 'low' && driver.rating < 3.5)
    
    return matchesSearch && matchesStatus && matchesRating
  })

  // Pagination
  const totalPages = Math.ceil(filteredDrivers.length / itemsPerPage)
  const paginatedDrivers = filteredDrivers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const getStatusBadge = (status) => {
    switch(status) {
      case 'online':
        return { color: '#10b981', bg: '#10b98120', text: 'Online', icon: '🟢' }
      case 'offline':
        return { color: '#6b7280', bg: '#6b728020', text: 'Offline', icon: '⚫' }
      case 'busy':
        return { color: '#f59e0b', bg: '#f59e0b20', text: 'On Trip', icon: '🚗' }
      default:
        return { color: '#9ca3af', bg: '#9ca3af20', text: 'Unknown', icon: '❓' }
    }
  }

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return '#10b981'
    if (rating >= 3.5) return '#f59e0b'
    return '#ef4444'
  }

  return (
    <div style={{ backgroundColor: '#1a1a23', borderRadius: '20px', padding: '20px' }}>
      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '4px' }}>Driver Management</h3>
        <p style={{ fontSize: '13px', color: '#9ca3af' }}>Manage all registered drivers</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
        <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
          <input
            type="text"
            placeholder="Search by name, phone, or car..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 12px 10px 40px',
              backgroundColor: '#0a0a0f',
              border: '1px solid #2a2a35',
              borderRadius: '12px',
              color: 'white',
              fontSize: '14px'
            }}
          />
        </div>
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            padding: '10px 16px',
            backgroundColor: '#0a0a0f',
            border: '1px solid #2a2a35',
            borderRadius: '12px',
            color: 'white',
            fontSize: '14px',
            cursor: 'pointer'
          }}
        >
          <option value="all">All Status</option>
          <option value="online">Online</option>
          <option value="offline">Offline</option>
          <option value="busy">On Trip</option>
        </select>
        
        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
          style={{
            padding: '10px 16px',
            backgroundColor: '#0a0a0f',
            border: '1px solid #2a2a35',
            borderRadius: '12px',
            color: 'white',
            fontSize: '14px',
            cursor: 'pointer'
          }}
        >
          <option value="all">All Ratings</option>
          <option value="high">High (4.5+ ★)</option>
          <option value="medium">Medium (3.5-4.5 ★)</option>
          <option value="low">Low (below 3.5 ★)</option>
        </select>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2a2a35', color: '#9ca3af', fontSize: '13px' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>Driver</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Rating</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Vehicle</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Rides</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Earnings</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedDrivers.map((driver, index) => {
              const status = getStatusBadge(driver.status)
              const ratingColor = getRatingColor(driver.rating)
              
              return (
                <motion.tr
                  key={driver.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  style={{ borderBottom: '1px solid #2a2a35' }}
                >
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img
                        src={driver.photo}
                        alt={driver.name}
                        style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ fontWeight: 'bold' }}>{driver.name}</div>
                        <div style={{ fontSize: '11px', color: '#9ca3af' }}>{driver.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 8px',
                      borderRadius: '20px',
                      backgroundColor: status.bg,
                      color: status.color,
                      fontSize: '12px'
                    }}>
                      <span>{status.icon}</span>
                      {status.text}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <span style={{ color: ratingColor, fontWeight: 'bold' }}>
                      ⭐ {driver.rating}
                    </span>
                  </td>
                  <td style={{ padding: '12px', fontSize: '13px' }}>
                    {driver.carModel}
                  </td>
                  <td style={{ padding: '12px' }}>{driver.totalRides.toLocaleString()}</td>
                  <td style={{ padding: '12px', color: '#f57d14', fontWeight: 'bold' }}>
                    ETB {driver.earnings.lifetime.toLocaleString()}
                  </td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => onViewDriver?.(driver)}
                        style={{
                          padding: '6px 12px',
                          backgroundColor: '#0a0a0f',
                          border: '1px solid #2a2a35',
                          borderRadius: '8px',
                          color: '#f57d14',
                          cursor: 'pointer',
                          fontSize: '12px'
                        }}
                      >
                        View
                      </button>
                      {driver.status === 'active' ? (
                        <button
                          onClick={() => onSuspendDriver?.(driver)}
                          style={{
                            padding: '6px 12px',
                            backgroundColor: '#ef444410',
                            border: '1px solid #ef4444',
                            borderRadius: '8px',
                            color: '#ef4444',
                            cursor: 'pointer',
                            fontSize: '12px'
                          }}
                        >
                          Suspend
                        </button>
                      ) : (
                        <button
                          onClick={() => onActivateDriver?.(driver)}
                          style={{
                            padding: '6px 12px',
                            backgroundColor: '#10b98110',
                            border: '1px solid #10b981',
                            borderRadius: '8px',
                            color: '#10b981',
                            cursor: 'pointer',
                            fontSize: '12px'
                          }}
                        >
                          Activate
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '20px' }}>
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            style={{
              padding: '8px 12px',
              backgroundColor: '#0a0a0f',
              border: '1px solid #2a2a35',
              borderRadius: '8px',
              color: currentPage === 1 ? '#6b7280' : '#f57d14',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
            }}
          >
            Previous
          </button>
          <span style={{ padding: '8px 12px', color: '#9ca3af' }}>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            style={{
              padding: '8px 12px',
              backgroundColor: '#0a0a0f',
              border: '1px solid #2a2a35',
              borderRadius: '8px',
              color: currentPage === totalPages ? '#6b7280' : '#f57d14',
              cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
            }}
          >
            Next
          </button>
        </div>
      )}

      {/* Empty State */}
      {filteredDrivers.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px', color: '#9ca3af' }}>
          <Car size={48} strokeWidth={1} style={{ marginBottom: '16px', opacity: 0.5 }} />
          <p>No drivers found matching your criteria</p>
        </div>
      )}
    </div>
  )
}

export default DriversTable