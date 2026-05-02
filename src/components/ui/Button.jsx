import { motion } from 'framer-motion'
import { useState } from 'react'

// ============================================
// BUTTON VARIANTS
// ============================================

const buttonVariants = {
  primary: {
    backgroundColor: '#f57d14',
    color: 'black',
    border: 'none'
  },
  secondary: {
    backgroundColor: 'transparent',
    color: '#f57d14',
    border: '1px solid #f57d14'
  },
  success: {
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none'
  },
  danger: {
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none'
  },
  warning: {
    backgroundColor: '#f59e0b',
    color: 'black',
    border: 'none'
  },
  info: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none'
  },
  dark: {
    backgroundColor: '#1a1a23',
    color: 'white',
    border: '1px solid #2a2a35'
  },
  ghost: {
    backgroundColor: 'transparent',
    color: '#9ca3af',
    border: 'none'
  },
  outline: {
    backgroundColor: 'transparent',
    color: '#f57d14',
    border: '2px solid #f57d14'
  },
  gradient: {
    background: 'linear-gradient(135deg, #f57d14 0%, #d97706 100%)',
    color: 'black',
    border: 'none'
  }
}

// ============================================
// BUTTON SIZES
// ============================================

const buttonSizes = {
  xs: { padding: '4px 8px', fontSize: '10px', borderRadius: '6px' },
  sm: { padding: '8px 16px', fontSize: '12px', borderRadius: '8px' },
  md: { padding: '10px 20px', fontSize: '14px', borderRadius: '10px' },
  lg: { padding: '12px 24px', fontSize: '16px', borderRadius: '12px' },
  xl: { padding: '16px 32px', fontSize: '18px', borderRadius: '14px' },
  full: { padding: '16px', fontSize: '16px', borderRadius: '12px', width: '100%' }
}

// ============================================
// MAIN BUTTON COMPONENT
// ============================================

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  icon = null,
  iconPosition = 'left',
  onClick,
  className = '',
  style = {},
  ariaLabel,
  type = 'button',
  ripple = true,
  animated = true,
  shadow = false,
  rounded = false,
  ...props
}) {
  const [isRippling, setIsRippling] = useState(false)
  const [ripplePosition, setRipplePosition] = useState({ x: 0, y: 0 })

  const handleClick = (e) => {
    if (disabled || loading) return
    
    if (ripple) {
      const rect = e.currentTarget.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      setRipplePosition({ x, y })
      setIsRippling(true)
      setTimeout(() => setIsRippling(false), 600)
    }
    
    if (onClick) onClick(e)
  }

  const baseStyle = {
    ...buttonVariants[variant],
    ...buttonSizes[fullWidth ? 'full' : size],
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled || loading ? 0.6 : 1,
    position: 'relative',
    overflow: 'hidden',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    transition: 'all 0.2s ease',
    fontWeight: 'bold',
    fontFamily: 'inherit',
    ...(shadow && { boxShadow: '0 4px 12px rgba(245,125,20,0.3)' }),
    ...(rounded && { borderRadius: '40px' }),
    ...style
  }

  const hoverStyle = {
    transform: animated && !disabled && !loading ? 'scale(1.02)' : 'none',
    boxShadow: animated && !disabled && !loading ? '0 6px 20px rgba(245,125,20,0.4)' : 'none'
  }

  const activeStyle = {
    transform: animated && !disabled && !loading ? 'scale(0.98)' : 'none'
  }

  const MotionButton = animated ? motion.button : 'button'

  return (
    <MotionButton
      type={type}
      style={baseStyle}
      whileHover={animated ? hoverStyle : undefined}
      whileTap={animated ? activeStyle : undefined}
      onClick={handleClick}
      disabled={disabled || loading}
      aria-label={ariaLabel || typeof children === 'string' ? children : 'button'}
      className={className}
      {...props}
    >
      {loading && (
        <span style={{
          display: 'inline-block',
          width: '16px',
          height: '16px',
          border: '2px solid currentColor',
          borderTopColor: 'transparent',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite'
        }} />
      )}
      
      {!loading && icon && iconPosition === 'left' && (
        <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>
      )}
      
      <span>{children}</span>
      
      {!loading && icon && iconPosition === 'right' && (
        <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>
      )}
      
      {isRippling && (
        <span
          style={{
            position: 'absolute',
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.3)',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            width: '100px',
            height: '100px',
            left: ripplePosition.x,
            top: ripplePosition.y,
            animation: 'ripple 0.6s ease-out'
          }}
        />
      )}
      
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes ripple {
            0% { width: 0; height: 0; opacity: 0.5; }
            100% { width: 200px; height: 200px; opacity: 0; }
          }
        `}
      </style>
    </MotionButton>
  )
}

// ============================================
// BUTTON GROUP COMPONENT
// ============================================

export function ButtonGroup({ children, direction = 'row', gap = '8px', fullWidth = false }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: direction,
      gap: gap,
      width: fullWidth ? '100%' : 'auto'
    }}>
      {children}
    </div>
  )
}

// ============================================
// ICON BUTTON COMPONENT
// ============================================

export function IconButton({ icon, variant = 'ghost', size = 'md', onClick, disabled, ariaLabel, animated = true }) {
  const sizes = {
    xs: { width: '28px', height: '28px', fontSize: '14px' },
    sm: { width: '32px', height: '32px', fontSize: '16px' },
    md: { width: '40px', height: '40px', fontSize: '20px' },
    lg: { width: '48px', height: '48px', fontSize: '24px' },
    xl: { width: '56px', height: '56px', fontSize: '28px' }
  }

  const variants = {
    primary: { backgroundColor: '#f57d14', color: 'black', border: 'none' },
    secondary: { backgroundColor: 'transparent', color: '#f57d14', border: '1px solid #f57d14' },
    ghost: { backgroundColor: 'transparent', color: '#9ca3af', border: 'none' },
    dark: { backgroundColor: '#1a1a23', color: 'white', border: '1px solid #2a2a35' }
  }

  const MotionButton = animated ? motion.button : 'button'

  return (
    <MotionButton
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileHover={animated ? { scale: 1.05 } : undefined}
      whileTap={animated ? { scale: 0.95 } : undefined}
      style={{
        ...sizes[size],
        ...variants[variant],
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'all 0.2s ease'
      }}
    >
      {icon}
    </MotionButton>
  )
}

// ============================================
// FLOATING ACTION BUTTON
// ============================================

export function FAB({ icon, onClick, position = 'bottom-right', animated = true }) {
  const positions = {
    'bottom-right': { bottom: '20px', right: '20px' },
    'bottom-left': { bottom: '20px', left: '20px' },
    'top-right': { top: '20px', right: '20px' },
    'top-left': { top: '20px', left: '20px' }
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={animated ? { scale: 1.1 } : undefined}
      whileTap={animated ? { scale: 0.9 } : undefined}
      animate={animated ? { y: [0, -5, 0] } : undefined}
      transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
      style={{
        position: 'fixed',
        ...positions[position],
        width: '56px',
        height: '56px',
        borderRadius: '28px',
        backgroundColor: '#f57d14',
        color: 'black',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        boxShadow: '0 4px 12px rgba(245,125,20,0.4)',
        zIndex: 100
      }}
    >
      {icon}
    </motion.button>
  )
}

// ============================================
// TOGGLE BUTTON
// ============================================

export function ToggleButton({ options, value, onChange, size = 'md' }) {
  const sizes = {
    sm: { padding: '4px', fontSize: '12px' },
    md: { padding: '6px', fontSize: '14px' },
    lg: { padding: '8px', fontSize: '16px' }
  }

  return (
    <div style={{
      display: 'inline-flex',
      backgroundColor: '#1a1a23',
      borderRadius: '40px',
      padding: sizes[size].padding,
      gap: '4px'
    }}>
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          style={{
            padding: '8px 16px',
            borderRadius: '32px',
            backgroundColor: value === option.value ? '#f57d14' : 'transparent',
            color: value === option.value ? 'black' : '#9ca3af',
            border: 'none',
            cursor: 'pointer',
            fontSize: sizes[size].fontSize,
            fontWeight: 'bold',
            transition: 'all 0.2s ease'
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

// ============================================
// SOCIAL BUTTON
// ============================================

export function SocialButton({ provider, onClick, size = 'md' }) {
  const providers = {
    google: { icon: 'G', color: '#db4437', label: 'Google' },
    facebook: { icon: 'f', color: '#4267B2', label: 'Facebook' },
    apple: { icon: '🍎', color: '#000', label: 'Apple' }
  }

  const sizes = {
    sm: { padding: '8px', fontSize: '14px' },
    md: { padding: '12px', fontSize: '16px' },
    lg: { padding: '16px', fontSize: '18px' }
  }

  const data = providers[provider]

  return (
    <button
      onClick={onClick}
      style={{
        width: '100%',
        padding: sizes[size].padding,
        backgroundColor: data.color,
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        fontSize: sizes[size].fontSize,
        fontWeight: 'bold',
        transition: 'all 0.2s ease'
      }}
    >
      <span>{data.icon}</span>
      <span>Continue with {data.label}</span>
    </button>
  )
}

// ============================================
// LOADING BUTTON
// ============================================

export function LoadingButton({ children, loading, variant = 'primary', size = 'md', onClick }) {
  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      loading={loading}
      disabled={loading}
    >
      {children}
    </Button>
  )
}

export default Button