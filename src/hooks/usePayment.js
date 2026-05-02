import { useState, useEffect, useCallback } from 'react'

// ============================================
// PAYMENT METHODS
// ============================================

const PAYMENT_METHODS = {
  TELEBIRR: 'telebirr',
  CBE: 'cbe',
  DASHEN: 'dashen',
  AWASH: 'awash',
  ABYSSINIA: 'abyssinia',
  WEGAGEN: 'wegagen',
  COOP: 'coop',
  CASH: 'cash'
}

const PAYMENT_METHODS_LIST = [
  { id: PAYMENT_METHODS.TELEBIRR, name: 'Telebirr', icon: '📱', color: '#10b981', type: 'mobile' },
  { id: PAYMENT_METHODS.CBE, name: 'Commercial Bank of Ethiopia', shortName: 'CBE', icon: '🏦', color: '#0054a6', type: 'bank', accountLength: 13, prefix: '1000' },
  { id: PAYMENT_METHODS.DASHEN, name: 'Dashen Bank', shortName: 'Dashen', icon: '💳', color: '#e31e24', type: 'bank', accountLength: 13, prefix: '2000' },
  { id: PAYMENT_METHODS.AWASH, name: 'Awash Bank', shortName: 'Awash', icon: '🏦', color: '#f5a623', type: 'bank', accountLength: 13, prefix: '3000' },
  { id: PAYMENT_METHODS.ABYSSINIA, name: 'Bank of Abyssinia', shortName: 'BOA', icon: '💳', color: '#004d99', type: 'bank', accountLength: 13, prefix: '4000' },
  { id: PAYMENT_METHODS.WEGAGEN, name: 'Wegagen Bank', shortName: 'Wegagen', icon: '🏦', color: '#2e7d32', type: 'bank', accountLength: 13, prefix: '5000' },
  { id: PAYMENT_METHODS.COOP, name: 'Cooperative Bank of Oromia', shortName: 'Coop', icon: '🤝', color: '#ff8c00', type: 'bank', accountLength: 13, prefix: '6000' },
  { id: PAYMENT_METHODS.CASH, name: 'Cash', icon: '💵', color: '#f59e0b', type: 'cash' }
]

// ============================================
// USE PAYMENT HOOK
// ============================================

export function usePayment(amount, onSuccess, onError) {
  const [paymentState, setPaymentState] = useState({
    status: 'idle', // idle, processing, success, failed
    selectedMethod: null,
    accountNumber: '',
    phoneNumber: '',
    pin: '',
    verificationCode: '',
    isVerified: false,
    error: null,
    transactionId: null,
    receipt: null
  })
  
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [processingMessage, setProcessingMessage] = useState('')
  
  // Validate account number based on bank
  const validateAccountNumber = useCallback((bank, accountNumber) => {
    if (!bank) return false
    
    switch(bank.id) {
      case PAYMENT_METHODS.CBE:
        return /^1000[0-9]{9}$/.test(accountNumber)
      case PAYMENT_METHODS.DASHEN:
        return /^2000[0-9]{9}$/.test(accountNumber)
      case PAYMENT_METHODS.AWASH:
        return /^3000[0-9]{9}$/.test(accountNumber)
      case PAYMENT_METHODS.ABYSSINIA:
        return /^4000[0-9]{9}$/.test(accountNumber)
      case PAYMENT_METHODS.WEGAGEN:
        return /^5000[0-9]{9}$/.test(accountNumber)
      case PAYMENT_METHODS.COOP:
        return /^6000[0-9]{9}$/.test(accountNumber)
      default:
        return accountNumber.length === 13 && /^\d{13}$/.test(accountNumber)
    }
  }, [])
  
  // Validate phone number for mobile money
  const validatePhoneNumber = useCallback((phoneNumber) => {
    return /^09[0-9]{8}$/.test(phoneNumber)
  }, [])
  
  // Validate PIN
  const validatePin = useCallback((pin) => {
    return /^\d{4}$/.test(pin)
  }, [])
  
  // Select payment method
  const selectMethod = useCallback((methodId) => {
    const method = PAYMENT_METHODS_LIST.find(m => m.id === methodId)
    setPaymentState(prev => ({
      ...prev,
      selectedMethod: method,
      accountNumber: '',
      phoneNumber: '',
      pin: '',
      isVerified: false,
      error: null
    }))
  }, [])
  
  // Update account number
  const updateAccountNumber = useCallback((accountNumber) => {
    setPaymentState(prev => ({ ...prev, accountNumber }))
    
    if (prev.selectedMethod && accountNumber.length === prev.selectedMethod.accountLength) {
      const isValid = validateAccountNumber(prev.selectedMethod, accountNumber)
      setPaymentState(prev => ({ ...prev, isVerified: isValid, error: isValid ? null : 'Invalid account number' }))
    }
  }, [validateAccountNumber])
  
  // Update phone number
  const updatePhoneNumber = useCallback((phoneNumber) => {
    setPaymentState(prev => ({ ...prev, phoneNumber }))
    
    if (phoneNumber.length === 10) {
      const isValid = validatePhoneNumber(phoneNumber)
      setPaymentState(prev => ({ ...prev, isVerified: isValid, error: isValid ? null : 'Invalid phone number' }))
      
      if (isValid) {
        // Simulate sending OTP
        setTimeout(() => {
          setPaymentState(prev => ({ ...prev, verificationCode: '123456' }))
        }, 1000)
      }
    }
  }, [validatePhoneNumber])
  
  // Update PIN
  const updatePin = useCallback((pin) => {
    setPaymentState(prev => ({ ...prev, pin }))
    
    if (pin.length === 4) {
      const isValid = validatePin(pin)
      setPaymentState(prev => ({ ...prev, isVerified: isValid, error: isValid ? null : 'Invalid PIN' }))
    }
  }, [validatePin])
  
  // Verify OTP
  const verifyOTP = useCallback((code) => {
    if (code === paymentState.verificationCode) {
      setPaymentState(prev => ({ ...prev, isVerified: true, error: null }))
      return true
    } else {
      setPaymentState(prev => ({ ...prev, error: 'Invalid verification code' }))
      return false
    }
  }, [paymentState.verificationCode])
  
  // Process payment
  const processPayment = useCallback(async () => {
    if (!paymentState.selectedMethod) {
      setPaymentState(prev => ({ ...prev, error: 'Please select a payment method' }))
      return false
    }
    
    if (!paymentState.isVerified) {
      setPaymentState(prev => ({ ...prev, error: 'Please complete verification' }))
      return false
    }
    
    setIsProcessing(true)
    setPaymentState(prev => ({ ...prev, status: 'processing' }))
    
    // Simulate payment processing steps
    const steps = [
      { progress: 20, message: 'Initiating payment...' },
      { progress: 40, message: 'Connecting to bank...' },
      { progress: 60, message: 'Verifying account...' },
      { progress: 80, message: 'Processing transaction...' },
      { progress: 100, message: 'Payment completed!' }
    ]
    
    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 500))
      setProgress(step.progress)
      setProcessingMessage(step.message)
    }
    
    // Generate transaction ID
    const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 8).toUpperCase()}`
    
    // Generate receipt
    const receipt = {
      transactionId,
      amount,
      paymentMethod: paymentState.selectedMethod.name,
      date: new Date().toISOString(),
      status: 'completed'
    }
    
    setPaymentState(prev => ({
      ...prev,
      status: 'success',
      transactionId,
      receipt
    }))
    
    setIsProcessing(false)
    
    if (onSuccess) {
      onSuccess(receipt)
    }
    
    return true
  }, [paymentState.selectedMethod, paymentState.isVerified, amount, onSuccess])
  
  // Reset payment state
  const resetPayment = useCallback(() => {
    setPaymentState({
      status: 'idle',
      selectedMethod: null,
      accountNumber: '',
      phoneNumber: '',
      pin: '',
      verificationCode: '',
      isVerified: false,
      error: null,
      transactionId: null,
      receipt: null
    })
    setProgress(0)
    setProcessingMessage('')
    setIsProcessing(false)
  }, [])
  
  // Get payment method details
  const getPaymentMethodDetails = useCallback((methodId) => {
    return PAYMENT_METHODS_LIST.find(m => m.id === methodId)
  }, [])
  
  // Check if payment method is available
  const isPaymentMethodAvailable = useCallback((methodId) => {
    // All methods are available in demo
    return true
  }, [])
  
  return {
    paymentState,
    isProcessing,
    progress,
    processingMessage,
    PAYMENT_METHODS,
    PAYMENT_METHODS_LIST,
    selectMethod,
    updateAccountNumber,
    updatePhoneNumber,
    updatePin,
    verifyOTP,
    processPayment,
    resetPayment,
    getPaymentMethodDetails,
    isPaymentMethodAvailable,
    validateAccountNumber,
    validatePhoneNumber,
    validatePin
  }
}

// ============================================
// USE PROMO CODE HOOK
// ============================================

export function usePromoCode() {
  const [promoState, setPromoState] = useState({
    code: '',
    isValid: false,
    discount: 0,
    type: null,
    message: null,
    applied: false
  })
  
  const [isLoading, setIsLoading] = useState(false)
  
  // Available promo codes
  const promoCodes = {
    'WELCOME20': { discount: 20, type: 'percentage', description: '20% off your first ride' },
    'ADDIS10': { discount: 10, type: 'fixed', description: 'ETB 10 off' },
    'RIDE5': { discount: 5, type: 'fixed', description: 'ETB 5 off' },
    'ETHIOPIA': { discount: 15, type: 'percentage', description: '15% off all rides' },
    'BOLE2000': { discount: 20, type: 'fixed', description: 'ETB 20 off on trips to Bole' },
    'AIRPORT': { discount: 30, type: 'fixed', description: 'ETB 30 off on airport trips' }
  }
  
  // Validate promo code
  const validatePromoCode = useCallback(async (code) => {
    setIsLoading(true)
    setPromoState(prev => ({ ...prev, code, message: null }))
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const promo = promoCodes[code.toUpperCase()]
        
        if (promo) {
          setPromoState(prev => ({
            ...prev,
            isValid: true,
            discount: promo.discount,
            type: promo.type,
            message: `✅ ${promo.description}`,
            applied: false
          }))
          resolve({ valid: true, discount: promo.discount, type: promo.type, message: promo.description })
        } else {
          setPromoState(prev => ({
            ...prev,
            isValid: false,
            discount: 0,
            type: null,
            message: '❌ Invalid promo code',
            applied: false
          }))
          resolve({ valid: false, message: 'Invalid promo code' })
        }
        
        setIsLoading(false)
      }, 800)
    })
  }, [])
  
  // Apply promo code
  const applyPromoCode = useCallback((originalAmount) => {
    if (!promoState.isValid) return 0
    
    let discountAmount = 0
    
    if (promoState.type === 'percentage') {
      discountAmount = (originalAmount * promoState.discount) / 100
    } else {
      discountAmount = promoState.discount
    }
    
    setPromoState(prev => ({ ...prev, applied: true }))
    
    return discountAmount
  }, [promoState.isValid, promoState.discount, promoState.type])
  
  // Reset promo code
  const resetPromoCode = useCallback(() => {
    setPromoState({
      code: '',
      isValid: false,
      discount: 0,
      type: null,
      message: null,
      applied: false
    })
  }, [])
  
  // Get all available promos
  const getAvailablePromos = useCallback(() => {
    return Object.entries(promoCodes).map(([code, details]) => ({
      code,
      ...details
    }))
  }, [])
  
  return {
    promoState,
    isLoading,
    validatePromoCode,
    applyPromoCode,
    resetPromoCode,
    getAvailablePromos
  }
}

// ============================================
// USE SPLIT PAYMENT HOOK
// ============================================

export function useSplitPayment(totalAmount) {
  const [splitState, setSplitState] = useState({
    enabled: false,
    participants: [{ id: 1, name: 'You', amount: totalAmount, share: 0 }],
    nextId: 2
  })
  
  // Add participant
  const addParticipant = useCallback((name = `Friend ${splitState.nextId}`) => {
    setSplitState(prev => ({
      ...prev,
      participants: [...prev.participants, { id: prev.nextId, name, amount: 0, share: 0 }],
      nextId: prev.nextId + 1
    }))
  }, [splitState.nextId])
  
  // Remove participant
  const removeParticipant = useCallback((id) => {
    if (id === 1) return // Cannot remove yourself
    setSplitState(prev => ({
      ...prev,
      participants: prev.participants.filter(p => p.id !== id)
    }))
  }, [])
  
  // Update participant name
  const updateParticipantName = useCallback((id, name) => {
    setSplitState(prev => ({
      ...prev,
      participants: prev.participants.map(p => p.id === id ? { ...p, name } : p)
    }))
  }, [])
  
  // Calculate split amounts
  const calculateSplit = useCallback(() => {
    const count = splitState.participants.length
    const equalShare = totalAmount / count
    
    setSplitState(prev => ({
      ...prev,
      participants: prev.participants.map(p => ({
        ...p,
        amount: equalShare,
        share: equalShare
      }))
    }))
    
    return equalShare
  }, [splitState.participants.length, totalAmount])
  
  // Enable/disable split payment
  const toggleSplit = useCallback((enabled) => {
    setSplitState(prev => ({ ...prev, enabled }))
    if (enabled) {
      calculateSplit()
    }
  }, [calculateSplit])
  
  // Reset split
  const resetSplit = useCallback(() => {
    setSplitState({
      enabled: false,
      participants: [{ id: 1, name: 'You', amount: totalAmount, share: 0 }],
      nextId: 2
    })
  }, [totalAmount])
  
  // Get your share
  const getYourShare = useCallback(() => {
    return splitState.participants.find(p => p.id === 1)?.amount || totalAmount
  }, [splitState.participants, totalAmount])
  
  return {
    splitState,
    addParticipant,
    removeParticipant,
    updateParticipantName,
    calculateSplit,
    toggleSplit,
    resetSplit,
    getYourShare
  }
}

export default usePayment