import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, LogIn, Fingerprint } from 'lucide-react'

// ============================================
// LOGIN FORM COMPONENT
// ============================================

export function LoginForm({ onSubmit, onForgotPassword, onRegister, isLoading = false }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [useBiometric, setUseBiometric] = useState(false)
  const [isBiometricSupported, setIsBiometricSupported] = useState(false)

  // Check biometric support on mount
  useState(() => {
    // Check if biometric is available (simulated for demo)
    const hasBiometric = window.PublicKeyCredential && 
      typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === 'function'
    setIsBiometricSupported(hasBiometric)
  }, [])

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!value) return 'Email is required'
    if (!emailRegex.test(value)) return 'Please enter a valid email address'
    return ''
  }

  const validatePassword = (value) => {
    if (!value) return 'Password is required'
    if (value.length < 6) return 'Password must be at least 6 characters'
    return ''
  }

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true })
    
    let error = ''
    if (field === 'email') error = validateEmail(email)
    if (field === 'password') error = validatePassword(password)
    
    if (error) {
      setErrors({ ...errors, [field]: error })
    } else {
      const newErrors = { ...errors }
      delete newErrors[field]
      setErrors(newErrors)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const emailError = validateEmail(email)
    const passwordError = validatePassword(password)
    
    setTouched({ email: true, password: true })
    
    if (emailError || passwordError) {
      setErrors({
        email: emailError,
        password: passwordError
      })
      return
    }
    
    await onSubmit({ email, password, rememberMe })
  }

  const handleBiometricLogin = async () => {
    setUseBiometric(true)
    // Simulate biometric authentication
    setTimeout(() => {
      // Simulated biometric success
      onSubmit({ 
        email: 'rider@addisride.com', 
        password: '123456', 
        rememberMe,
        biometric: true 
      })
      setUseBiometric(false)
    }, 1500)
  }

  // Demo credentials
  const demoCredentials = [
    { role: 'Rider', email: 'rider@addisride.com', password: '123456' },
    { role: 'Driver', email: 'driver@addisride.com', password: '123456' },
    { role: 'Admin', email: 'admin@addisride.com', password: '123456' }
  ]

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
        maxWidth: '400px'
      }}
    >
      {/* Logo/Header */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>🚖</div>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>Welcome Back</h1>
        <p style={{ fontSize: '13px', color: '#9ca3af' }}>Sign in to continue to AddisRide</p>
      </div>

      {/* Biometric Login Button */}
      {isBiometricSupported && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleBiometricLogin}
          disabled={useBiometric}
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: '#0a0a0f',
            border: '1px solid #2a2a35',
            borderRadius: '16px',
            color: '#f57d14',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            cursor: useBiometric ? 'not-allowed' : 'pointer',
            marginBottom: '24px',
            opacity: useBiometric ? 0.6 : 1
          }}
        >
          <Fingerprint size={20} />
          <span>{useBiometric ? 'Authenticating...' : 'Login with Fingerprint'}</span>
        </motion.button>
      )}

      {/* Divider */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px', 
        marginBottom: '24px',
        color: '#2a2a35'
      }}>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#2a2a35' }} />
        <span style={{ fontSize: '12px', color: '#9ca3af' }}>OR</span>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#2a2a35' }} />
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit}>
        {/* Email Field */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
            Email Address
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
                outline: 'none',
                transition: 'all 0.2s'
              }}
            />
          </div>
          {errors.email && touched.email && (
            <p style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.email}</p>
          )}
        </div>

        {/* Password Field */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
            Password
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => handleBlur('password')}
              placeholder="Enter your password"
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
          {errors.password && touched.password && (
            <p style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.password}</p>
          )}
        </div>

        {/* Remember Me & Forgot Password */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              style={{ width: '16px', height: '16px', cursor: 'pointer' }}
            />
            <span style={{ fontSize: '13px', color: '#9ca3af' }}>Remember me</span>
          </label>
          <button
            type="button"
            onClick={onForgotPassword}
            style={{
              background: 'none',
              border: 'none',
              color: '#f57d14',
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            Forgot Password?
          </button>
        </div>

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
            <span>⏳ Signing in...</span>
          ) : (
            <>
              <LogIn size={18} />
              Sign In
            </>
          )}
        </motion.button>
      </form>

      {/* Demo Credentials */}
      <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #2a2a35' }}>
        <p style={{ fontSize: '11px', color: '#9ca3af', textAlign: 'center', marginBottom: '12px' }}>
          Demo Credentials:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {demoCredentials.map(cred => (
            <button
              key={cred.role}
              onClick={() => {
                setEmail(cred.email)
                setPassword(cred.password)
                setTouched({})
                setErrors({})
              }}
              style={{
                padding: '8px 12px',
                backgroundColor: '#0a0a0f',
                border: '1px solid #2a2a35',
                borderRadius: '10px',
                fontSize: '12px',
                color: '#f57d14',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>{cred.role}</span>
              <span style={{ fontSize: '10px', color: '#9ca3af' }}>{cred.email}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Register Link */}
      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <p style={{ fontSize: '13px', color: '#9ca3af' }}>
          Don't have an account?{' '}
          <button
            onClick={onRegister}
            style={{
              background: 'none',
              border: 'none',
              color: '#f57d14',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Sign up
          </button>
        </p>
      </div>
    </motion.div>
  )
}

export default LoginForm