import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Eye, Ban, CheckCircle, Mail, Phone, Calendar, DollarSign, Car } from 'lucide-react'

// ============================================
// USERS TABLE COMPONENT
// ============================================

export function UsersTable({ users, onViewUser, onBlockUser, onActivateUser }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortField, setSortField] = useState('joinedDate')
  const [sortDirection, setSortDirection] = useState('desc')
  
  const itemsPerPage = 10

  // Sort users
  const sortedUsers = [...users].sort((a, b) => {
    let aVal = a[sortField]
    let bVal = b[sortField]
    
    if (sortField === 'joinedDate') {
      aVal = new Date(a.joinedDate).getTime()
      bVal = new Date(b.joinedDate).getTime()
    }
    if (sortField === 'totalSpent') {
      aVal = a.totalSpent || 0
      bVal = b.totalSpent || 0
    }
    if (sortField === 'totalRides') {
      aVal = a.totalRides || 0
      bVal = b.totalRides || 0
    }
    
    if (sortDirection === 'asc') {
      return aVal > bVal ? 1 : -1
    } else {
      return aVal < bVal ? 1 : -1
    }
  })

  // Filter users
  const filteredUsers = sortedUsers.filter(user => {
    const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.phone?.includes(searchTerm)
    
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter
    
    return matchesSearch && matchesRole && matchesStatus
  })

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage)
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const getRoleBadge = (role) => {
    switch(role) {
      case 'rider':
        return { color: '#3b82f6', bg: '#3b82f620', text: 'Rider', icon: '👤' }
      case 'driver':
        return { color: '#f57d14', bg: '#f57d1420', text: 'Driver', icon: '🚗' }
      case 'admin':
        return { color: '#8b5cf6', bg: '#8b5cf620', text: 'Admin', icon: '🛡️' }
      default:
        return { color: '#9ca3af', bg: '#9ca3af20', text: role, icon: '📌' }
    }
  }

  const getStatusBadge = (status) => {
    switch(status) {
      case 'active':
        return { color: '#10b981', bg: '#10b98120', text: 'Active', icon: '🟢' }
      case 'inactive':
        return { color: '#6b7280', bg: '#6b728020', text: 'Inactive', icon: '⚫' }
      case 'blocked':
        return { color: '#ef4444', bg: '#ef444420', text: 'Blocked', icon: '🔴' }
      default:
        return { color: '#9ca3af', bg: '#9ca3af20', text: status, icon: '📌' }
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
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

  // Calculate summary statistics
  const totalUsers = filteredUsers.length
  const activeUsers = filteredUsers.filter(u => u.status === 'active').length
  const riders = filteredUsers.filter(u => u.role === 'rider').length
  const drivers = filteredUsers.filter(u => u.role === 'driver').length
  const totalSpent = filteredUsers.reduce((sum, u) => sum + (u.totalSpent || 0), 0)
  const totalRides = filteredUsers.reduce((sum, u) => sum + (u.totalRides || 0), 0)

  return (
    <div style={{ backgroundColor: '#1a1a23', borderRadius: '20px', padding: '20px' }}>
      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '4px' }}>User Management</h3>
        <p style={{ fontSize: '13px', color: '#9ca3af' }}>Manage all registered users on the platform</p>
      </div>

      {/* Summary Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: '12px',
        marginBottom: '20px',
        padding: '16px',
        backgroundColor: '#0a0a0f',
        borderRadius: '16px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f57d14' }}>{totalUsers}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Total Users</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>{activeUsers}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Active</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>{riders}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Riders</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f57d14' }}>{drivers}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Drivers</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>{totalRides}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Total Rides</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f57d14' }}>ETB {totalSpent.toLocaleString()}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Total Spent</div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
        <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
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
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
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
          <option value="all">All Roles</option>
          <option value="rider">Riders</option>
          <option value="driver">Drivers</option>
          <option value="admin">Admins</option>
        </select>
        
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
          <option value="inactive">Inactive</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2a2a35', color: '#9ca3af', fontSize: '13px' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>User</th>
              <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('role')}>
                Role <SortIcon field="role" />
              </th>
              <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('totalRides')}>
                Rides <SortIcon field="totalRides" />
              </th>
              <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('totalSpent')}>
                Spent <SortIcon field="totalSpent" />
              </th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('joinedDate')}>
                Joined <SortIcon field="joinedDate" />
              </th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedUsers.map((user, index) => {
              const role = getRoleBadge(user.role)
              const status = getStatusBadge(user.status)
              
              return (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  style={{ borderBottom: '1px solid #2a2a35' }}
                >
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img
                        src={user.avatar}
                        alt={user.name}
                        style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ fontWeight: 'bold' }}>{user.name}</div>
                        <div style={{ fontSize: '11px', color: '#9ca3af' }}>{user.email}</div>
                        <div style={{ fontSize: '10px', color: '#6b7280', marginTop: '2px' }}>{user.phone}</div>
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
                      backgroundColor: role.bg,
                      color: role.color,
                      fontSize: '12px'
                    }}>
                      <span>{role.icon}</span>
                      {role.text}
                    </span>
                   </td>
                  <td style={{ padding: '12px' }}>{user.totalRides || 0}</td>
                  <td style={{ padding: '12px', color: '#f57d14', fontWeight: 'bold' }}>
                    ETB {(user.totalSpent || 0).toLocaleString()}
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
                    {formatDate(user.joinedDate)}
                   </td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => onViewUser?.(user)}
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
                      {user.status === 'active' ? (
                        <button
                          onClick={() => onBlockUser?.(user)}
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
                          Block
                        </button>
                      ) : user.status === 'blocked' ? (
                        <button
                          onClick={() => onActivateUser?.(user)}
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
                      ) : null}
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
      {filteredUsers.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px', color: '#9ca3af' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>👤</div>
          <p>No users found matching your criteria</p>
        </div>
      )}
    </div>
  )
}

export default UsersTable