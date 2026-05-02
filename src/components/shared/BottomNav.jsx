import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { 
  Home, Car, History, User, Settings, Bell, Wallet, 
  MapPin, Clock, Star, Award, Menu, X, ChevronUp
} from 'lucide-react'

// ============================================
// BOTTOM NAVIGATION COMPONENT
// ============================================

export function BottomNav({ userRole = 'rider', onNavigate, className = '' }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState('home')
  const [showMenu, setShowMenu] = useState(false)
  
  // Navigation items based on user role
  const navItems = {
    rider: [
      { id: 'home', label: 'Home', icon: <Home size={22} />, path: '/' },
      { id: 'booking', label: 'Ride', icon: <Car size={22} />, path: '/booking' },
      { id: 'history', label: 'History', icon: <History size={22} />, path: '/ride-history' },
      { id: 'profile', label: 'Profile', icon: <User size={22} />, path: '/profile' }
    ],
    driver: [
      { id: 'home', label: 'Home', icon: <Home size={22} />, path: '/driver-dashboard' },
      { id: 'earnings', label: 'Earnings', icon: <Wallet size={22} />, path: '/driver-dashboard?tab=earnings' },
      { id: 'stats', label: 'Stats', icon: <Award size={22} />, path: '/driver-dashboard?tab=stats' },
      { id: 'profile', label: 'Profile', icon: <User size={22} />, path: '/profile' }
    ],
    admin: [
      { id: 'dashboard', label: 'Dashboard', icon: <Home size={22} />, path: '/admin-dashboard' },
      { id: 'drivers', label: 'Drivers', icon: <Car size={22} />, path: '/admin-dashboard?tab=drivers' },
      { id: 'users', label: 'Users', icon: <User size={22} />, path: '/admin-dashboard?tab=users' },
      { id: 'analytics', label: 'Analytics', icon: <Award size={22} />, path: '/admin-dashboard?tab=analytics' }
    ]
  }
  
  const items = navItems[userRole] || navItems.rider
  
  // Update active tab based on current path
  useEffect(() => {
    const currentPath = location.pathname
    const currentItem = items.find(item => currentPath.includes(item.path.split('?')[0]))
    if (currentItem) {
      setActiveTab(currentItem.id)
    }
  }, [location.pathname, items])
  
  const handleNavigation = (item) => {
    setActiveTab(item.id)
    if (onNavigate) onNavigate(item)
    navigate(item.path)
    setIsExpanded(false)
  }
  
  const menuItems = [
    { icon: <Bell size={18} />, label: 'Notifications', badge: 3, action: () => alert('Notifications') },
    { icon: <Settings size={18} />, label: 'Settings', action: () => alert('Settings') },
    { icon: <MapPin size={18} />, label: 'Saved Places', action: () => alert('Saved Places') },
    { icon: <Clock size={18} />, label: 'Recent Rides', action: () => alert('Recent Rides') },
    { icon: <Star size={18} />, label: 'Rate Us', action: () => alert('Rate Us') }
  ]
  
  return (
    <>
      {/* Expandable Menu Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowMenu(!showMenu)}
        style={{
          position: 'fixed',
          bottom: '80px',
          right: '20px',
          width: '50px',
          height: '50px',
          borderRadius: '25px',
          backgroundColor: '#f57d14',
          border: 'none',
          color: 'black',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 200,
          boxShadow: '0 4px 12px rgba(245,125,20,0.4)'
        }}
      >
        {showMenu ? <X size={24} /> : <Menu size={24} />}
      </motion.button>
      
      {/* Menu Panel */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            style={{
              position: 'fixed',
              bottom: '140px',
              right: '20px',
              backgroundColor: '#1a1a23',
              borderRadius: '20px',
              padding: '12px',
              minWidth: '180px',
              zIndex: 199,
              border: '1px solid #2a2a35',
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
            }}
          >
            {menuItems.map((item, index) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={item.action}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#9ca3af',
                  cursor: 'pointer',
                  borderRadius: '12px',
                  transition: 'all 0.2s',
                  position: 'relative'
                }}
                className="hover:bg-#2a2a35"
              >
                {item.icon}
                <span style={{ flex: 1, textAlign: 'left', fontSize: '13px' }}>{item.label}</span>
                {item.badge && (
                  <span style={{
                    backgroundColor: '#ef4444',
                    color: 'white',
                    borderRadius: '10px',
                    padding: '2px 6px',
                    fontSize: '10px'
                  }}>
                    {item.badge}
                  </span>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Main Bottom Navigation Bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', damping: 20 }}
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: '#1a1a23',
          borderTop: '1px solid #2a2a35',
          padding: '8px 16px',
          paddingBottom: 'calc(8px + env(safe-area-inset-bottom))',
          zIndex: 100
        }}
        className={className}
      >
        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
          {items.map((item) => {
            const isActive = activeTab === item.id
            
            return (
              <motion.button
                key={item.id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavigation(item)}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '8px 0',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  position: 'relative',
                  color: isActive ? '#f57d14' : '#9ca3af'
                }}
              >
                <motion.div
                  animate={isActive ? { scale: 1.1, y: -2 } : { scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  {item.icon}
                </motion.div>
                <span style={{ fontSize: '11px', fontWeight: isActive ? 'bold' : 'normal' }}>
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="bottomNavIndicator"
                    style={{
                      position: 'absolute',
                      bottom: -8,
                      width: '30px',
                      height: '3px',
                      backgroundColor: '#f57d14',
                      borderRadius: '2px'
                    }}
                  />
                )}
              </motion.button>
            )
          })}
          
          {/* Expand/Collapse Button */}
          <motion.button
            animate={{ rotate: isExpanded ? 180 : 0 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsExpanded(!isExpanded)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '20px',
              backgroundColor: '#2a2a35',
              border: 'none',
              cursor: 'pointer',
              color: '#f57d14'
            }}
          >
            <ChevronUp size={20} />
          </motion.button>
        </div>
        
        {/* Expanded Menu */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              style={{ overflow: 'hidden', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #2a2a35' }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                <button
                  onClick={() => alert('Emergency SOS')}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '12px',
                    backgroundColor: '#ef444420',
                    borderRadius: '12px',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#ef4444'
                  }}
                >
                  <span style={{ fontSize: '24px' }}>🆘</span>
                  <span style={{ fontSize: '11px' }}>SOS</span>
                </button>
                <button
                  onClick={() => alert('Share Ride')}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '12px',
                    backgroundColor: '#10b98120',
                    borderRadius: '12px',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#10b981'
                  }}
                >
                  <span style={{ fontSize: '24px' }}>👥</span>
                  <span style={{ fontSize: '11px' }}>Share</span>
                </button>
                <button
                  onClick={() => alert('Promotions')}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '12px',
                    backgroundColor: '#f59e0b20',
                    borderRadius: '12px',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#f59e0b'
                  }}
                >
                  <span style={{ fontSize: '24px' }}>🎫</span>
                  <span style={{ fontSize: '11px' }}>Offers</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}

// ============================================
// BOTTOM SHEET COMPONENT
// ============================================

export function BottomSheet({ isOpen, onClose, children, title, height = 'auto' }) {
  const [dragY, setDragY] = useState(0)
  
  const handleDragEnd = (_, info) => {
    if (info.offset.y > 100) {
      onClose()
    } else {
      setDragY(0)
    }
  }
  
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'flex-end'
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: dragY }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 20 }}
            drag="y"
            dragConstraints={{ top: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            style={{
              backgroundColor: '#1a1a23',
              borderRadius: '24px 24px 0 0',
              width: '100%',
              maxHeight: height === 'auto' ? '80vh' : height,
              overflow: 'hidden',
              cursor: 'grab'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag Handle */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              padding: '12px',
              cursor: 'grab'
            }}>
              <div style={{
                width: '40px',
                height: '4px',
                backgroundColor: '#2a2a35',
                borderRadius: '2px'
              }} />
            </div>
            
            {/* Header */}
            {title && (
              <div style={{
                padding: '0 20px 16px',
                borderBottom: '1px solid #2a2a35'
              }}>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold' }}>{title}</h3>
              </div>
            )}
            
            {/* Content */}
            <div style={{ padding: '20px', overflowY: 'auto', maxHeight: 'calc(80vh - 80px)' }}>
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ============================================
// FLOATING ACTION BUTTON (FAB)
// ============================================

export function FloatingActionButton({ icon, onClick, position = 'bottom-right', animated = true }) {
  const positions = {
    'bottom-right': { bottom: '90px', right: '20px' },
    'bottom-left': { bottom: '90px', left: '20px' },
    'top-right': { top: '90px', right: '20px' },
    'top-left': { top: '90px', left: '20px' }
  }
  
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={animated ? { y: [0, -5, 0] } : {}}
      transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
      onClick={onClick}
      style={{
        position: 'fixed',
        ...positions[position],
        width: '56px',
        height: '56px',
        borderRadius: '28px',
        backgroundColor: '#f57d14',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 12px rgba(245,125,20,0.4)',
        zIndex: 200
      }}
    >
      {icon}
    </motion.button>
  )
}

export default BottomNav