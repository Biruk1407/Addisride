import { motion } from 'framer-motion'

// ============================================
// BADGE VARIANTS
// ============================================

const badgeVariants = {
  primary: {
    backgroundColor: '#f57d14',
    color: 'black'
  },
  secondary: {
    backgroundColor: '#1a1a23',
    color: '#9ca3af',
    border: '1px solid #2a2a35'
  },
  success: {
    backgroundColor: '#10b981',
    color: 'white'
  },
  danger: {
    backgroundColor: '#ef4444',
    color: 'white'
  },
  warning: {
    backgroundColor: '#f59e0b',
    color: 'black'
  },
  info: {
    backgroundColor: '#3b82f6',
    color: 'white'
  },
  dark: {
    backgroundColor: '#1a1a23',
    color: 'white'
  },
  outline: {
    backgroundColor: 'transparent',
    color: '#f57d14',
    border: '1px solid #f57d14'
  },
  glass: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    color: 'white',
    backdropFilter: 'blur(4px)'
  }
}

// ============================================
// BADGE SIZES
// ============================================

const badgeSizes = {
  xs: { padding: '2px 6px', fontSize: '9px', borderRadius: '4px' },
  sm: { padding: '4px 8px', fontSize: '10px', borderRadius: '6px' },
  md: { padding: '6px 12px', fontSize: '11px', borderRadius: '8px' },
  lg: { padding: '8px 16px', fontSize: '12px', borderRadius: '10px' }
}

// ============================================
// MAIN BADGE COMPONENT
// ============================================

export function Badge({
  children,
  variant = 'primary',
  size = 'md',
  rounded = false,
  icon = null,
  iconPosition = 'left',
  animated = false,
  className = '',
  style = {}
}) {
  const baseStyle = {
    ...badgeVariants[variant],
    ...badgeSizes[size],
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    ...(rounded && { borderRadius: '9999px' })
  }

  const MotionBadge = animated ? motion.span : 'span'

  return (
    <MotionBadge
      style={{ ...baseStyle, ...style }}
      whileHover={animated ? { scale: 1.05 } : undefined}
      className={className}
    >
      {icon && iconPosition === 'left' && <span style={{ fontSize: '12px' }}>{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span style={{ fontSize: '12px' }}>{icon}</span>}
    </MotionBadge>
  )
}

// ============================================
// COUNT BADGE
// ============================================

export function CountBadge({ count, max = 99, variant = 'danger', size = 'sm', animated = true }) {
  const displayCount = count > max ? `${max}+` : count

  if (count === 0) return null

  return (
    <Badge
      variant={variant}
      size={size}
      rounded
      animated={animated}
      style={{
        position: 'absolute',
        top: '-8px',
        right: '-8px',
        padding: '2px 6px',
        minWidth: '18px',
        textAlign: 'center'
      }}
    >
      {displayCount}
    </Badge>
  )
}

// ============================================
// STATUS BADGE
// ============================================

export function StatusBadge({ status }) {
  const statusConfig = {
    online: { variant: 'success', text: 'Online', icon: '🟢' },
    offline: { variant: 'secondary', text: 'Offline', icon: '⚫' },
    busy: { variant: 'danger', text: 'Busy', icon: '🔴' },
    away: { variant: 'warning', text: 'Away', icon: '🟡' },
    pending: { variant: 'warning', text: 'Pending', icon: '⏳' },
    completed: { variant: 'success', text: 'Completed', icon: '✅' },
    cancelled: { variant: 'danger', text: 'Cancelled', icon: '❌' }
  }

  const config = statusConfig[status] || statusConfig.offline

  return (
    <Badge variant={config.variant} size="sm" rounded icon={config.icon}>
      {config.text}
    </Badge>
  )
}

// ============================================
// RATING BADGE
// ============================================

export function RatingBadge({ rating, maxRating = 5, size = 'md' }) {
  return (
    <Badge variant="success" size={size} rounded icon="⭐">
      {rating} / {maxRating}
    </Badge>
  )
}

// ============================================
// PRICE BADGE
// ============================================

export function PriceBadge({ price, originalPrice = null, size = 'md' }) {
  const hasDiscount = originalPrice && originalPrice > price

  return (
    <Badge variant="primary" size={size} rounded>
      ETB {price}
      {hasDiscount && (
        <span style={{ textDecoration: 'line-through', marginLeft: '8px', fontSize: '10px', opacity: 0.7 }}>
          {originalPrice}
        </span>
      )}
    </Badge>
  )
}

// ============================================
// TIME BADGE
// ============================================

export function TimeBadge({ time, variant = 'info', size = 'sm' }) {
  return (
    <Badge variant={variant} size={size} rounded icon="⏱️">
      {time}
    </Badge>
  )
}

// ============================================
// DISTANCE BADGE
// ============================================

export function DistanceBadge({ distance, variant = 'info', size = 'sm' }) {
  return (
    <Badge variant={variant} size={size} rounded icon="📍">
      {distance} km
    </Badge>
  )
}

// ============================================
// LEVEL BADGE
// ============================================

export function LevelBadge({ level, points = null }) {
  const levelColors = {
    beginner: { variant: 'secondary', icon: '🌱' },
    intermediate: { variant: 'info', icon: '📘' },
    advanced: { variant: 'warning', icon: '⭐' },
    expert: { variant: 'success', icon: '🏆' },
    master: { variant: 'primary', icon: '👑' }
  }

  const config = levelColors[level] || levelColors.beginner

  return (
    <Badge variant={config.variant} size="md" rounded icon={config.icon}>
      {level.charAt(0).toUpperCase() + level.slice(1)}
      {points && <span style={{ marginLeft: '4px', fontSize: '10px' }}>({points} pts)</span>}
    </Badge>
  )
}

// ============================================
// PROMO BADGE
// ============================================

export function PromoBadge({ code, discount, size = 'sm' }) {
  return (
    <Badge variant="success" size={size} rounded icon="🎫">
      {code} - {discount}% OFF
    </Badge>
  )
}

export default Badge