import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    try {
      const user = await login(email, password)
      // Redirect based on role
      if (user.role === 'driver') {
        navigate('/driver-dashboard')
      } else if (user.role === 'admin') {
        navigate('/admin-dashboard')
      } else {
        navigate('/booking')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Demo credentials
  const demoCredentials = [
    { role: 'Rider', email: 'rider@addisride.com', password: '123456' },
    { role: 'Driver', email: 'driver@addisride.com', password: '123456' },
    { role: 'Admin', email: 'admin@addisride.com', password: '123456' }
  ]

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0a0a0f',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          maxWidth: '400px',
          width: '100%',
          backgroundColor: '#1a1a23',
          borderRadius: '24px',
          padding: '32px',
          border: '1px solid #2a2a35'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '48px', marginBottom: '8px' }}>🚖</div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>Welcome Back</h1>
          <p style={{ fontSize: '14px', color: '#9ca3af' }}>Sign in to continue</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              style={{
                width: '100%',
                backgroundColor: '#0a0a0f',
                border: '1px solid #2a2a35',
                borderRadius: '12px',
                padding: '12px',
                color: 'white'
              }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              style={{
                width: '100%',
                backgroundColor: '#0a0a0f',
                border: '1px solid #2a2a35',
                borderRadius: '12px',
                padding: '12px',
                color: 'white'
              }}
            />
          </div>

          {error && (
            <div style={{ color: '#ef4444', fontSize: '13px', marginBottom: '16px', textAlign: 'center' }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              backgroundColor: '#f57d14',
              color: 'black',
              fontWeight: 'bold',
              padding: '14px',
              borderRadius: '12px',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1
            }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <span style={{ color: '#9ca3af', fontSize: '13px' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#f57d14', textDecoration: 'none' }}>
              Sign up
            </Link>
          </span>
        </div>

        {/* Demo Credentials */}
        <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #2a2a35' }}>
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
                }}
                style={{
                  backgroundColor: '#0a0a0f',
                  border: '1px solid #2a2a35',
                  borderRadius: '8px',
                  padding: '6px',
                  fontSize: '11px',
                  color: '#f57d14',
                  cursor: 'pointer'
                }}
              >
                {cred.role}: {cred.email}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}