import { useState, useEffect, useCallback, useContext, createContext } from 'react'
import { useNavigate } from 'react-router-dom'

// ============================================
// AUTH CONTEXT
// ============================================

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// ============================================
// AUTH PROVIDER
// ============================================

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [permissions, setPermissions] = useState([])
  const [sessionTimeout, setSessionTimeout] = useState(null)
  const [rememberMe, setRememberMe] = useState(false)
  
  // Session timeout in milliseconds (30 minutes)
  const SESSION_TIMEOUT = 30 * 60 * 1000
  
  // Mock users database
  const users = [
    { 
      id: 1, 
      email: 'rider@addisride.com', 
      password: '123456', 
      name: 'Biruk Tesfaye',
      role: 'rider',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      phone: '+251-911-123456',
      permissions: ['ride:book', 'ride:history', 'payment:make', 'profile:view']
    },
    { 
      id: 2, 
      email: 'driver@addisride.com', 
      password: '123456', 
      name: 'Abebe Tilahun',
      role: 'driver',
      avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
      phone: '+251-922-234567',
      carModel: 'Toyota Corolla',
      plateNumber: 'AA-1234',
      permissions: ['ride:accept', 'ride:complete', 'earnings:view', 'profile:edit']
    },
    { 
      id: 3, 
      email: 'admin@addisride.com', 
      password: '123456', 
      name: 'Admin User',
      role: 'admin',
      avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
      phone: '+251-933-345678',
      permissions: ['*'] // Wildcard for all permissions
    }
  ]
  
  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      const storedUser = localStorage.getItem('addisride_user')
      const storedRememberMe = localStorage.getItem('addisride_remember') === 'true'
      
      if (storedUser && storedRememberMe) {
        try {
          const userData = JSON.parse(storedUser)
          setUser(userData)
          setIsAuthenticated(true)
          setPermissions(userData.permissions || [])
          startSessionTimer()
        } catch (err) {
          console.error('Failed to restore session:', err)
        }
      }
      setIsLoading(false)
    }
    
    checkSession()
  }, [])
  
  // Start session timeout timer
  const startSessionTimer = useCallback(() => {
    if (sessionTimeout) clearTimeout(sessionTimeout)
    
    const timer = setTimeout(() => {
      if (rememberMe) {
        // Refresh session instead of logging out
        refreshSession()
      } else {
        logout('Session expired. Please login again.')
      }
    }, SESSION_TIMEOUT)
    
    setSessionTimeout(timer)
  }, [rememberMe, sessionTimeout])
  
  // Refresh session (keep user logged in)
  const refreshSession = useCallback(() => {
    if (sessionTimeout) clearTimeout(sessionTimeout)
    startSessionTimer()
    
    // Update last active timestamp
    if (user) {
      const updatedUser = { ...user, lastActive: new Date().toISOString() }
      setUser(updatedUser)
      if (rememberMe) {
        localStorage.setItem('addisride_user', JSON.stringify(updatedUser))
      }
    }
  }, [sessionTimeout, startSessionTimer, user, rememberMe])
  
  // Login function
  const login = useCallback(async (email, password, remember = false) => {
    setError(null)
    setIsLoading(true)
    
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const foundUser = users.find(u => u.email === email && u.password === password)
        
        if (foundUser) {
          const { password: _, ...userWithoutPassword } = foundUser
          const userWithTimestamp = {
            ...userWithoutPassword,
            lastLogin: new Date().toISOString(),
            lastActive: new Date().toISOString()
          }
          
          setUser(userWithTimestamp)
          setIsAuthenticated(true)
          setPermissions(userWithTimestamp.permissions || [])
          setRememberMe(remember)
          
          if (remember) {
            localStorage.setItem('addisride_user', JSON.stringify(userWithTimestamp))
            localStorage.setItem('addisride_remember', 'true')
          }
          
          startSessionTimer()
          resolve(userWithTimestamp)
        } else {
          setError('Invalid email or password')
          reject(new Error('Invalid email or password'))
        }
        
        setIsLoading(false)
      }, 1000)
    })
  }, [startSessionTimer])
  
  // Register function
  const register = useCallback(async (userData) => {
    setError(null)
    setIsLoading(true)
    
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Check if user already exists
        const existingUser = users.find(u => u.email === userData.email)
        if (existingUser) {
          setError('Email already registered')
          reject(new Error('Email already registered'))
          setIsLoading(false)
          return
        }
        
        // Create new user
        const newUser = {
          id: users.length + 1,
          email: userData.email,
          name: userData.name,
          role: 'rider',
          avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/1.jpg`,
          phone: userData.phone || '',
          permissions: ['ride:book', 'ride:history', 'payment:make', 'profile:view'],
          createdAt: new Date().toISOString()
        }
        
        users.push({ ...newUser, password: userData.password })
        
        const { password: _, ...userWithoutPassword } = newUser
        setUser(userWithoutPassword)
        setIsAuthenticated(true)
        setPermissions(userWithoutPassword.permissions)
        
        localStorage.setItem('addisride_user', JSON.stringify(userWithoutPassword))
        
        startSessionTimer()
        resolve(userWithoutPassword)
        setIsLoading(false)
      }, 1000)
    })
  }, [startSessionTimer])
  
  // Logout function
  const logout = useCallback((reason = null) => {
    if (sessionTimeout) clearTimeout(sessionTimeout)
    
    setUser(null)
    setIsAuthenticated(false)
    setPermissions([])
    setRememberMe(false)
    
    localStorage.removeItem('addisride_user')
    localStorage.removeItem('addisride_remember')
    
    if (reason) {
      console.log(`Logout reason: ${reason}`)
    }
  }, [sessionTimeout])
  
  // Update user profile
  const updateUser = useCallback(async (updates) => {
    if (!user) throw new Error('No user logged in')
    
    setError(null)
    setIsLoading(true)
    
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const updatedUser = { ...user, ...updates, updatedAt: new Date().toISOString() }
        setUser(updatedUser)
        
        if (rememberMe) {
          localStorage.setItem('addisride_user', JSON.stringify(updatedUser))
        }
        
        resolve(updatedUser)
        setIsLoading(false)
      }, 500)
    })
  }, [user, rememberMe])
  
  // Change password
  const changePassword = useCallback(async (oldPassword, newPassword) => {
    if (!user) throw new Error('No user logged in')
    
    setError(null)
    setIsLoading(true)
    
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Find user in mock database
        const userIndex = users.findIndex(u => u.id === user.id)
        
        if (userIndex === -1) {
          reject(new Error('User not found'))
          setIsLoading(false)
          return
        }
        
        if (users[userIndex].password !== oldPassword) {
          reject(new Error('Current password is incorrect'))
          setIsLoading(false)
          return
        }
        
        users[userIndex].password = newPassword
        resolve({ message: 'Password changed successfully' })
        setIsLoading(false)
      }, 500)
    })
  }, [user])
  
  // Reset password (forgot password flow)
  const resetPassword = useCallback(async (email) => {
    setError(null)
    setIsLoading(true)
    
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const existingUser = users.find(u => u.email === email)
        
        if (!existingUser) {
          reject(new Error('Email not found'))
          setIsLoading(false)
          return
        }
        
        // In real app, send email with reset link
        resolve({ message: 'Password reset link sent to your email' })
        setIsLoading(false)
      }, 1000)
    })
  }, [])
  
  // Check if user has specific permission
  const hasPermission = useCallback((permission) => {
    if (permissions.includes('*')) return true
    return permissions.includes(permission)
  }, [permissions])
  
  // Check if user has any of the given permissions
  const hasAnyPermission = useCallback((permissionList) => {
    if (permissions.includes('*')) return true
    return permissionList.some(p => permissions.includes(p))
  }, [permissions])
  
  // Check if user has all of the given permissions
  const hasAllPermissions = useCallback((permissionList) => {
    if (permissions.includes('*')) return true
    return permissionList.every(p => permissions.includes(p))
  }, [permissions])
  
  // Get user role
  const getUserRole = useCallback(() => {
    return user?.role || null
  }, [user])
  
  // Check if user is authenticated and has specific role
  const isRole = useCallback((role) => {
    return isAuthenticated && user?.role === role
  }, [isAuthenticated, user])
  
  // Get user name
  const getUserName = useCallback(() => {
    return user?.name || 'Guest'
  }, [user])
  
  // Get user avatar
  const getUserAvatar = useCallback(() => {
    return user?.avatar || null
  }, [user])
  
  // Get user email
  const getUserEmail = useCallback(() => {
    return user?.email || null
  }, [user])
  
  // Get user phone
  const getUserPhone = useCallback(() => {
    return user?.phone || null
  }, [user])
  
  // Get user ID
  const getUserId = useCallback(() => {
    return user?.id || null
  }, [user])
  
  // Refresh user data
  const refreshUser = useCallback(async () => {
    if (!user) return null
    
    setIsLoading(true)
    
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate fetching fresh user data
        const freshUser = { ...user, lastRefreshed: new Date().toISOString() }
        setUser(freshUser)
        
        if (rememberMe) {
          localStorage.setItem('addisride_user', JSON.stringify(freshUser))
        }
        
        resolve(freshUser)
        setIsLoading(false)
      }, 500)
    })
  }, [user, rememberMe])
  
  const value = {
    user,
    isAuthenticated,
    isLoading,
    error,
    permissions,
    rememberMe,
    login,
    register,
    logout,
    updateUser,
    changePassword,
    resetPassword,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    getUserRole,
    isRole,
    getUserName,
    getUserAvatar,
    getUserEmail,
    getUserPhone,
    getUserId,
    refreshUser,
    refreshSession
  }
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// ============================================
// USE AUTH HOOKS
// ============================================

export function useRequireAuth(redirectTo = '/login') {
  const { isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()
  
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate(redirectTo)
    }
  }, [isAuthenticated, isLoading, navigate, redirectTo])
  
  return { isAuthenticated, isLoading }
}

export function useRequireRole(allowedRoles) {
  const { user, isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()
  
  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        navigate('/login')
      } else if (!allowedRoles.includes(user?.role)) {
        navigate('/unauthorized')
      }
    }
  }, [isAuthenticated, isLoading, user, allowedRoles, navigate])
  
  return { user, isAuthenticated, isLoading }
}

export function useRequirePermission(permission) {
  const { hasPermission, isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()
  
  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        navigate('/login')
      } else if (!hasPermission(permission)) {
        navigate('/unauthorized')
      }
    }
  }, [isAuthenticated, isLoading, hasPermission, permission, navigate])
  
  return { hasPermission: hasPermission(permission), isAuthenticated, isLoading }
}

export default useAuth