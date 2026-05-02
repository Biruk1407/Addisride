import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useRide } from '../context/RideContext'

export default function ProfilePage() {
  const navigate = useNavigate()
  const { user, logout, updateUser } = useAuth()
  const { getRideHistory } = useRide()
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(user?.name || '')
  const [phone, setPhone] = useState(user?.phone || '')

  const rideHistory = getRideHistory()
  const totalRides = rideHistory.length
  const totalSpent = rideHistory.reduce((sum, ride) => sum + ride.price, 0)
  const totalSaved = rideHistory.reduce((sum, ride) => sum + (ride.savings || 0), 0)

  const handleSave = () => {
    updateUser({ name, phone })
    setIsEditing(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0a0a0f',
      padding: '20px',
      maxWidth: '500px',
      margin: '0 auto'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#f57d14', fontSize: '24px', cursor: 'pointer' }}>←</button>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>Profile</h1>
        <div style={{ width: 40 }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          backgroundColor: '#1a1a23',
          borderRadius: '24px',
          padding: '24px',
          marginBottom: '20px',
          textAlign: 'center'
        }}
      >
        <img
          src={user?.avatar || 'https://randomuser.me/api/portraits/men/default.jpg'}
          alt={user?.name}
          style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            border: '3px solid #f57d14',
            marginBottom: '16px'
          }}
        />
        
        {isEditing ? (
          <>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              style={{
                width: '100%',
                backgroundColor: '#0a0a0f',
                border: '1px solid #2a2a35',
                borderRadius: '12px',
                padding: '12px',
                color: 'white',
                marginBottom: '12px'
              }}
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              style={{
                width: '100%',
                backgroundColor: '#0a0a0f',
                border: '1px solid #2a2a35',
                borderRadius: '12px',
                padding: '12px',
                color: 'white',
                marginBottom: '12px'
              }}
            />
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handleSave} style={{ flex: 1, backgroundColor: '#f57d14', color: 'black', padding: '10px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>Save</button>
              <button onClick={() => setIsEditing(false)} style={{ flex: 1, backgroundColor: '#2a2a35', color: 'white', padding: '10px', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>Cancel</button>
            </div>
          </>
        ) : (
          <>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '4px' }}>{user?.name}</h2>
            <p style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px' }}>{user?.email}</p>
            <p style={{ fontSize: '12px', color: '#f57d14', marginBottom: '16px' }}>Role: {user?.role}</p>
            <button onClick={() => setIsEditing(true)} style={{ backgroundColor: '#f57d14', color: 'black', padding: '10px', borderRadius: '12px', border: 'none', cursor: 'pointer', width: '100%' }}>Edit Profile</button>
          </>
        )}
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
        <div style={{ backgroundColor: '#1a1a23', borderRadius: '16px', padding: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f57d14' }}>{totalRides}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Total Rides</div>
        </div>
        <div style={{ backgroundColor: '#1a1a23', borderRadius: '16px', padding: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f57d14' }}>ETB {totalSpent}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Total Spent</div>
        </div>
        <div style={{ backgroundColor: '#1a1a23', borderRadius: '16px', padding: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>ETB {totalSaved}</div>
          <div style={{ fontSize: '11px', color: '#9ca3af' }}>Total Saved</div>
        </div>
      </div>

      <button onClick={handleLogout} style={{
        width: '100%',
        backgroundColor: 'transparent',
        border: '1px solid #ef4444',
        color: '#ef4444',
        padding: '14px',
        borderRadius: '12px',
        cursor: 'pointer',
        fontWeight: 'bold'
      }}>
        Logout
      </button>
    </div>
  )
}