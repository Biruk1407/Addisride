import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ============================================
// TOAST TYPES
// ============================================

const toastTypes = {
  success: {
    icon: '✅',
    backgroundColor: '#10b981',
    color: 'white'
  },
  error: {
    icon: '❌',
    backgroundColor: '#ef4444',
    color: 'white'
  },
  warning: {
    icon: '⚠️',
    backgroundColor: '#f59e0b',
    color: 'black'
  },
  info: {
    icon: 'ℹ️',
    backgroundColor: '#3b82f6',
    color: 'white'
  },
  loading: {
    icon: '⏳',
    backgroundColor: '#1a1a23',
    color: 'white'
  }
}

// ============================================
// TOAST POSITIONS
// ============================================

const positions = {
  'top-right': { top: '20px', right: '20px' },
  'top-left': { top: '20px', left: '20px' },
  'top-center': { top: '20px', left: '50%', transform: 'translateX(-50%)' },
  'bottom-right': { bottom: '20px', right: '20px' },
  'bottom-left': { bottom: '20px', left: '20px' },
  'bottom-center': { bottom: '20px', left: '50%', transform: 'translateX(-50%)' }
}

// ============================================
// TOAST STORE
// ============================================

let toastId = 0
const toasts = []
let listeners = []

const notifyListeners = () => {
  listeners.forEach(listener => listener([...toasts]))
}

const addToast = (toast) => {
  const id = toastId++
  const newToast = { ...toast, id, createdAt: Date.now() }
  toasts.push(newToast)
  notifyListeners()
  
  if (toast.duration !== 0) {
    setTimeout(() => {
      removeToast(id)
    }, toast.duration || 3000)
  }
  
  return id
}

const removeToast = (id) => {
  const index = toasts.findIndex(t => t.id === id)
  if (index !== -1) {
    toasts.splice(index, 1)
    notifyListeners()
  }
}

const clearAll = () => {
  toasts.length = 0
  notifyListeners()
}

// ============================================
// TOAST FUNCTIONS
// ============================================

export const toast = {
  success: (message, options = {}) => addToast({ type: 'success', message, ...options }),
  error: (message, options = {}) => addToast({ type: 'error', message, ...options }),
  warning: (message, options = {}) => addToast({ type: 'warning', message, ...options }),
  info: (message, options = {}) => addToast({ type: 'info', message, ...options }),
  loading: (message, options = {}) => addToast({ type: 'loading', message, ...options }),
  promise: async (promise, { loading, success, error }) => {
    const id = toast.loading(loading)
    try {
      const result = await promise
      removeToast(id)
      toast.success(success)
      return result
    } catch (err) {
      removeToast(id)
      toast.error(error)
      throw err
    }
  },
  dismiss: removeToast,
  clear: clearAll
}

// ============================================
// TOAST CONTAINER COMPONENT
// ============================================

export function ToastContainer({ position = 'top-right', duration = 3000 }) {
  const [toastList, setToastList] = useState([])

  useEffect(() => {
    const listener = (newToasts) => {
      setToastList(newToasts)
    }
    listeners.push(listener)
    return () => {
      listeners = listeners.filter(l => l !== listener)
    }
  }, [])

  return (
    <div style={{
      position: 'fixed',
      zIndex: 9999,
      ...positions[position],
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      pointerEvents: 'none'
    }}>
      <AnimatePresence>
        {toastList.map(toastItem => {
          const type = toastTypes[toastItem.type]
          
          return (
            <motion.div
              key={toastItem.id}
              initial={{ opacity: 0, x: position.includes('right') ? 50 : position.includes('left') ? -50 : 0, y: 0 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: position.includes('right') ? 50 : position.includes('left') ? -50 : 0 }}
              transition={{ duration: 0.3 }}
              style={{
                backgroundColor: type.backgroundColor,
                color: type.color,
                borderRadius: '12px',
                padding: '12px 16px',
                minWidth: '200px',
                maxWidth: '350px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                pointerEvents: 'auto',
                cursor: 'pointer'
              }}
              onClick={() => removeToast(toastItem.id)}
            >
              <span style={{ fontSize: '18px' }}>{type.icon}</span>
              <span style={{ flex: 1, fontSize: '14px' }}>{toastItem.message}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  removeToast(toastItem.id)
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'inherit',
                  cursor: 'pointer',
                  opacity: 0.7,
                  fontSize: '14px'
                }}
              >
                ✕
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

// ============================================
// USE TOAST HOOK
// ============================================

export function useToast() {
  return toast
}

export default ToastContainer