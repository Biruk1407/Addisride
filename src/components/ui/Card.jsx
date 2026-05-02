import { motion } from 'framer-motion'
import { useState } from 'react'

// ============================================
// CARD VARIANTS
// ============================================

const cardVariants = {
  default: {
    backgroundColor: '#1a1a23',
    border: '1px solid #2a2a35',
    borderRadius: '16px'
  },
  elevated: {
    backgroundColor: '#1a1a23',
    border: '1px solid #2a2a35',
    borderRadius: '16px',
    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.3)'
  },
  glass: {
    backgroundColor: 'rgba(26,26,35,0.8)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(245,125,20,0.2)',
    borderRadius: '16px'
  },
  gradient: {
    background: 'linear-gradient(135deg, #1a1a23 0%, #0f0f15 100%)',
    border: '1px solid rgba(245,125,20,0.2)',
    borderRadius: '16px'
  },
  outline: {
    backgroundColor: 'transparent',
    border: '2px solid #f57d14',
    borderRadius: '16px'
  },
  compact: {
    backgroundColor: '#1a1a23',
    border: '1px solid #2a2a35',
    borderRadius: '12px',
    padding: '12px'
  }
}

// ============================================
// MAIN CARD COMPONENT
// ============================================

export function Card({
  children,
  variant = 'default',
  padding = '20px',
  animated = true,
  hoverable = false,
  clickable = false,
  onClick,
  className = '',
  style = {}
}) {
  const [isHovered, setIsHovered] = useState(false)

  const baseStyle = {
    ...cardVariants[variant],
    padding: padding,
    transition: 'all 0.3s ease',
    position: 'relative',
    overflow: 'hidden',
    ...style
  }

  const hoverStyle = hoverable ? {
    transform: 'translateY(-4px)',
    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.4)',
    borderColor: '#f57d14'
  } : {}

  const MotionCard = animated ? motion.div : 'div'

  return (
    <MotionCard
      style={baseStyle}
      animate={isHovered && hoverable ? hoverStyle : {}}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={clickable ? onClick : undefined}
      className={className}
    >
      {children}
    </MotionCard>
  )
}

// ============================================
// CARD HEADER
// ============================================

export function CardHeader({ children, icon, title, subtitle, action, className = '' }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '16px',
      paddingBottom: '12px',
      borderBottom: '1px solid #2a2a35'
    }} className={className}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {icon && <div style={{ fontSize: '24px' }}>{icon}</div>}
        <div>
          {title && <h3 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0 }}>{title}</h3>}
          {subtitle && <p style={{ fontSize: '12px', color: '#9ca3af', margin: 0 }}>{subtitle}</p>}
        </div>
      </div>
      {action && <div>{action}</div>}
      {children}
    </div>
  )
}

// ============================================
// CARD CONTENT
// ============================================

export function CardContent({ children, className = '' }) {
  return (
    <div className={className}>
      {children}
    </div>
  )
}

// ============================================
// CARD FOOTER
// ============================================

export function CardFooter({ children, className = '' }) {
  return (
    <div style={{
      marginTop: '16px',
      paddingTop: '12px',
      borderTop: '1px solid #2a2a35',
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '12px'
    }} className={className}>
      {children}
    </div>
  )
}

// ============================================
// STAT CARD
// ============================================

export function StatCard({ title, value, icon, change, trend, color = '#f57d14' }) {
  const isPositive = trend === 'up'
  
  return (
    <Card variant="elevated" padding="16px">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div style={{ fontSize: '14px', color: '#9ca3af' }}>{title}</div>
        <div style={{ fontSize: '24px' }}>{icon}</div>
      </div>
      <div style={{ fontSize: '28px', fontWeight: 'bold', color: color, marginBottom: '8px' }}>
        {value}
      </div>
      {change && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
          <span style={{ color: isPositive ? '#10b981' : '#ef4444' }}>
            {isPositive ? '↑' : '↓'} {Math.abs(change)}%
          </span>
          <span style={{ color: '#9ca3af' }}>vs last week</span>
        </div>
      )}
    </Card>
  )
}

// ============================================
// PROFILE CARD
// ============================================

export function ProfileCard({ name, role, avatar, rating, stats, onViewProfile }) {
  return (
    <Card variant="elevated" hoverable>
      <div style={{ textAlign: 'center' }}>
        <img
          src={avatar}
          alt={name}
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            marginBottom: '12px',
            border: '2px solid #f57d14'
          }}
        />
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '4px' }}>{name}</h3>
        <p style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px' }}>{role}</p>
        {rating && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '12px' }}>
            <span>⭐</span>
            <span style={{ fontWeight: 'bold' }}>{rating}</span>
          </div>
        )}
        {stats && (
          <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '16px' }}>
            {Object.entries(stats).map(([key, value]) => (
              <div key={key} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#f57d14' }}>{value}</div>
                <div style={{ fontSize: '11px', color: '#9ca3af' }}>{key}</div>
              </div>
            ))}
          </div>
        )}
        {onViewProfile && (
          <Button variant="outline" size="sm" onClick={onViewProfile}>
            View Profile
          </Button>
        )}
      </div>
    </Card>
  )
}

// ============================================
// PRICE CARD
// ============================================

export function PriceCard({ title, price, originalPrice, features, recommended, onSelect }) {
  const savings = originalPrice ? originalPrice - price : 0
  
  return (
    <Card variant={recommended ? 'gradient' : 'default'} hoverable>
      {recommended && (
        <div style={{
          position: 'absolute',
          top: '-10px',
          right: '20px',
          backgroundColor: '#f57d14',
          color: 'black',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 'bold'
        }}>
          Recommended
        </div>
      )}
      
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>{title}</h3>
        <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#f57d14' }}>
          ETB {price}
        </div>
        {originalPrice && (
          <div style={{ fontSize: '14px', color: '#9ca3af', textDecoration: 'line-through' }}>
            ETB {originalPrice}
          </div>
        )}
        {savings > 0 && (
          <div style={{ fontSize: '12px', color: '#10b981', marginTop: '4px' }}>
            Save ETB {savings}
          </div>
        )}
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        {features.map((feature, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '13px' }}>
            <span style={{ color: '#10b981' }}>✓</span>
            <span>{feature}</span>
          </div>
        ))}
      </div>
      
      <Button variant={recommended ? 'primary' : 'outline'} fullWidth onClick={onSelect}>
        Select Plan
      </Button>
    </Card>
  )
}

// ============================================
// IMAGE CARD
// ============================================

export function ImageCard({ image, title, subtitle, onClick, badge }) {
  return (
    <Card variant="elevated" hoverable clickable onClick={onClick} padding="0">
      <div style={{ position: 'relative' }}>
        <img
          src={image}
          alt={title}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderTopLeftRadius: '16px',
            borderTopRightRadius: '16px'
          }}
        />
        {badge && (
          <div style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            backgroundColor: '#f57d14',
            color: 'black',
            padding: '4px 8px',
            borderRadius: '20px',
            fontSize: '11px',
            fontWeight: 'bold'
          }}>
            {badge}
          </div>
        )}
      </div>
      <div style={{ padding: '16px' }}>
        <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>{title}</h4>
        {subtitle && <p style={{ fontSize: '13px', color: '#9ca3af' }}>{subtitle}</p>}
      </div>
    </Card>
  )
}

export default Card