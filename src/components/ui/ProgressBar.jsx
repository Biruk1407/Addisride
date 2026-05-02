import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

// ============================================
// PROGRESS BAR VARIANTS
// ============================================

const progressVariants = {
  primary: { backgroundColor: '#f57d14' },
  success: { backgroundColor: '#10b981' },
  danger: { backgroundColor: '#ef4444' },
  warning: { backgroundColor: '#f59e0b' },
  info: { backgroundColor: '#3b82f6' },
  gradient: { background: 'linear-gradient(90deg, #f57d14, #d97706)' }
}

// ============================================
// PROGRESS BAR SIZES
// ============================================

const progressSizes = {
  xs: { height: 2 },
  sm: { height: 4 },
  md: { height: 6 },
  lg: { height: 8 },
  xl: { height: 10 }
}

// ============================================
// MAIN PROGRESS BAR COMPONENT
// ============================================

export function ProgressBar({
  value,
  max = 100,
  variant = 'primary',
  size = 'md',
  showLabel = false,
  labelPosition = 'right',
  animated = true,
  striped = false,
  rounded = true,
  className = '',
  style = {}
}) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div style={{ width: '100%', ...style }} className={className}>
      {showLabel && labelPosition === 'top' && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontSize: '12px', color: '#9ca3af' }}>Progress</span>
          <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#f57d14' }}>{Math.round(percentage)}%</span>
        </div>
      )}
      
      <div style={{
        backgroundColor: '#2a2a35',
        borderRadius: rounded ? '9999px' : '0',
        height: progressSizes[size].height,
        overflow: 'hidden'
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: animated ? 0.5 : 0 }}
          style={{
            ...progressVariants[variant],
            height: '100%',
            borderRadius: rounded ? '9999px' : '0',
            ...(striped && {
              backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.15) 75%, transparent 75%, transparent)',
              backgroundSize: '20px 20px'
            })
          }}
        />
      </div>
      
      {showLabel && labelPosition === 'bottom' && (
        <div style={{ marginTop: '4px', textAlign: 'right' }}>
          <span style={{ fontSize: '11px', color: '#9ca3af' }}>{Math.round(percentage)}%</span>
        </div>
      )}
      
      {showLabel && labelPosition === 'right' && (
        <span style={{ marginLeft: '8px', fontSize: '12px', fontWeight: 'bold', color: '#f57d14' }}>
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  )
}

// ============================================
// CIRCULAR PROGRESS
// ============================================

export function CircularProgress({ value, max = 100, size = 80, strokeWidth = 8, variant = 'primary', showLabel = true }) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#2a2a35"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={progressVariants[variant].backgroundColor || '#f57d14'}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 0.5s ease'
          }}
        />
      </svg>
      {showLabel && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: size / 4, fontWeight: 'bold', color: '#f57d14' }}>
            {Math.round(percentage)}%
          </span>
        </div>
      )}
    </div>
  )
}

// ============================================
// STEP PROGRESS
// ============================================

export function StepProgress({ steps, currentStep, onStepClick }) {
  const progress = (currentStep / (steps.length - 1)) * 100

  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute',
        top: '50%',
        left: 0,
        right: 0,
        height: '2px',
        backgroundColor: '#2a2a35',
        transform: 'translateY(-50%)'
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          style={{
            height: '100%',
            backgroundColor: '#f57d14'
          }}
        />
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isActive = index === currentStep
          
          return (
            <div
              key={index}
              onClick={() => onStepClick?.(index)}
              style={{
                cursor: onStepClick ? 'pointer' : 'default',
                textAlign: 'center',
                flex: 1
              }}
            >
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: isCompleted ? '#10b981' : isActive ? '#f57d14' : '#2a2a35',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                color: isCompleted || isActive ? 'black' : 'white',
                fontWeight: 'bold',
                transition: 'all 0.2s'
              }}>
                {isCompleted ? '✓' : index + 1}
              </div>
              <div style={{
                marginTop: '8px',
                fontSize: '11px',
                color: isActive ? '#f57d14' : '#9ca3af'
              }}>
                {step.label}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ============================================
// ANIMATED PROGRESS
// ============================================

export function AnimatedProgress({ value, max = 100, duration = 2000, onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const target = (value / max) * 100
    let start = 0
    const increment = target / (duration / 16)
    
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setProgress(target)
        clearInterval(timer)
        if (onComplete) onComplete()
      } else {
        setProgress(start)
      }
    }, 16)
    
    return () => clearInterval(timer)
  }, [value, max, duration, onComplete])

  return <ProgressBar value={progress} max={100} animated={false} />
}

export default ProgressBar