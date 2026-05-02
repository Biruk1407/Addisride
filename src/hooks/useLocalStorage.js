import { useState, useEffect, useCallback } from 'react'

// ============================================
// USE LOCAL STORAGE HOOK
// ============================================

export function useLocalStorage(key, initialValue) {
  // State to store our value
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })
  
  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = useCallback((value) => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }, [key, storedValue])
  
  // Remove item from localStorage
  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
      setStoredValue(initialValue)
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error)
    }
  }, [key, initialValue])
  
  // Check if key exists
  const exists = useCallback(() => {
    try {
      return window.localStorage.getItem(key) !== null
    } catch (error) {
      console.error(`Error checking localStorage key "${key}":`, error)
      return false
    }
  }, [key])
  
  return [storedValue, setValue, removeValue, exists]
}

// ============================================
// USE LOCAL STORAGE OBJECT HOOK
// ============================================

export function useLocalStorageObject(key, initialObject = {}) {
  const [data, setData] = useLocalStorage(key, initialObject)
  
  const getItem = useCallback((itemKey) => {
    return data[itemKey]
  }, [data])
  
  const setItem = useCallback((itemKey, value) => {
    setData(prev => ({ ...prev, [itemKey]: value }))
  }, [setData])
  
  const removeItem = useCallback((itemKey) => {
    setData(prev => {
      const { [itemKey]: _, ...rest } = prev
      return rest
    })
  }, [setData])
  
  const clear = useCallback(() => {
    setData({})
  }, [setData])
  
  const keys = useCallback(() => {
    return Object.keys(data)
  }, [data])
  
  const values = useCallback(() => {
    return Object.values(data)
  }, [data])
  
  const entries = useCallback(() => {
    return Object.entries(data)
  }, [data])
  
  const size = useCallback(() => {
    return Object.keys(data).length
  }, [data])
  
  const has = useCallback((itemKey) => {
    return itemKey in data
  }, [data])
  
  return {
    data,
    setData,
    getItem,
    setItem,
    removeItem,
    clear,
    keys,
    values,
    entries,
    size,
    has
  }
}

// ============================================
// USE LOCAL STORAGE ARRAY HOOK
// ============================================

export function useLocalStorageArray(key, initialArray = []) {
  const [items, setItems] = useLocalStorage(key, initialArray)
  
  const add = useCallback((item) => {
    setItems(prev => [...prev, item])
  }, [setItems])
  
  const addUnique = useCallback((item, idKey = 'id') => {
    setItems(prev => {
      if (prev.some(i => i[idKey] === item[idKey])) {
        return prev
      }
      return [...prev, item]
    })
  }, [setItems])
  
  const remove = useCallback((index) => {
    setItems(prev => prev.filter((_, i) => i !== index))
  }, [setItems])
  
  const removeById = useCallback((id, idKey = 'id') => {
    setItems(prev => prev.filter(item => item[idKey] !== id))
  }, [setItems])
  
  const update = useCallback((index, newItem) => {
    setItems(prev => prev.map((item, i) => i === index ? newItem : item))
  }, [setItems])
  
  const updateById = useCallback((id, updates, idKey = 'id') => {
    setItems(prev => prev.map(item => 
      item[idKey] === id ? { ...item, ...updates } : item
    ))
  }, [setItems])
  
  const clear = useCallback(() => {
    setItems([])
  }, [setItems])
  
  const find = useCallback((predicate) => {
    return items.find(predicate)
  }, [items])
  
  const filter = useCallback((predicate) => {
    return items.filter(predicate)
  }, [items])
  
  const some = useCallback((predicate) => {
    return items.some(predicate)
  }, [items])
  
  const every = useCallback((predicate) => {
    return items.every(predicate)
  }, [items])
  
  const map = useCallback((callback) => {
    return items.map(callback)
  }, [items])
  
  const sort = useCallback((compareFn) => {
    setItems(prev => [...prev].sort(compareFn))
  }, [setItems])
  
  const reverse = useCallback(() => {
    setItems(prev => [...prev].reverse())
  }, [setItems])
  
  return {
    items,
    setItems,
    add,
    addUnique,
    remove,
    removeById,
    update,
    updateById,
    clear,
    find,
    filter,
    some,
    every,
    map,
    sort,
    reverse,
    length: items.length,
    isEmpty: items.length === 0
  }
}

// ============================================
// USE SESSION STORAGE HOOK
// ============================================

export function useSessionStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.sessionStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(`Error reading sessionStorage key "${key}":`, error)
      return initialValue
    }
  })
  
  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.sessionStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error(`Error setting sessionStorage key "${key}":`, error)
    }
  }, [key, storedValue])
  
  const removeValue = useCallback(() => {
    try {
      window.sessionStorage.removeItem(key)
      setStoredValue(initialValue)
    } catch (error) {
      console.error(`Error removing sessionStorage key "${key}":`, error)
    }
  }, [key, initialValue])
  
  return [storedValue, setValue, removeValue]
}

// ============================================
// USE PERSISTENT STATE (with expiration)
// ============================================

export function usePersistentState(key, initialValue, expirationMs = null) {
  const [state, setState] = useState(() => {
    try {
      const item = localStorage.getItem(key)
      if (item) {
        const parsed = JSON.parse(item)
        // Check if expired
        if (expirationMs && parsed.timestamp && Date.now() - parsed.timestamp > expirationMs) {
          localStorage.removeItem(key)
          return initialValue
        }
        return parsed.value
      }
      return initialValue
    } catch (error) {
      return initialValue
    }
  })
  
  const setPersistentState = useCallback((value) => {
    const valueToStore = value instanceof Function ? value(state) : value
    setState(valueToStore)
    
    const toStore = {
      value: valueToStore,
      timestamp: Date.now()
    }
    localStorage.setItem(key, JSON.stringify(toStore))
  }, [key, state])
  
  const clearPersistentState = useCallback(() => {
    localStorage.removeItem(key)
    setState(initialValue)
  }, [key, initialValue])
  
  return [state, setPersistentState, clearPersistentState]
}

// ============================================
// USE LOCAL STORAGE WITH ENCRYPTION
// ============================================

// Simple encryption (base64 encoding - for demo only, not secure for production)
const encrypt = (text) => btoa(encodeURIComponent(text))
const decrypt = (encrypted) => decodeURIComponent(atob(encrypted))

export function useEncryptedLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(`enc_${key}`)
      if (item) {
        const decrypted = decrypt(item)
        return JSON.parse(decrypted)
      }
      return initialValue
    } catch (error) {
      return initialValue
    }
  })
  
  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      const encrypted = encrypt(JSON.stringify(valueToStore))
      localStorage.setItem(`enc_${key}`, encrypted)
    } catch (error) {
      console.error(`Error encrypting localStorage key "${key}":`, error)
    }
  }, [key, storedValue])
  
  const removeValue = useCallback(() => {
    localStorage.removeItem(`enc_${key}`)
    setStoredValue(initialValue)
  }, [key, initialValue])
  
  return [storedValue, setValue, removeValue]
}

// ============================================
// USE MULTI KEY STORAGE
// ============================================

export function useMultiKeyStorage(keys) {
  const [allValues, setAllValues] = useState({})
  
  useEffect(() => {
    const values = {}
    keys.forEach(key => {
      try {
        const item = localStorage.getItem(key)
        values[key] = item ? JSON.parse(item) : null
      } catch (error) {
        values[key] = null
      }
    })
    setAllValues(values)
  }, [keys])
  
  const setValue = useCallback((key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      setAllValues(prev => ({ ...prev, [key]: value }))
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }, [])
  
  const getValue = useCallback((key) => {
    return allValues[key]
  }, [allValues])
  
  const removeValue = useCallback((key) => {
    localStorage.removeItem(key)
    setAllValues(prev => {
      const { [key]: _, ...rest } = prev
      return rest
    })
  }, [])
  
  const clearAll = useCallback(() => {
    keys.forEach(key => localStorage.removeItem(key))
    setAllValues({})
  }, [keys])
  
  return {
    values: allValues,
    setValue,
    getValue,
    removeValue,
    clearAll
  }
}

// ============================================
// USE STORAGE EVENT LISTENER
// ============================================

export function useStorageEvent(key, callback) {
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key) {
        try {
          const newValue = e.newValue ? JSON.parse(e.newValue) : null
          callback(newValue, e.oldValue ? JSON.parse(e.oldValue) : null)
        } catch (error) {
          callback(e.newValue, e.oldValue)
        }
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [key, callback])
}

// ============================================
// USE STORAGE QUOTA
// ============================================

export function useStorageQuota() {
  const [quota, setQuota] = useState({ usage: 0, quota: 0, percentage: 0 })
  const [isNearLimit, setIsNearLimit] = useState(false)
  
  const checkQuota = useCallback(async () => {
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      try {
        const estimate = await navigator.storage.estimate()
        const usage = estimate.usage || 0
        const quota = estimate.quota || 0
        const percentage = (usage / quota) * 100
        
        setQuota({ usage, quota, percentage })
        setIsNearLimit(percentage > 80)
        
        return { usage, quota, percentage }
      } catch (error) {
        console.error('Error checking storage quota:', error)
        return null
      }
    }
    return null
  }, [])
  
  const getFormattedUsage = useCallback(() => {
    const mb = quota.usage / (1024 * 1024)
    return `${mb.toFixed(2)} MB`
  }, [quota.usage])
  
  const getFormattedQuota = useCallback(() => {
    const mb = quota.quota / (1024 * 1024)
    return `${mb.toFixed(2)} MB`
  }, [quota.quota])
  
  useEffect(() => {
    checkQuota()
  }, [checkQuota])
  
  return {
    quota,
    isNearLimit,
    checkQuota,
    getFormattedUsage,
    getFormattedQuota
  }
}

// ============================================
// USE LOCAL STORAGE BACKUP
// ============================================

export function useLocalStorageBackup(keys) {
  const [backupCreated, setBackupCreated] = useState(false)
  const [backupTime, setBackupTime] = useState(null)
  
  const createBackup = useCallback(() => {
    const backup = {}
    keys.forEach(key => {
      try {
        const item = localStorage.getItem(key)
        if (item) {
          backup[key] = JSON.parse(item)
        }
      } catch (error) {
        backup[key] = null
      }
    })
    
    localStorage.setItem('backup', JSON.stringify(backup))
    setBackupCreated(true)
    setBackupTime(new Date().toISOString())
    
    return backup
  }, [keys])
  
  const restoreBackup = useCallback(() => {
    try {
      const backup = localStorage.getItem('backup')
      if (backup) {
        const parsed = JSON.parse(backup)
        Object.entries(parsed).forEach(([key, value]) => {
          if (value !== null) {
            localStorage.setItem(key, JSON.stringify(value))
          }
        })
        return true
      }
      return false
    } catch (error) {
      console.error('Error restoring backup:', error)
      return false
    }
  }, [])
  
  const getBackupInfo = useCallback(() => {
    try {
      const backup = localStorage.getItem('backup')
      if (backup) {
        const parsed = JSON.parse(backup)
        return {
          exists: true,
          size: Object.keys(parsed).length,
          keys: Object.keys(parsed),
          createdAt: backupTime
        }
      }
      return { exists: false, size: 0, keys: [] }
    } catch (error) {
      return { exists: false, size: 0, keys: [], error: error.message }
    }
  }, [backupTime])
  
  const deleteBackup = useCallback(() => {
    localStorage.removeItem('backup')
    setBackupCreated(false)
    setBackupTime(null)
  }, [])
  
  return {
    createBackup,
    restoreBackup,
    getBackupInfo,
    deleteBackup,
    backupCreated,
    backupTime
  }
}

export default useLocalStorage