import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Lock, Eye, EyeOff, Phone, UserPlus, Check, X } from 'lucide-react'

// ============================================
// REGISTER FORM COMPONENT
// ============================================

export function RegisterForm({ onSubmit, onLogin, isLoading = false }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  })
  
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: '', color: '#ef4444' })

  const validateName = (value) => {
    if (!value) return 'Name is required'
    if (value.length < 2) return 'Name must be at least 2 characters'
    if (value.length > 50) return 'Name must be less than 50 characters'
    return ''
  }

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!value) return 'Email is required'
    if (!emailRegex.test(value)) return 'Please enter a valid email address'
    return ''
  }

  const validatePhone = (value) => {
    const phoneRegex = /^09[0-9]{8}$/
    if (!value) return '' // Phone is optional
    if (!phoneRegex.test(value.replace(/\D/g, ''))) return 'Phone must be 09XXXXXXXX format'
    return ''
  }

  const validatePasswordStrength = (value) => {
    if (!value) return ''
    
    let score = 0
    if (value.length >= 8) score++
    if (value.length >= 12) score++
    if (/[A-Z]/.test(value)) score++
    if (/[0-9]/.test(value)) score++
    if (/[!@#$%^&*(),.?":{}|<>]/.test(value)) score++
    
    let label = ''
    let color = ''
    
    if (score <= 2) {
      label = 'Weak'
      color = '#ef4444'
    } else if (score <= 4) {
      label = 'Medium'
      color = '#f59e0b'
    } else {
      label = 'Strong'
      color = '#10b981'
    }
    
    setPasswordStrength({ score, label, color })
    return ''
  }

  const validatePassword = (value) => {
    if (!value) return 'Password is required'
    if (value.length < 6) return 'Password must be at least 6 characters'
    return ''
  }

  const validateConfirmPassword = (value) => {
    if (!value) return 'Please confirm your password'
    if (value !== formData.password) return 'Passwords do not match'
    return ''
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    
    if (field === 'password') {
      validatePasswordStrength(value)
      if (formData.confirmPassword) {
        const confirmError = validateConfirmPassword(formData.confirmPassword)
        setErrors(prev => ({ ...prev, confirmPassword: confirmError }))
      }
    }
    
    if (field === 'confirmPassword') {
      const error = validateConfirmPassword(value)
      setErrors(prev => ({ ...prev, confirmPassword: error }))
    }
    
    if (touched[field]) {
      let error = ''
      switch(field) {
        case 'name': error = validateName(value); break
        case 'email': error = validateEmail(value); break
        case 'phone': error = validatePhone(value); break
        case 'password': error = validatePassword(value); break
      }
      setErrors(prev => ({ ...prev, [field]: error }))
    }
  }

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }))
    
    let error = ''
    switch(field) {
      case 'name': error = validateName(formData.name); break
      case 'email': error = validateEmail(formData.email); break
      case 'phone': error = validatePhone(formData.phone); break
      case 'password': error = validatePassword(formData.password); break
      case 'confirmPassword': error = validateConfirmPassword(formData.confirmPassword); break
    }
    
    setErrors(prev => ({ ...prev, [field]: error }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate all fields
    const nameError = validateName(formData.name)
    const emailError = validateEmail(formData.email)
    const phoneError = validatePhone(formData.phone)
    const passwordError = validatePassword(formData.password)
    const confirmError = validateConfirmPassword(formData.confirmPassword)
    
    setTouched({
      name: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true
    })
    
    setErrors({
      name: nameError,
      email: emailError,
      phone: phoneError,
      password: passwordError,
      confirmPassword: confirmError
    })
    
    if (nameError || emailError || passwordError || confirmError) {
      return
    }
    
    if (!formData.agreeToTerms) {
      alert('Please agree to the Terms and Conditions')
      return
    }
    
    await onSubmit({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password
    })
  }

  const getPasswordStrengthIcon = () => {
    if (passwordStrength.score <= 2) return '🔴'
    if (passwordStrength.score <= 4) return '🟡'
    return '🟢'
  }

  const PasswordRequirement = ({ met, text }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: met ? '#10b981' : '#6b7280' }}>
      {met ? <Check size={12} /> : <X size={12} />}
      <span>{text}</span>
    </div>
  )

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
        maxWidth: '450px',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>🚖</div>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>Create Account</h1>
        <p style={{ fontSize: '13px', color: '#9ca3af' }}>Join AddisRide today</p>
      </div>

      {/* Registration Form */}
      <form onSubmit={handleSubmit}>
        {/* Full Name */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
            Full Name <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <div style={{ position: 'relative' }}>
            <User size={18} style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af'
            }} />
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              placeholder="Enter your full name"
              style={{
                width: '100%',
                padding: '14px 14px 14px 42px',
                backgroundColor: '#0a0a0f',
                border: errors.name && touched.name ? '1px solid #ef4444' : '1px solid #2a2a35',
                borderRadius: '14px',
                color: 'white',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>
          {errors.name && touched.name && (
            <p style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
            Email Address <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <div style={{ position: 'relative' }}>
            <Mail size={18} style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af'
            }} />
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              placeholder="you@example.com"
              style={{
                width: '100%',
                padding: '14px 14px 14px 42px',
                backgroundColor: '#0a0a0f',
                border: errors.email && touched.email ? '1px solid #ef4444' : '1px solid #2a2a35',
                borderRadius: '14px',
                color: 'white',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>
          {errors.email && touched.email && (
            <p style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.email}</p>
          )}
        </div>

        {/* Phone (Optional) */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
            Phone Number <span style={{ color: '#9ca3af', fontSize: '11px' }}>(Optional)</span>
          </label>
          <div style={{ position: 'relative' }}>
            <Phone size={18} style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af'
            }} />
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              onBlur={() => handleBlur('phone')}
              placeholder="09XXXXXXXX"
              style={{
                width: '100%',
                padding: '14px 14px 14px 42px',
                backgroundColor: '#0a0a0f',
                border: errors.phone && touched.phone ? '1px solid #ef4444' : '1px solid #2a2a35',
                borderRadius: '14px',
                color: 'white',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>
          {errors.phone && touched.phone && (
            <p style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.phone}</p>
          )}
        </div>

        {/* Password */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
            Password <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af'
            }} />
            <input
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              onBlur={() => handleBlur('password')}
              placeholder="Create a password"
              style={{
                width: '100%',
                padding: '14px 14px 14px 42px',
                backgroundColor: '#0a0a0f',
                border: errors.password && touched.password ? '1px solid #ef4444' : '1px solid #2a2a35',
                borderRadius: '14px',
                color: 'white',
                fontSize: '14px',
                outline: 'none',
                paddingRight: '42px'
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute',
                right: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: '#9ca3af',
                cursor: 'pointer'
              }}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          
          {/* Password Strength Indicator */}
          {formData.password && (
            <div style={{ marginTop: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <div style={{ flex: 1, height: '4px', backgroundColor: '#2a2a35', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${(passwordStrength.score / 6) * 100}%`,
                    height: '100%',
                    backgroundColor: passwordStrength.color,
                    transition: 'width 0.3s'
                  }} />
                </div>
                <span style={{ fontSize: '11px', color: passwordStrength.color }}>
                  {getPasswordStrengthIcon()} {passwordStrength.label}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6px' }}>
                <PasswordRequirement met={formData.password.length >= 8} text="At least 8 characters" />
                <PasswordRequirement met={/[A-Z]/.test(formData.password)} text="Uppercase letter" />
                <PasswordRequirement met={/[0-9]/.test(formData.password)} text="Number" />
                <PasswordRequirement met={/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)} text="Special character" />
              </div>
            </div>
          )}
          {errors.password && touched.password && (
            <p style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
            Confirm Password <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af'
            }} />
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              onBlur={() => handleBlur('confirmPassword')}
              placeholder="Confirm your password"
              style={{
                width: '100%',
                padding: '14px 14px 14px 42px',
                backgroundColor: '#0a0a0f',
                border: errors.confirmPassword && touched.confirmPassword ? '1px solid #ef4444' : '1px solid #2a2a35',
                borderRadius: '14px',
                color: 'white',
                fontSize: '14px',
                outline: 'none',
                paddingRight: '42px'
              }}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              style={{
                position: 'absolute',
                right: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: '#9ca3af',
                cursor: 'pointer'
              }}
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.confirmPassword && touched.confirmPassword && (
            <p style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.confirmPassword}</p>
          )}
        </div>

        {/* Terms and Conditions */}
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '24px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={formData.agreeToTerms}
            onChange={(e) => setFormData(prev => ({ ...prev, agreeToTerms: e.target.checked }))}
            style={{ marginTop: '2px', width: '16px', height: '16px', cursor: 'pointer' }}
          />
          <span style={{ fontSize: '12px', color: '#9ca3af' }}>
            I agree to the{' '}
            <button type="button" style={{ color: '#f57d14', background: 'none', border: 'none', cursor: 'pointer' }}>
              Terms of Service
            </button>
            {' '}and{' '}
            <button type="button" style={{ color: '#f57d14', background: 'none', border: 'none', cursor: 'pointer' }}>
              Privacy Policy
            </button>
          </span>
        </label>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: '#f57d14',
            border: 'none',
            borderRadius: '14px',
            color: 'black',
            fontWeight: 'bold',
            fontSize: '16px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            opacity: isLoading ? 0.7 : 1
          }}
        >
          {isLoading ? (
            <span>⏳ Creating account...</span>
          ) : (
            <>
              <UserPlus size={18} />
              Sign Up
            </>
          )}
        </motion.button>
      </form>

      {/* Login Link */}
      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <p style={{ fontSize: '13px', color: '#9ca3af' }}>
          Already have an account?{' '}
          <button
            onClick={onLogin}
            style={{
              background: 'none',
              border: 'none',
              color: '#f57d14',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Sign in
          </button>
        </p>
      </div>
    </motion.div>
  )
}

export default RegisterForm