import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ============================================
// INPUT VARIANTS
// ============================================

const inputVariants = {
  default: {
    backgroundColor: '#0a0a0f',
    border: '1px solid #2a2a35',
    borderRadius: '12px'
  },
  filled: {
    backgroundColor: '#1a1a23',
    border: 'none',
    borderRadius: '12px'
  },
  outline: {
    backgroundColor: 'transparent',
    border: '2px solid #2a2a35',
    borderRadius: '12px'
  },
  underlined: {
    backgroundColor: 'transparent',
    border: 'none',
    borderBottom: '2px solid #2a2a35',
    borderRadius: '0px'
  }
}

// ============================================
// MAIN INPUT COMPONENT
// ============================================

export function Input({
  label,
  error,
  success,
  helper,
  icon,
  iconPosition = 'left',
  variant = 'default',
  size = 'md',
  fullWidth = true,
  required = false,
  disabled = false,
  value,
  onChange,
  onBlur,
  onFocus,
  type = 'text',
  placeholder,
  name,
  id,
  className,
  style,
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const sizes = {
    sm: { padding: '8px 12px', fontSize: '13px' },
    md: { padding: '12px 16px', fontSize: '14px' },
    lg: { padding: '16px 20px', fontSize: '16px' }
  }

  const inputType = type === 'password' && showPassword ? 'text' : type

  const baseStyle = {
    ...inputVariants[variant],
    ...sizes[size],
    width: fullWidth ? '100%' : 'auto',
    color: 'white',
    outline: 'none',
    transition: 'all 0.2s ease',
    fontFamily: 'inherit',
    ...style
  }

  const focusStyle = {
    borderColor: error ? '#ef4444' : success ? '#10b981' : '#f57d14',
    boxShadow: `0 0 0 2px ${error ? 'rgba(239,68,68,0.2)' : success ? 'rgba(16,185,129,0.2)' : 'rgba(245,125,20,0.2)'}`
  }

  return (
    <div style={{ marginBottom: '16px', width: fullWidth ? '100%' : 'auto' }} className={className}>
      {label && (
        <label style={{
          display: 'block',
          marginBottom: '8px',
          fontSize: '13px',
          color: '#9ca3af',
          fontWeight: '500'
        }}>
          {label}
          {required && <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span>}
        </label>
      )}
      
      <div style={{ position: 'relative' }}>
        {icon && iconPosition === 'left' && (
          <span style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#9ca3af',
            fontSize: '18px'
          }}>
            {icon}
          </span>
        )}
        
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          onBlur={(e) => {
            setIsFocused(false)
            if (onBlur) onBlur(e)
          }}
          onFocus={(e) => {
            setIsFocused(true)
            if (onFocus) onFocus(e)
          }}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          name={name}
          id={id || name}
          style={{
            ...baseStyle,
            ...(isFocused ? focusStyle : {}),
            ...(icon && iconPosition === 'left' ? { paddingLeft: '40px' } : {}),
            ...(type === 'password' ? { paddingRight: '40px' } : {}),
            ...(error ? { borderColor: '#ef4444' } : {}),
            ...(success ? { borderColor: '#10b981' } : {})
          }}
          {...props}
        />
        
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              color: '#9ca3af',
              cursor: 'pointer',
              fontSize: '18px'
            }}
          >
            {showPassword ? '👁️' : '🔒'}
          </button>
        )}
      </div>
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}
        >
          {error}
        </motion.p>
      )}
      
      {success && !error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ color: '#10b981', fontSize: '11px', marginTop: '4px' }}
        >
          {success}
        </motion.p>
      )}
      
      {helper && !error && !success && (
        <p style={{ color: '#9ca3af', fontSize: '11px', marginTop: '4px' }}>
          {helper}
        </p>
      )}
    </div>
  )
}

// ============================================
// SEARCH INPUT
// ============================================

export function SearchInput({ value, onChange, placeholder = 'Search...', onSearch, isLoading = false }) {
  return (
    <Input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      icon="🔍"
      onKeyPress={(e) => {
        if (e.key === 'Enter' && onSearch) onSearch()
      }}
    />
  )
}

// ============================================
// PHONE INPUT
// ============================================

export function PhoneInput({ value, onChange, error }) {
  const formatPhoneNumber = (value) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 3) return numbers
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`
  }

  return (
    <Input
      label="Phone Number"
      value={value}
      onChange={(e) => onChange(formatPhoneNumber(e.target.value))}
      placeholder="091-234-5678"
      icon="📱"
      error={error}
    />
  )
}

// ============================================
// AMOUNT INPUT
// ============================================

export function AmountInput({ value, onChange, label = 'Amount (ETB)', min = 0, max = 1000 }) {
  return (
    <div>
      <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: '#9ca3af' }}>{label}</label>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          onClick={() => onChange(Math.max(min, value - 10))}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            backgroundColor: '#1a1a23',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '20px'
          }}
        >
          -
        </button>
        <Input
          type="number"
          value={value}
          onChange={(e) => onChange(Math.min(max, Math.max(min, parseInt(e.target.value) || 0)))}
          style={{ textAlign: 'center', fontSize: '18px', fontWeight: 'bold' }}
        />
        <button
          onClick={() => onChange(Math.min(max, value + 10))}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            backgroundColor: '#1a1a23',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '20px'
          }}
        >
          +
        </button>
      </div>
    </div>
  )
}

// ============================================
// TEXTAREA
// ============================================

export function Textarea({ label, value, onChange, placeholder, rows = 4, error }) {
  return (
    <div style={{ marginBottom: '16px' }}>
      {label && <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: '#9ca3af' }}>{label}</label>}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        style={{
          width: '100%',
          backgroundColor: '#0a0a0f',
          border: error ? '1px solid #ef4444' : '1px solid #2a2a35',
          borderRadius: '12px',
          padding: '12px',
          color: 'white',
          fontFamily: 'inherit',
          resize: 'vertical'
        }}
      />
      {error && <p style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{error}</p>}
    </div>
  )
}

// ============================================
// PIN INPUT
// ============================================

export function PinInput({ length = 4, value, onChange, error }) {
  const digits = value.toString().padEnd(length, ' ').split('')

  const handleChange = (index, digit) => {
    if (!/^\d*$/.test(digit)) return
    const newDigits = [...digits]
    newDigits[index] = digit
    const pinValue = newDigits.join('').trim()
    onChange(pinValue)
    
    if (digit && index < length - 1) {
      document.getElementById(`pin-${index + 1}`)?.focus()
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        {Array(length).fill(0).map((_, index) => (
          <input
            key={index}
            id={`pin-${index}`}
            type="password"
            maxLength="1"
            value={digits[index] === ' ' ? '' : digits[index]}
            onChange={(e) => handleChange(index, e.target.value)}
            style={{
              width: '50px',
              height: '50px',
              textAlign: 'center',
              fontSize: '20px',
              fontWeight: 'bold',
              backgroundColor: '#0a0a0f',
              border: error ? '1px solid #ef4444' : '1px solid #2a2a35',
              borderRadius: '12px',
              color: 'white'
            }}
          />
        ))}
      </div>
      {error && <p style={{ color: '#ef4444', fontSize: '11px', textAlign: 'center', marginTop: '8px' }}>{error}</p>}
    </div>
  )
}

// ============================================
// SLIDER INPUT
// ============================================

export function SliderInput({ label, value, onChange, min, max, step = 1, showValue = true }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <label style={{ fontSize: '13px', color: '#9ca3af' }}>{label}</label>
        {showValue && <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#f57d14' }}>{value}</span>}
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        style={{
          width: '100%',
          height: '4px',
          backgroundColor: '#2a2a35',
          borderRadius: '2px',
          WebkitAppearance: 'none'
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px', fontSize: '11px', color: '#9ca3af' }}>
        <span>ETB {min}</span>
        <span>ETB {max}</span>
      </div>
    </div>
  )
}

export default Input