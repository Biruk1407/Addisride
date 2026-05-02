import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Car, Shield, Check, ArrowRight } from 'lucide-react'

// ============================================
// ROLE SELECTOR COMPONENT
// ============================================

export function RoleSelector({ onSelectRole, selectedRole: externalSelectedRole, isLoading = false }) {
  const [selectedRole, setSelectedRole] = useState(externalSelectedRole || null)
  const [hoveredRole, setHoveredRole] = useState(null)

  const roles = [
    {
      id: 'rider',
      name: 'Rider',
      icon: <User size={40} />,
      description: 'Book rides, track drivers, and enjoy safe travel',
      color: '#3b82f6',
      bgGradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
      features: [
        'Book rides instantly',
        'Negotiate fares',
        'Track your driver',
        'Multiple payment options',
        'Ride history',
        'Loyalty points'
      ]
    },
    {
      id: 'driver',
      name: 'Driver',
      icon: <Car size={40} />,
      description: 'Earn money, set your schedule, and be your own boss',
      color: '#f57d14',
      bgGradient: 'linear-gradient(135deg, #f57d14 0%, #d97706 100%)',
      features: [
        'Accept ride requests',
        'Set your availability',
        'Track earnings',
        'View ride history',
        'Rate riders',
        '24/7 support'
      ]
    },
    {
      id: 'admin',
      name: 'Admin',
      icon: <Shield size={40} />,
      description: 'Manage users, monitor rides, and oversee operations',
      color: '#8b5cf6',
      bgGradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      features: [
        'User management',
        'Driver oversight',
        'Ride monitoring',
        'Revenue analytics',
        'System settings',
        'Support tickets'
      ]
    }
  ]

  const handleSelectRole = (roleId) => {
    setSelectedRole(roleId)
    if (onSelectRole) {
      onSelectRole(roleId)
    }
  }

  const handleContinue = () => {
    if (selectedRole && onSelectRole) {
      onSelectRole(selectedRole)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        backgroundColor: '#1a1a23',
        borderRadius: '24px',
        padding: '32px',
        width: '100%',
        maxWidth: '900px'
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>🚖</div>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>Choose Your Role</h1>
        <p style={{ fontSize: '13px', color: '#9ca3af' }}>Select how you want to use AddisRide</p>
      </div>

      {/* Role Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '20px',
        marginBottom: '32px'
      }}>
        {roles.map((role) => {
          const isSelected = selectedRole === role.id
          const isHovered = hoveredRole === role.id
          
          return (
            <motion.div
              key={role.id}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelectRole(role.id)}
              onMouseEnter={() => setHoveredRole(role.id)}
              onMouseLeave={() => setHoveredRole(null)}
              style={{
                padding: '24px',
                backgroundColor: isSelected ? `${role.color}10` : '#0a0a0f',
                border: isSelected ? `2px solid ${role.color}` : '1px solid #2a2a35',
                borderRadius: '20px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Background Glow */}
              {isSelected && (
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: role.bgGradient
                }} />
              )}
              
              {/* Icon */}
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '30px',
                background: isSelected ? role.bgGradient : `${role.color}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
                color: isSelected ? 'white' : role.color
              }}>
                {role.icon}
              </div>
              
              {/* Title */}
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>
                {role.name}
              </h3>
              
              {/* Description */}
              <p style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '16px', lineHeight: 1.4 }}>
                {role.description}
              </p>
              
              {/* Features List */}
              <div style={{ marginTop: '12px' }}>
                {role.features.slice(0, 4).map((feature, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '8px',
                    fontSize: '12px',
                    color: '#9ca3af'
                  }}>
                    <Check size={14} color={role.color} />
                    <span>{feature}</span>
                  </div>
                ))}
                {role.features.length > 4 && (
                  <div style={{ fontSize: '11px', color: '#6b7280', marginTop: '4px' }}>
                    +{role.features.length - 4} more features
                  </div>
                )}
              </div>
              
              {/* Selection Indicator */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    width: '24px',
                    height: '24px',
                    borderRadius: '12px',
                    background: role.bgGradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Check size={14} color="white" />
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Continue Button */}
      <motion.button
        whileHover={{ scale: selectedRole ? 1.02 : 1 }}
        whileTap={{ scale: selectedRole ? 0.98 : 1 }}
        onClick={handleContinue}
        disabled={!selectedRole || isLoading}
        style={{
          width: '100%',
          padding: '16px',
          backgroundColor: selectedRole ? '#f57d14' : '#2a2a35',
          border: 'none',
          borderRadius: '16px',
          color: selectedRole ? 'black' : '#9ca3af',
          fontWeight: 'bold',
          fontSize: '16px',
          cursor: selectedRole && !isLoading ? 'pointer' : 'not-allowed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          transition: 'all 0.2s'
        }}
      >
        {isLoading ? (
          <span>⏳ Processing...</span>
        ) : (
          <>
            Continue
            <ArrowRight size={18} />
          </>
        )}
      </motion.button>

      {/* Note */}
      <p style={{
        textAlign: 'center',
        fontSize: '11px',
        color: '#6b7280',
        marginTop: '16px'
      }}>
        You can change your role later in settings
      </p>
    </motion.div>
  )
}

export default RoleSelector