import { useState } from 'react'
import { motion } from 'framer-motion'

// ============================================
// TAB BAR VARIANTS
// ============================================

const tabVariants = {
  line: {
    indicator: { height: 2, bottom: 0 }
  },
  pill: {
    indicator: { height: '100%', borderRadius: '9999px' }
  },
  block: {
    indicator: { height: '100%', borderRadius: '0px' }
  }
}

// ============================================
// MAIN TAB BAR COMPONENT
// ============================================

export function TabBar({
  tabs,
  activeTab,
  onChange,
  variant = 'line',
  size = 'md',
  fullWidth = false,
  className = ''
}) {
  const [hoveredTab, setHoveredTab] = useState(null)

  const sizes = {
    sm: { padding: '8px 16px', fontSize: '13px' },
    md: { padding: '12px 20px', fontSize: '14px' },
    lg: { padding: '16px 24px', fontSize: '16px' }
  }

  const indicatorStyle = {
    ...tabVariants[variant].indicator,
    backgroundColor: '#f57d14'
  }

  return (
    <div style={{
      display: 'flex',
      position: 'relative',
      backgroundColor: variant === 'pill' ? '#1a1a23' : 'transparent',
      borderRadius: variant === 'pill' ? '9999px' : 0,
      padding: variant === 'pill' ? '4px' : 0,
      width: fullWidth ? '100%' : 'auto'
    }} className={className}>
      {tabs.map((tab, index) => {
        const isActive = activeTab === tab.id
        
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            onMouseEnter={() => setHoveredTab(tab.id)}
            onMouseLeave={() => setHoveredTab(null)}
            style={{
              flex: fullWidth ? 1 : 'none',
              position: 'relative',
              padding: sizes[size].padding,
              fontSize: sizes[size].fontSize,
              fontWeight: 'bold',
              color: isActive ? '#f57d14' : hoveredTab === tab.id ? '#f57d14' : '#9ca3af',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.2s',
              zIndex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            {tab.icon && <span style={{ fontSize: sizes[size].fontSize }}>{tab.icon}</span>}
            {tab.label}
            {tab.badge && (
              <span style={{
                backgroundColor: '#ef4444',
                color: 'white',
                borderRadius: '10px',
                padding: '2px 6px',
                fontSize: '10px',
                marginLeft: '4px'
              }}>
                {tab.badge}
              </span>
            )}
            
            {isActive && variant === 'line' && (
              <motion.div
                layoutId="activeTab"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: indicatorStyle.height,
                  backgroundColor: indicatorStyle.backgroundColor
                }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              />
            )}
            
            {isActive && variant === 'pill' && (
              <motion.div
                layoutId="activeTabPill"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: indicatorStyle.backgroundColor,
                  borderRadius: indicatorStyle.borderRadius,
                  zIndex: -1
                }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}

// ============================================
// BOTTOM TAB BAR (Mobile)
// ============================================

export function BottomTabBar({ tabs, activeTab, onChange, showLabels = true }) {
  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: '#1a1a23',
      borderTop: '1px solid #2a2a35',
      display: 'flex',
      paddingBottom: 'env(safe-area-inset-bottom)',
      zIndex: 100
    }}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              padding: '12px 0',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <motion.div
              animate={isActive ? { scale: 1.1, y: -2 } : { scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <span style={{ fontSize: '24px', opacity: isActive ? 1 : 0.6 }}>
                {tab.icon}
              </span>
            </motion.div>
            {showLabels && (
              <span style={{
                fontSize: '11px',
                color: isActive ? '#f57d14' : '#9ca3af',
                fontWeight: isActive ? 'bold' : 'normal'
              }}>
                {tab.label}
              </span>
            )}
            {isActive && (
              <motion.div
                layoutId="bottomIndicator"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  width: '30px',
                  height: '3px',
                  backgroundColor: '#f57d14',
                  borderRadius: '2px'
                }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}

// ============================================
// VERTICAL TABS
// ============================================

export function VerticalTabs({ tabs, activeTab, onChange, size = 'md' }) {
  const sizes = {
    sm: { padding: '10px 16px', fontSize: '13px' },
    md: { padding: '14px 20px', fontSize: '14px' },
    lg: { padding: '18px 24px', fontSize: '16px' }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: sizes[size].padding,
              fontSize: sizes[size].fontSize,
              fontWeight: isActive ? 'bold' : 'normal',
              color: isActive ? '#f57d14' : '#9ca3af',
              backgroundColor: isActive ? 'rgba(245,125,20,0.1)' : 'transparent',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              textAlign: 'left',
              width: '100%'
            }}
          >
            {tab.icon && <span style={{ fontSize: '20px' }}>{tab.icon}</span>}
            <div>
              <div>{tab.label}</div>
              {tab.description && (
                <div style={{ fontSize: '11px', color: '#9ca3af' }}>{tab.description}</div>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
}

// ============================================
// SCROLLABLE TABS
// ============================================

export function ScrollableTabs({ tabs, activeTab, onChange, size = 'md' }) {
  const sizes = {
    sm: { padding: '8px 16px', fontSize: '13px' },
    md: { padding: '10px 20px', fontSize: '14px' },
    lg: { padding: '12px 24px', fontSize: '16px' }
  }

  return (
    <div style={{
      overflowX: 'auto',
      whiteSpace: 'nowrap',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none'
    }}>
      <div style={{ display: 'inline-flex', gap: '8px', padding: '4px' }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            style={{
              padding: sizes[size].padding,
              fontSize: sizes[size].fontSize,
              fontWeight: activeTab === tab.id ? 'bold' : 'normal',
              color: activeTab === tab.id ? '#f57d14' : '#9ca3af',
              backgroundColor: 'transparent',
              border: activeTab === tab.id ? '1px solid #f57d14' : '1px solid #2a2a35',
              borderRadius: '9999px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap'
            }}
          >
            {tab.icon && <span style={{ marginRight: '8px' }}>{tab.icon}</span>}
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TabBar