import { motion } from 'framer-motion'

// ============================================
// SPINNER VARIANTS
// ============================================

const spinnerSizes = {
  xs: { width: '16px', height: '16px', borderWidth: '2px' },
  sm: { width: '24px', height: '24px', borderWidth: '2px' },
  md: { width: '32px', height: '32px', borderWidth: '3px' },
  lg: { width: '48px', height: '48px', borderWidth: '4px' },
  xl: { width: '64px', height: '64px', borderWidth: '4px' }
}

// ============================================
// MAIN SPINNER COMPONENT
// ============================================

export function Spinner({ size = 'md', color = '#f57d14', variant = 'circle', text = '' }) {
  const variants = {
    circle: {
      border: `${spinnerSizes[size].borderWidth}px solid rgba(245,125,20,0.1)`,
      borderTopColor: color,
      borderRadius: '50%'
    },
    dots: {
      display: 'flex',
      gap: '8px'
    },
    pulse: {
      borderRadius: '50%',
      backgroundColor: color
    }
  }

  if (variant === 'dots') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
        <div style={variants.dots}>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
              style={{
                width: spinnerSizes[size].width,
                height: spinnerSizes[size].height,
                backgroundColor: color,
                borderRadius: '50%'
              }}
            />
          ))}
        </div>
        {text && <span style={{ color: '#9ca3af', fontSize: '14px' }}>{text}</span>}
      </div>
    )
  }

  if (variant === 'pulse') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            width: spinnerSizes[size].width,
            height: spinnerSizes[size].height,
            backgroundColor: color,
            borderRadius: '50%'
          }}
        />
        {text && <span style={{ color: '#9ca3af', fontSize: '14px' }}>{text}</span>}
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        style={{
          width: spinnerSizes[size].width,
          height: spinnerSizes[size].height,
          ...variants.circle
        }}
      />
      {text && <span style={{ color: '#9ca3af', fontSize: '14px' }}>{text}</span>}
    </div>
  )
}

// ============================================
// LOADING OVERLAY
// ============================================

export function LoadingOverlay({ isVisible, message = 'Loading...' }) {
  if (!isVisible) return null

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      backdropFilter: 'blur(4px)'
    }}>
      <div style={{
        backgroundColor: '#1a1a23',
        borderRadius: '24px',
        padding: '32px',
        textAlign: 'center',
        minWidth: '200px'
      }}>
        <Spinner size="lg" />
        <p style={{ marginTop: '16px', color: '#9ca3af' }}>{message}</p>
      </div>
    </div>
  )
}

// ============================================
// SKELETON LOADER
// ============================================

export function Skeleton({ variant = 'text', width = '100%', height = '20px', count = 1, className = '' }) {
  const skeletons = Array(count).fill(0).map((_, i) => {
    const styles = {
      text: { width, height, borderRadius: '4px' },
      circle: { width: height, height, borderRadius: '50%' },
      rect: { width, height, borderRadius: '8px' },
      card: { width, height: '200px', borderRadius: '16px' }
    }

    return (
      <motion.div
        key={i}
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        style={{
          ...styles[variant],
          backgroundColor: '#2a2a35',
          marginBottom: i < count - 1 ? '12px' : 0
        }}
        className={className}
      />
    )
  })

  return <>{skeletons}</>
}

// ============================================
// PAGE LOADER
// ============================================

export function PageLoader() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: '#0a0a0f',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10000
    }}>
      <Spinner size="xl" />
    </div>
  )
}

// ============================================
// BUTTON LOADER
// ============================================

export function ButtonLoader({ size = 'sm' }) {
  const sizes = {
    sm: { width: '16px', height: '16px', borderWidth: '2px' },
    md: { width: '20px', height: '20px', borderWidth: '2px' },
    lg: { width: '24px', height: '24px', borderWidth: '3px' }
  }

  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
      style={{
        width: sizes[size].width,
        height: sizes[size].height,
        border: `${sizes[size].borderWidth}px solid rgba(255,255,255,0.3)`,
        borderTopColor: 'white',
        borderRadius: '50%'
      }}
    />
  )
}

// ============================================
// PROGRESS LOADER
// ============================================

export function ProgressLoader({ progress, showPercentage = true, height = 6 }) {
  return (
    <div style={{ width: '100%' }}>
      <div style={{
        backgroundColor: '#2a2a35',
        borderRadius: '999px',
        height: `${height}px`,
        overflow: 'hidden'
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
          style={{
            height: '100%',
            backgroundColor: '#f57d14',
            borderRadius: '999px'
          }}
        />
      </div>
      {showPercentage && (
        <div style={{ textAlign: 'right', marginTop: '4px', fontSize: '11px', color: '#9ca3af' }}>
          {progress}%
        </div>
      )}
    </div>
  )
}

// ============================================
// PULSE LOADER
// ============================================

export function PulseLoader({ size = 'md', count = 3 }) {
  const sizes = {
    sm: { width: '6px', height: '6px' },
    md: { width: '10px', height: '10px' },
    lg: { width: '14px', height: '14px' }
  }

  return (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center' }}>
      {Array(count).fill(0).map((_, i) => (
        <motion.div
          key={i}
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          style={{
            width: sizes[size].width,
            height: sizes[size].height,
            backgroundColor: '#f57d14',
            borderRadius: '50%'
          }}
        />
      ))}
    </div>
  )
}

// ============================================
// CONTENT LOADER
// ============================================

export function ContentLoader({ type = 'list', count = 5 }) {
  if (type === 'list') {
    return (
      <div style={{ width: '100%' }}>
        {Array(count).fill(0).map((_, i) => (
          <div key={i} style={{ marginBottom: '16px' }}>
            <Skeleton width="60%" height="16px" />
            <Skeleton width="80%" height="12px" style={{ marginTop: '8px' }} />
          </div>
        ))}
      </div>
    )
  }

  if (type === 'card') {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {Array(count).fill(0).map((_, i) => (
          <div key={i} style={{ backgroundColor: '#1a1a23', borderRadius: '16px', padding: '16px' }}>
            <Skeleton variant="circle" height="60px" />
            <Skeleton width="70%" height="16px" style={{ marginTop: '12px' }} />
            <Skeleton width="90%" height="12px" style={{ marginTop: '8px' }} />
            <Skeleton width="50%" height="12px" style={{ marginTop: '8px' }} />
          </div>
        ))}
      </div>
    )
  }

  if (type === 'profile') {
    return (
      <div style={{ textAlign: 'center' }}>
        <Skeleton variant="circle" height="100px" style={{ margin: '0 auto' }} />
        <Skeleton width="60%" height="24px" style={{ margin: '16px auto' }} />
        <Skeleton width="40%" height="16px" style={{ margin: '0 auto' }} />
        <div style={{ marginTop: '24px' }}>
          <Skeleton width="100%" height="48px" />
          <Skeleton width="100%" height="48px" style={{ marginTop: '12px' }} />
          <Skeleton width="100%" height="48px" style={{ marginTop: '12px' }} />
        </div>
      </div>
    )
  }

  return null
}

export default Spinner