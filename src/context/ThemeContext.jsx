import React, { createContext, useState, useContext, useEffect } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [isLowDataMode, setIsLowDataMode] = useState(false)
  const [fontSize, setFontSize] = useState('medium') // small, medium, large

  useEffect(() => {
    // Load saved preference
    const savedTheme = localStorage.getItem('addisride_theme')
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark')
    }
    
    const savedLowData = localStorage.getItem('addisride_lowdata')
    if (savedLowData) {
      setIsLowDataMode(savedLowData === 'true')
    }
  }, [])

  const toggleDarkMode = () => {
    const newMode = !isDarkMode
    setIsDarkMode(newMode)
    localStorage.setItem('addisride_theme', newMode ? 'dark' : 'light')
    
    // Apply to body
    if (newMode) {
      document.body.style.backgroundColor = '#0a0a0f'
      document.body.style.color = 'white'
    } else {
      document.body.style.backgroundColor = '#f3f4f6'
      document.body.style.color = '#111827'
    }
  }

  const toggleLowDataMode = () => {
    const newMode = !isLowDataMode
    setIsLowDataMode(newMode)
    localStorage.setItem('addisride_lowdata', newMode)
  }

  const getAnimationSettings = () => {
    if (isLowDataMode) {
      return { duration: 0, delay: 0, enabled: false }
    }
    return { duration: 0.3, delay: 0.05, enabled: true }
  }

  return (
    <ThemeContext.Provider value={{
      isDarkMode,
      isLowDataMode,
      fontSize,
      toggleDarkMode,
      toggleLowDataMode,
      setFontSize,
      getAnimationSettings
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}