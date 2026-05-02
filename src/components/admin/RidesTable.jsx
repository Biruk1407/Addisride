import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Eye, Download, MapPin, Clock, User, Car, DollarSign, Calendar } from 'lucide-react'

// ============================================
// RIDES TABLE COMPONENT
// ============================================

export function RidesTable({ rides, onViewRide, onExportRide }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortField, setSortField] = useState('createdAt')
  const [sortDirection, setSortDirection] = useState('desc')
  
  const itemsPerPage = 10

  // Sort rides
  const sortedRides = [...rides].sort((a, b) => {
    let aVal = a[sortField]
    let bVal = b[sortField]
    
    if (sortField === 'createdAt') {
      aVal = new Date(a.createdAt).getTime()
      bVal = new Date(b.createdAt).getTime()
    }
    
    if (sortDirection === 'asc') {
      return aVal > bVal ? 1 : -1
    } else {
      return aVal < bVal ? 1 : -1
    }
  })

  // Filter rides
  const filteredRides = sortedRides.filter(ride => {
    const matchesSearch = ride.riderName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ride.driverName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ride.pickup?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ride.destination?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || ride.status === statusFilter
    
    let matchesDate = true
    if (dateFilter !== 'all') {
      const rideDate = new Date(ride.createdAt)
      const today = new Date()
      const yesterday = new Date(today)
      yesterday.setDate(yesterday.getDate() - 1)
      const weekAgo = new Date(today)
      weekAgo.setDate(weekAgo.getDate() - 7)
      const monthAgo = new Date(today)
      monthAgo.setMonth(monthAgo.getMonth() - 1)
      
      switch(dateFilter) {
        case 'today':
          matchesDate = rideDate.toDateString() === today.toDateString()
          break
        case 'yesterday':
          matchesDate = rideDate.toDateString() === yesterday.toDateString()
          break
        case 'week':
          matchesDate = rideDate >= weekAgo
          break
        case 'month':
          matchesDate = rideDate >= monthAgo
          break
      }
    }
    
    return matchesSearch && matchesStatus && matchesDate
  })

  // Pagination
  const totalPages = Math.ceil(filteredRides.length / itemsPerPage)
  const paginatedRides = filteredRides.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const getStatusBadge = (status) => {
    switch(status) {
      case 'active':
        return { color: '#10b981', bg: '#10b98120', text: 'Active', icon: '🚗' }
      case 'completed':
        return { color: '#10b981', bg: '#10b98120', text: 'Completed', icon: '✅' }
      case 'pending':
        return { color: '#f59e0b', bg: '#f59e0b20', text: 'Pending', icon: '⏳' }
      case 'cancelled':
        return { color: '#ef4444', bg: '#ef444420', text: 'Cancelled', icon: '❌' }
      default:
        return { color: '#9ca3af', bg: '#9ca3af20', text: status, icon: '📌' }
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <span style={{ opacity: 0.3 }}>↕️</span>
    return sortDirection === 'asc' ? <span>↑</span> : <span>↓</span>
  }

  return (
    <div style={{ backgroundColor: '#1a1a23', borderRadius: '20px', padding: '20px' }}>
      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '4px' }}>Ride Monitoring</h3>
        <p style={{ fontSize: '13px', color: '#9ca3af' }}>Track and manage all rides on the platform</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
        <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
          <input
            type="text"
            placeholder="Search by rider, driver, or route..."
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
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="cancelled">Cancelled</option>
        </select>
        
        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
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
          <option value="all">All Time</option>
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
          <option value="week">Last 7 Days</option>
          <option value="month">Last 30 Days</option>
        </select>
        
        <button
          onClick={() => onExportRide?.(filteredRides)}
          style={{
            padding: '10px 20px',
            backgroundColor: '#f57d14',
            border: 'none',
            borderRadius: '12px',
            color: 'black',
            fontWeight: 'bold',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Download size={16} />
          Export
        </button>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2a2a35', color: '#9ca3af', fontSize: '13px' }}>
              <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('id')}>
                ID <SortIcon field="id" />
              </th>
              <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('riderName')}>
                Rider <SortIcon field="riderName" />
              </th>
              <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('driverName')}>
                Driver <SortIcon field="driverName" />
              </th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Route</th>
              <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('price')}>
                Price <SortIcon field="price" />
              </th>
              <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('status')}>
                Status <SortIcon field="status" />
              </th>
              <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('createdAt')}>
                Time <SortIcon field="createdAt" />
              </th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRides.map((ride, index) => {
              const status = getStatusBadge(ride.status)
              
              return (
                <motion.tr
                  key={ride.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  style={{ borderBottom: '1px solid #2a2a35' }}
                >
                  <td style={{ padding: '12px' }}>#{ride.id}</td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: '#3b82f6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        {ride.riderName?.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: '500' }}>{ride.riderName}</div>
                        <div style={{ fontSize: '11px', color: '#9ca3af' }}>{ride.riderPhone || '—'}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: '#f57d14',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        {ride.driverName?.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: '500' }}>{ride.driverName}</div>
                        <div style={{ fontSize: '11px', color: '#9ca3af' }}>⭐ {ride.driverRating || '—'}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px', fontSize: '13px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span>{ride.pickup}</span>
                      <span>→</span>
                      <span>{ride.destination}</span>
                    </div>
                    <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '4px' }}>
                      📏 {ride.distance || '—'} km • ⏱️ {ride.duration || '—'} min
                    </div>
                  </td>
                  <td style={{ padding: '12px', color: '#f57d14', fontWeight: 'bold' }}>
                    ETB {ride.price}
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
                  <td style={{ padding: '12px', fontSize: '12px' }}>
                    {formatDate(ride.createdAt)}
                  </td>
                  <td style={{ padding: '12px' }}>
                    <button
                      onClick={() => onViewRide?.(ride)}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#0a0a0f',
                        border: '1px solid #2a2a35',
                        borderRadius: '8px',
                        color: '#f57d14',
                        cursor: 'pointer',
                        fontSize: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <Eye size={14} />
                      View
                    </button>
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

      {/* Summary Stats */}
      <div style={{
        marginTop: '20px',
        paddingTop: '16px',
        borderTop: '1px solid #2a2a35',
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '12px',
        color: '#9ca3af'
      }}>
        <div>Total Rides: {filteredRides.length}</div>
        <div>
          Active: {filteredRides.filter(r => r.status === 'active').length} | 
          Completed: {filteredRides.filter(r => r.status === 'completed').length} | 
          Cancelled: {filteredRides.filter(r => r.status === 'cancelled').length}
        </div>
      </div>

      {/* Empty State */}
      {filteredRides.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px', color: '#9ca3af' }}>
          <Car size={48} strokeWidth={1} style={{ marginBottom: '16px', opacity: 0.5 }} />
          <p>No rides found matching your criteria</p>
        </div>
      )}
    </div>
  )
}

export default RidesTable