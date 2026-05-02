import React, { createContext, useState, useContext, useEffect } from 'react'

const AuthContext = createContext()

// Mock users for demo
const MOCK_USERS = [
  { 
    id: 1, 
    email: 'rider@addisride.com', 
    password: '123456', 
    name: 'Biruk Tesfaye', 
    role: 'rider', 
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    phone: '+251-911-123456',
    joinDate: '2024-01-15'
  },
  { 
    id: 2, 
    email: 'driver@addisride.com', 
    password: '123456', 
    name: 'Abebe Tilahun', 
    role: 'driver', 
    avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    phone: '+251-922-234567',
    joinDate: '2023-06-20',
    carModel: 'Toyota Corolla',
    plateNumber: 'AA-1234'
  },
  { 
    id: 3, 
    email: 'admin@addisride.com', 
    password: '123456', 
    name: 'Admin User', 
    role: 'admin', 
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    phone: '+251-933-345678',
    joinDate: '2023-01-01'
  }
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for saved session
    const savedUser = localStorage.getItem('addisride_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const foundUser = MOCK_USERS.find(u => u.email === email && u.password === password)
        if (foundUser) {
          const { password, ...userWithoutPassword } = foundUser
          setUser(userWithoutPassword)
          setIsAuthenticated(true)
          localStorage.setItem('addisride_user', JSON.stringify(userWithoutPassword))
          resolve(userWithoutPassword)
        } else {
          reject(new Error('Invalid email or password'))
        }
      }, 1000)
    })
  }

  const register = async (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const existingUser = MOCK_USERS.find(u => u.email === userData.email)
        if (existingUser) {
          reject(new Error('Email already registered'))
          return
        }
        
        const newUser = {
          id: MOCK_USERS.length + 1,
          ...userData,
          role: 'rider',
          avatar: 'https://randomuser.me/api/portraits/men/default.jpg',
          joinDate: new Date().toISOString().split('T')[0]
        }
        MOCK_USERS.push(newUser)
        const { password, ...userWithoutPassword } = newUser
        setUser(userWithoutPassword)
        setIsAuthenticated(true)
        localStorage.setItem('addisride_user', JSON.stringify(userWithoutPassword))
        resolve(userWithoutPassword)
      }, 1000)
    })
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('addisride_user')
    localStorage.removeItem('addisride_rides')
  }

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('addisride_user', JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      loading,
      login,
      register,
      logout,
      updateUser
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}