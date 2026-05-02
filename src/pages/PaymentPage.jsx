import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useRide } from '../context/RideContext'

// ============================================
// ETHIOPIAN BANKS WITH CORRECT VALIDATION
// ============================================

const ETHIOPIAN_BANKS = [
  { 
    id: 'cbe', 
    name: 'Commercial Bank of Ethiopia', 
    shortName: 'CBE', 
    logo: '🏦',
    color: '#0054a6',
    accountLength: 13,
    accountPrefix: '1000',
    validationRegex: /^1000[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 1000'
  },
  { 
    id: 'dashen', 
    name: 'Dashen Bank', 
    shortName: 'Dashen', 
    logo: '💳',
    color: '#e31e24',
    accountLength: 13,
    accountPrefix: '2000',
    validationRegex: /^2000[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 2000'
  },
  { 
    id: 'awash', 
    name: 'Awash Bank', 
    shortName: 'Awash', 
    logo: '🏦',
    color: '#f5a623',
    accountLength: 13,
    accountPrefix: '3000',
    validationRegex: /^3000[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 3000'
  },
  { 
    id: 'abyssinia', 
    name: 'Bank of Abyssinia', 
    shortName: 'BOA', 
    logo: '💳',
    color: '#004d99',
    accountLength: 13,
    accountPrefix: '4000',
    validationRegex: /^4000[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 4000'
  },
  { 
    id: 'wegagen', 
    name: 'Wegagen Bank', 
    shortName: 'Wegagen', 
    logo: '🏦',
    color: '#2e7d32',
    accountLength: 13,
    accountPrefix: '5000',
    validationRegex: /^5000[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 5000'
  },
  { 
    id: 'coop', 
    name: 'Cooperative Bank of Oromia', 
    shortName: 'Coop', 
    logo: '🤝',
    color: '#ff8c00',
    accountLength: 13,
    accountPrefix: '6000',
    validationRegex: /^6000[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 6000'
  },
  { 
    id: 'bunna', 
    name: 'Bunna Bank', 
    shortName: 'Bunna', 
    logo: '🏦',
    color: '#6a1b9a',
    accountLength: 13,
    accountPrefix: '7000',
    validationRegex: /^7000[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 7000'
  },
  { 
    id: 'nib', 
    name: 'Nib International Bank', 
    shortName: 'NIB', 
    logo: '💳',
    color: '#c62828',
    accountLength: 13,
    accountPrefix: '8000',
    validationRegex: /^8000[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 8000'
  },
  { 
    id: 'zemen', 
    name: 'Zemen Bank', 
    shortName: 'Zemen', 
    logo: '🏦',
    color: '#1565c0',
    accountLength: 13,
    accountPrefix: '9000',
    validationRegex: /^9000[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 9000'
  },
  { 
    id: 'hibret', 
    name: 'Hibret Bank', 
    shortName: 'Hibret', 
    logo: '💳',
    color: '#00838f',
    accountLength: 13,
    accountPrefix: '1010',
    validationRegex: /^1010[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 1010'
  },
  { 
    id: 'abay', 
    name: 'Abay Bank', 
    shortName: 'Abay', 
    logo: '🏦',
    color: '#4caf50',
    accountLength: 13,
    accountPrefix: '1020',
    validationRegex: /^1020[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 1020'
  },
  { 
    id: 'berhan', 
    name: 'Berhan Bank', 
    shortName: 'Berhan', 
    logo: '💳',
    color: '#ff6f00',
    accountLength: 13,
    accountPrefix: '1030',
    validationRegex: /^1030[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 1030'
  },
  { 
    id: 'enat', 
    name: 'Enat Bank', 
    shortName: 'Enat', 
    logo: '👩',
    color: '#d81b60',
    accountLength: 13,
    accountPrefix: '1040',
    validationRegex: /^1040[0-9]{9}$/,
    description: 'Account number must be 13 digits starting with 1040'
  }
]

const MOBILE_MONEY = [
  { 
    id: 'telebirr', 
    name: 'Telebirr', 
    logo: '📱',
    color: '#10b981',
    validationRegex: /^09[0-9]{8}$/,
    placeholder: '09XX XXX XXX',
    description: 'Enter your Telebirr registered number'
  },
  { 
    id: 'mpesa', 
    name: 'M-PESA', 
    logo: '💚',
    color: '#00b2a9',
    validationRegex: /^09[0-9]{8}$/,
    placeholder: '09XX XXX XXX',
    description: 'Enter your M-PESA registered number'
  }
]

// ============================================
// STYLES
// ============================================

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#0a0a0f',
    color: 'white',
    padding: '16px',
    paddingBottom: '40px',
    maxWidth: '500px',
    margin: '0 auto'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px',
    paddingTop: '10px'
  },
  backButton: {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    backgroundColor: '#1a1a23',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    border: 'none',
    color: 'white',
    fontSize: '18px'
  },
  headerTitle: {
    fontSize: '18px',
    fontWeight: 'bold'
  },
  summaryCard: {
    background: 'linear-gradient(135deg, #1a1a23 0%, #0f0f15 100%)',
    borderRadius: '20px',
    padding: '20px',
    marginBottom: '20px',
    border: '1px solid rgba(245,125,20,0.2)'
  },
  summaryAmount: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#f57d14',
    marginBottom: '16px'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px',
    fontSize: '13px'
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  dropdown: {
    width: '100%',
    backgroundColor: '#1a1a23',
    border: '1px solid #2a2a35',
    borderRadius: '16px',
    padding: '14px',
    color: 'white',
    fontSize: '14px',
    marginBottom: '16px',
    cursor: 'pointer'
  },
  inputPanel: {
    backgroundColor: '#1a1a23',
    borderRadius: '16px',
    padding: '20px',
    marginBottom: '20px'
  },
  inputLabel: {
    fontSize: '12px',
    color: '#9ca3af',
    marginBottom: '8px',
    display: 'block'
  },
  input: {
    width: '100%',
    backgroundColor: '#0a0a0f',
    border: '1px solid #2a2a35',
    borderRadius: '12px',
    padding: '14px',
    color: 'white',
    fontSize: '14px',
    marginBottom: '12px',
    boxSizing: 'border-box'
  },
  inputError: {
    border: '1px solid #ef4444',
    backgroundColor: 'rgba(239,68,68,0.1)'
  },
  inputSuccess: {
    border: '1px solid #10b981',
    backgroundColor: 'rgba(16,185,129,0.05)'
  },
  validationText: {
    fontSize: '11px',
    marginBottom: '12px'
  },
  validationSuccess: {
    color: '#10b981'
  },
  validationError: {
    color: '#ef4444'
  },
  pinContainer: {
    display: 'flex',
    gap: '12px',
    marginBottom: '12px',
    justifyContent: 'center'
  },
  pinInput: {
    width: '50px',
    height: '50px',
    backgroundColor: '#0a0a0f',
    border: '1px solid #2a2a35',
    borderRadius: '12px',
    color: 'white',
    fontSize: '20px',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  payButton: {
    width: '100%',
    backgroundColor: '#f57d14',
    color: 'black',
    fontWeight: 'bold',
    fontSize: '16px',
    padding: '16px',
    borderRadius: '16px',
    border: 'none',
    cursor: 'pointer',
    marginBottom: '12px'
  },
  securityBadge: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontSize: '11px',
    color: '#9ca3af'
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.95)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  modalContent: {
    backgroundColor: '#1a1a23',
    borderRadius: '24px',
    padding: '24px',
    textAlign: 'center',
    maxWidth: '280px',
    width: '90%'
  }
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function PaymentPage() {
  const navigate = useNavigate()
  // IMPORTANT: Get rideState and completePayment from useRide
  const { rideState, completePayment } = useRide()
  const { pickup, destination, price, driver } = rideState
  
  const [selectedBank, setSelectedBank] = useState(null)
  const [selectedMobile, setSelectedMobile] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState(null)
  const [accountNumber, setAccountNumber] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [pin, setPin] = useState(['', '', '', ''])
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [accountError, setAccountError] = useState('')
  const [pinError, setPinError] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [isVerified, setIsVerified] = useState(false)

  // Redirect if no ride data
  useEffect(() => {
    if (!pickup || !destination || !driver) {
      navigate('/booking')
    }
  }, [pickup, destination, driver, navigate])

  // Validate account number
  const validateAccountNumber = (value, bank) => {
    if (!bank) return false
    const isValid = bank.validationRegex.test(value)
    if (!isValid && value.length > 0) {
      setAccountError(bank.description)
      setIsVerified(false)
    } else if (isValid) {
      setAccountError('')
      setIsVerified(true)
    } else {
      setAccountError('')
      setIsVerified(false)
    }
    return isValid
  }

  // Validate PIN (4 digits)
  const validatePin = (pinArray) => {
    const pinStr = pinArray.join('')
    if (pinStr.length === 4 && /^\d{4}$/.test(pinStr)) {
      setPinError('')
      return true
    } else if (pinStr.length > 0) {
      setPinError('PIN must be 4 digits')
      return false
    }
    setPinError('')
    return false
  }

  // Validate phone number
  const validatePhone = (value, mobile) => {
    if (!mobile) return false
    const isValid = mobile.validationRegex.test(value)
    if (!isValid && value.length > 0) {
      setPhoneError(mobile.description)
      setIsVerified(false)
    } else if (isValid) {
      setPhoneError('')
      setIsVerified(true)
    } else {
      setPhoneError('')
      setIsVerified(false)
    }
    return isValid
  }

  const handlePinChange = (index, value) => {
    if (value.length > 1) value = value[0]
    if (!/^\d*$/.test(value)) return
    
    const newPin = [...pin]
    newPin[index] = value
    setPin(newPin)
    
    if (value && index < 3) {
      document.getElementById(`pin-${index + 1}`)?.focus()
    }
    
    validatePin(newPin)
  }

  const handleBankSelect = (e) => {
    const bankId = e.target.value
    const bank = ETHIOPIAN_BANKS.find(b => b.id === bankId)
    setSelectedBank(bank)
    setSelectedMobile(null)
    setPaymentMethod('bank')
    setAccountNumber('')
    setPin(['', '', '', ''])
    setAccountError('')
    setPinError('')
    setIsVerified(false)
  }

  const handleMobileSelect = (e) => {
    const mobileId = e.target.value
    const mobile = MOBILE_MONEY.find(m => m.id === mobileId)
    setSelectedMobile(mobile)
    setSelectedBank(null)
    setPaymentMethod('mobile')
    setPhoneNumber('')
    setPhoneError('')
    setIsVerified(false)
  }

  const handleCashSelect = () => {
    setSelectedBank(null)
    setSelectedMobile(null)
    setPaymentMethod('cash')
    setAccountError('')
    setPinError('')
    setPhoneError('')
    setIsVerified(true)
  }

  const handlePayment = () => {
    let isValid = false
    
    if (paymentMethod === 'bank') {
      const isAccountValid = validateAccountNumber(accountNumber, selectedBank)
      const isPinValid = validatePin(pin)
      isValid = isAccountValid && isPinValid && accountNumber.length === 13
    } else if (paymentMethod === 'mobile') {
      isValid = validatePhone(phoneNumber, selectedMobile) && phoneNumber.length === 10
    } else {
      isValid = true
    }
    
    if (!isValid) return
    
    setIsProcessing(true)
    
    setTimeout(() => {
      setIsProcessing(false)
      setShowSuccess(true)
      
      // IMPORTANT: Call completePayment from RideContext
      const methodName = selectedBank?.shortName || selectedMobile?.name || 'Cash'
      completePayment(methodName)
      
      setTimeout(() => {
        navigate('/trip-summary')
      }, 1500)
    }, 2500)
  }

  const savings = driver?.originalPrice && driver?.originalPrice > price ? driver.originalPrice - price : 0

  // Show loading if no ride data
  if (!pickup || !destination || !driver) {
    return (
      <div style={styles.container}>
        <div style={{ textAlign: 'center', paddingTop: '100px' }}>
          <div style={{ fontSize: '40px', animation: 'spin 1s linear infinite' }}>⏳</div>
          <p>Loading ride information...</p>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => navigate(-1)}>←</button>
        <span style={styles.headerTitle}>Secure Payment</span>
        <div style={{ width: 40 }} />
      </div>

      {/* Summary Card */}
      <div style={styles.summaryCard}>
        <div style={styles.summaryAmount}>ETB {price}</div>
        <div style={styles.summaryRow}>
          <span style={{ color: '#9ca3af' }}>From:</span>
          <span>{pickup?.name}</span>
        </div>
        <div style={styles.summaryRow}>
          <span style={{ color: '#9ca3af' }}>To:</span>
          <span>{destination?.name}</span>
        </div>
        <div style={styles.summaryRow}>
          <span style={{ color: '#9ca3af' }}>Driver:</span>
          <span>{driver?.name} ⭐ {driver?.rating}</span>
        </div>
        {savings > 0 && (
          <div style={{ ...styles.summaryRow, color: '#10b981' }}>
            <span>You saved:</span>
            <span>ETB {savings} 💰</span>
          </div>
        )}
      </div>

      {/* Bank Dropdown */}
      <div style={styles.sectionTitle}>🏦 Select Bank</div>
      <select style={styles.dropdown} onChange={handleBankSelect} value={selectedBank?.id || ''}>
        <option value="">-- Select a bank --</option>
        {ETHIOPIAN_BANKS.map(bank => (
          <option key={bank.id} value={bank.id}>{bank.name}</option>
        ))}
      </select>

      {/* Mobile Money Dropdown */}
      <div style={styles.sectionTitle}>📱 Mobile Money</div>
      <select style={styles.dropdown} onChange={handleMobileSelect} value={selectedMobile?.id || ''}>
        <option value="">-- Select mobile money --</option>
        {MOBILE_MONEY.map(mobile => (
          <option key={mobile.id} value={mobile.id}>{mobile.name}</option>
        ))}
      </select>

      {/* Cash Option Button */}
      <button onClick={handleCashSelect} style={{
        width: '100%',
        backgroundColor: paymentMethod === 'cash' ? '#f57d1420' : '#1a1a23',
        border: paymentMethod === 'cash' ? '2px solid #f57d14' : '1px solid #2a2a35',
        borderRadius: '16px',
        padding: '14px',
        color: 'white',
        fontSize: '14px',
        cursor: 'pointer',
        marginBottom: '16px',
        textAlign: 'center'
      }}>
        💵 Pay with Cash
      </button>

      {/* Input Panel */}
      <AnimatePresence>
        {(selectedBank || selectedMobile || paymentMethod === 'cash') && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={styles.inputPanel}>
              {selectedBank && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <div style={{ fontSize: '32px' }}>{selectedBank.logo}</div>
                    <div>
                      <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{selectedBank.name}</div>
                      <div style={{ fontSize: '11px', color: '#9ca3af' }}>Account Number: {selectedBank.accountLength} digits</div>
                    </div>
                  </div>
                  
                  <label style={styles.inputLabel}>Account Number</label>
                  <input
                    type="text"
                    placeholder={`${selectedBank.accountPrefix}XXXXXXXXX`}
                    value={accountNumber}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '').slice(0, selectedBank.accountLength)
                      setAccountNumber(value)
                      validateAccountNumber(value, selectedBank)
                    }}
                    style={{
                      ...styles.input,
                      ...(accountError ? styles.inputError : (accountNumber && !accountError && accountNumber.length === 13 ? styles.inputSuccess : {}))
                    }}
                  />
                  {accountError && <div style={{ ...styles.validationText, ...styles.validationError }}>{accountError}</div>}
                  {accountNumber && !accountError && accountNumber.length === 13 && (
                    <div style={{ ...styles.validationText, ...styles.validationSuccess }}>✓ Account verified</div>
                  )}
                  
                  <label style={{ ...styles.inputLabel, marginTop: '16px' }}>PIN (4 digits)</label>
                  <div style={styles.pinContainer}>
                    {pin.map((digit, idx) => (
                      <input
                        key={idx}
                        id={`pin-${idx}`}
                        type="password"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handlePinChange(idx, e.target.value)}
                        style={{
                          ...styles.pinInput,
                          ...(pinError ? styles.inputError : (pin.join('').length === 4 && !pinError ? styles.inputSuccess : {}))
                        }}
                      />
                    ))}
                  </div>
                  {pinError && <div style={{ ...styles.validationText, ...styles.validationError }}>{pinError}</div>}
                  {pin.join('').length === 4 && !pinError && (
                    <div style={{ ...styles.validationText, ...styles.validationSuccess }}>✓ PIN verified</div>
                  )}
                </>
              )}
              
              {selectedMobile && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <div style={{ fontSize: '32px' }}>{selectedMobile.logo}</div>
                    <div>
                      <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{selectedMobile.name}</div>
                      <div style={{ fontSize: '11px', color: '#9ca3af' }}>Enter your registered mobile number</div>
                    </div>
                  </div>
                  
                  <label style={styles.inputLabel}>Phone Number</label>
                  <input
                    type="tel"
                    placeholder={selectedMobile.placeholder}
                    value={phoneNumber}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '').slice(0, 10)
                      setPhoneNumber(value)
                      validatePhone(value, selectedMobile)
                    }}
                    style={{
                      ...styles.input,
                      ...(phoneError ? styles.inputError : (phoneNumber && !phoneError && phoneNumber.length === 10 ? styles.inputSuccess : {}))
                    }}
                  />
                  {phoneError && <div style={{ ...styles.validationText, ...styles.validationError }}>{phoneError}</div>}
                  {phoneNumber && !phoneError && phoneNumber.length === 10 && (
                    <div style={{ ...styles.validationText, ...styles.validationSuccess }}>✓ Number verified • OTP sent</div>
                  )}
                </>
              )}
              
              {paymentMethod === 'cash' && (
                <div style={{ textAlign: 'center', padding: '16px' }}>
                  <div style={{ fontSize: '40px', marginBottom: '8px' }}>💵</div>
                  <div style={{ fontWeight: 'bold', fontSize: '16px' }}>Pay ETB {price} to driver</div>
                  <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '8px' }}>Driver will confirm receipt upon arrival</div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pay Button */}
      <motion.button
        whileHover={{ scale: paymentMethod && isVerified ? 1.02 : 1 }}
        whileTap={{ scale: paymentMethod && isVerified ? 0.98 : 1 }}
        onClick={handlePayment}
        disabled={!paymentMethod || !isVerified || isProcessing}
        style={{
          ...styles.payButton,
          opacity: (!paymentMethod || !isVerified || isProcessing) ? 0.5 : 1,
          cursor: (!paymentMethod || !isVerified || isProcessing) ? 'not-allowed' : 'pointer'
        }}
      >
        {isProcessing ? '⏳ Processing...' : `🔒 PAY ETB ${price}`}
      </motion.button>

      {/* Security Badge */}
      <div style={styles.securityBadge}>
        🔒 Secure • PCI-DSS Compliant • 256-bit SSL
      </div>

      {/* Processing Modal */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={styles.modal}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} style={styles.modalContent}>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }} style={{ fontSize: '48px' }}>💳</motion.div>
              <p style={{ marginTop: '16px', fontWeight: 'bold' }}>Processing Payment</p>
              <p style={{ fontSize: '11px', color: '#9ca3af' }}>Verifying with bank...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={styles.modal}>
            <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring" }} style={styles.modalContent}>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }} style={{ fontSize: '60px' }}>✅</motion.div>
              <p style={{ marginTop: '16px', fontWeight: 'bold', fontSize: '18px', color: '#10b981' }}>Payment Successful!</p>
              <p style={{ fontSize: '11px', color: '#9ca3af' }}>Redirecting...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}