import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'

// ============================================
// MAIN LAYOUT COMPONENT
// ============================================

export function Layout({ 
  children, 
  showHeader = true, 
  showBottomNav = true,
  showStatusBar = true,
  headerProps = {},
  bottomNavProps = {},
  className = ''
}) {
  const location = useLocation()
  const [isLoading, setIsLoading] = useState(false)
  const [pageTransition, setPageTransition] = useState('fade')
  
  // Page transition variants
  const variants = {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 }
    },
    slide: {
      initial: { x: 300, opacity: 0 },
      animate: { x: 0, opacity: 1 },
      exit: { x: -300, opacity: 0 }
    },
    scale: {
      initial: { scale: 0.9, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      exit: { scale: 0.9, opacity: 0 }
    },
    flip: {
      initial: { rotateX: -90, opacity: 0 },
      animate: { rotateX: 0, opacity: 1 },
      exit: { rotateX: 90, opacity: 0 }
    }
  }
  
  // Simulate page loading
  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => setIsLoading(false), 300)
    return () => clearTimeout(timer)
  }, [location.pathname])
  
  // Determine which routes need bottom nav
  const routesWithBottomNav = [
    '/', '/booking', '/ride-history', '/profile',
    '/driver-dashboard', '/admin-dashboard'
  ]
  const shouldShowBottomNav = showBottomNav && routesWithBottomNav.includes(location.pathname)
  
  // Determine which routes need header
  const routesWithoutHeader = ['/login', '/register']
  const shouldShowHeader = showHeader && !routesWithoutHeader.includes(location.pathname)
  
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0a0a0f',
      position: 'relative'
    }} className={className}>
      
      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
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
              backgroundColor: '#0a0a0f',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 9999
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
                transition={{ duration: 1, repeat: Infinity }}
                style={{ fontSize: '48px' }}
              >
                🚖
              </motion.div>
              <p style={{ marginTop: '16px', color: '#9ca3af' }}>Loading...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Status Bar */}
      {/* {showStatusBar && <StatusBar />} */}
      
      {/* Header */}
      {/* {shouldShowHeader && <Header {...headerProps} />} */}
      
      {/* Main Content with Page Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={variants[pageTransition].initial}
          animate={variants[pageTransition].animate}
          exit={variants[pageTransition].exit}
          transition={{ duration: 0.3, type: 'spring', damping: 20 }}
          style={{ 
            paddingBottom: shouldShowBottomNav ? '80px' : '20px',
            minHeight: '100vh'
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
      
      {/* Bottom Navigation */}
      {/* {shouldShowBottomNav && <BottomNav {...bottomNavProps} />} */}
    </div>
  )
}

// ============================================
// SPLIT LAYOUT (Left/Right)
// ============================================

export function SplitLayout({ left, right, leftWidth = '50%', rightWidth = '50%' }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <div style={{ width: leftWidth, borderRight: '1px solid #2a2a35' }}>
        {left}
      </div>
      <div style={{ width: rightWidth }}>
        {right}
      </div>
    </div>
  )
}

// ============================================
// GRID LAYOUT
// ============================================

export function GridLayout({ children, columns = 2, gap = 16, minWidth = 250 }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fill, minmax(${minWidth}px, 1fr))`,
      gap: `${gap}px`
    }}>
      {children}
    </div>
  )
}

// ============================================
// STACK LAYOUT
// ============================================

export function StackLayout({ children, spacing = 16, direction = 'column' }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: direction,
      gap: `${spacing}px`
    }}>
      {children}
    </div>
  )
}

// ============================================
// CONTAINER COMPONENT
// ============================================

export function Container({ children, maxWidth = '500px', padding = '20px', centered = true }) {
  return (
    <div style={{
      maxWidth: maxWidth,
      margin: centered ? '0 auto' : '0',
      padding: padding,
      width: '100%'
    }}>
      {children}
    </div>
  )
}

// ============================================
// SECTION COMPONENT
// ============================================

export function Section({ title, subtitle, children, action, className = '' }) {
  return (
    <div style={{ marginBottom: '24px' }} className={className}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '16px'
      }}>
        <div>
          {title && <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0 }}>{title}</h2>}
          {subtitle && <p style={{ fontSize: '12px', color: '#9ca3af', margin: '4px 0 0' }}>{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
      {children}
    </div>
  )
}

// ============================================
// DIVIDER COMPONENT
// ============================================

export function Divider({ orientation = 'horizontal', spacing = 16, color = '#2a2a35' }) {
  if (orientation === 'horizontal') {
    return (
      <div style={{ 
        margin: `${spacing}px 0`, 
        height: '1px', 
        backgroundColor: color 
      }} />
    )
  }
  
  return (
    <div style={{ 
      margin: `0 ${spacing}px`, 
      width: '1px', 
      backgroundColor: color,
      alignSelf: 'stretch'
    }} />
  )
}

// ============================================
// SPACER COMPONENT
// ============================================

export function Spacer({ size = 16, direction = 'vertical' }) {
  if (direction === 'vertical') {
    return <div style={{ height: size }} />
  }
  return <div style={{ width: size }} />
}

// ============================================
// CARD LAYOUT
// ============================================

export function CardLayout({ children, padding = '16px', variant = 'default' }) {
  const variants = {
    default: { backgroundColor: '#1a1a23', border: '1px solid #2a2a35' },
    elevated: { backgroundColor: '#1a1a23', border: '1px solid #2a2a35', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.3)' },
    glass: { backgroundColor: 'rgba(26,26,35,0.8)', backdropFilter: 'blur(10px)', border: '1px solid rgba(245,125,20,0.2)' }
  }
  
  return (
    <div style={{
      ...variants[variant],
      borderRadius: '16px',
      padding: padding
    }}>
      {children}
    </div>
  )
}

// ============================================
// SCROLL VIEW
// ============================================

export function ScrollView({ children, horizontal = false, showsScrollIndicator = true, className = '' }) {
  return (
    <div style={{
      overflowX: horizontal ? 'auto' : 'hidden',
      overflowY: !horizontal ? 'auto' : 'hidden',
      WebkitOverflowScrolling: 'touch'
    }} className={className}>
      <div style={{ display: horizontal ? 'flex' : 'block', gap: horizontal ? '12px' : 0 }}>
        {children}
      </div>
    </div>
  )
}

// ============================================
// SAFE AREA VIEW
// ============================================

export function SafeAreaView({ children, edges = ['top', 'bottom'] }) {
  const paddingTop = edges.includes('top') ? 'env(safe-area-inset-top)' : '0'
  const paddingBottom = edges.includes('bottom') ? 'env(safe-area-inset-bottom)' : '0'
  
  return (
    <div style={{
      paddingTop,
      paddingBottom,
      minHeight: '100vh',
      backgroundColor: '#0a0a0f'
    }}>
      {children}
    </div>
  )
}

// ============================================
// FULLSCREEN MODAL LAYOUT
// ============================================

export function FullscreenModal({ isOpen, onClose, children, title }) {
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
            backgroundColor: '#0a0a0f',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {/* Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px',
            borderBottom: '1px solid #2a2a35'
          }}>
            <button
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                color: '#f57d14',
                cursor: 'pointer',
                fontSize: '24px'
              }}
            >
              ←
            </button>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>{title}</h3>
            <div style={{ width: '24px' }} />
          </div>
          
          {/* Content */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ============================================
// TAB LAYOUT
// ============================================

export function TabLayout({ tabs, activeTab, onTabChange, children }) {
  return (
    <div>
      <div style={{
        display: 'flex',
        borderBottom: '1px solid #2a2a35',
        marginBottom: '16px'
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            style={{
              flex: 1,
              padding: '12px',
              backgroundColor: 'transparent',
              border: 'none',
              color: activeTab === tab.id ? '#f57d14' : '#9ca3af',
              fontWeight: activeTab === tab.id ? 'bold' : 'normal',
              borderBottom: activeTab === tab.id ? '2px solid #f57d14' : 'none',
              cursor: 'pointer'
            }}
          >
            {tab.icon && <span style={{ marginRight: '8px' }}>{tab.icon}</span>}
            {tab.label}
          </button>
        ))}
      </div>
      {children}
    </div>
  )
}

// ============================================
// LIST LAYOUT
// ============================================

export function ListLayout({ items, renderItem, keyExtractor, onEndReached, isLoading }) {
  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target
    if (scrollTop + clientHeight >= scrollHeight - 100 && onEndReached && !isLoading) {
      onEndReached()
    }
  }
  
  return (
    <div 
      style={{ 
        overflowY: 'auto', 
        height: '100%',
        WebkitOverflowScrolling: 'touch'
      }}
      onScroll={handleScroll}
    >
      {items.map(item => (
        <div key={keyExtractor(item)}>
          {renderItem(item)}
        </div>
      ))}
      
      {isLoading && (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <div className="loading-spinner" />
        </div>
      )}
    </div>
  )
}

export default Layout