import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ============================================
// MODAL SIZES
// ============================================

const modalSizes = {
  xs: { width: '320px' },
  sm: { width: '400px' },
  md: { width: '500px' },
  lg: { width: '700px' },
  xl: { width: '900px' },
  full: { width: '95%', maxWidth: '1200px' }
}

// ============================================
// MAIN MODAL COMPONENT
// ============================================

export function Modal({
  isOpen,
  onClose,
  children,
  title,
  size = 'md',
  closeOnOverlayClick = true,
  closeOnEscape = true,
  showCloseButton = true,
  animation = 'slide',
  className = ''
}) {
  useEffect(() => {
    if (isOpen && closeOnEscape) {
      const handleEsc = (e) => {
        if (e.key === 'Escape') onClose()
      }
      document.addEventListener('keydown', handleEsc)
      return () => document.removeEventListener('keydown', handleEsc)
    }
  }, [isOpen, closeOnEscape, onClose])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  const animations = {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 }
    },
    slide: {
      initial: { y: 50, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      exit: { y: 50, opacity: 0 }
    },
    scale: {
      initial: { scale: 0.9, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      exit: { scale: 0.9, opacity: 0 }
    },
    bottom: {
      initial: { y: '100%' },
      animate: { y: 0 },
      exit: { y: '100%' }
    }
  }

  const selectedAnimation = animations[animation]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}
          onClick={closeOnOverlayClick ? onClose : undefined}
        >
          <motion.div
            {...selectedAnimation}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            style={{
              ...modalSizes[size],
              backgroundColor: '#1a1a23',
              borderRadius: '24px',
              overflow: 'hidden',
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column'
            }}
            onClick={(e) => e.stopPropagation()}
            className={className}
          >
            {/* Header */}
            {(title || showCloseButton) && (
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 24px',
                borderBottom: '1px solid #2a2a35'
              }}>
                {title && <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>{title}</h2>}
                {showCloseButton && (
                  <button
                    onClick={onClose}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#9ca3af',
                      cursor: 'pointer',
                      fontSize: '24px',
                      padding: '0',
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    ✕
                  </button>
                )}
              </div>
            )}
            
            {/* Content */}
            <div style={{
              padding: '24px',
              overflowY: 'auto',
              flex: 1
            }}>
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ============================================
// MODAL HEADER
// ============================================

export function ModalHeader({ children, onClose }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 24px',
      borderBottom: '1px solid #2a2a35'
    }}>
      {children}
      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: '#9ca3af',
            cursor: 'pointer',
            fontSize: '24px'
          }}
        >
          ✕
        </button>
      )}
    </div>
  )
}

// ============================================
// MODAL BODY
// ============================================

export function ModalBody({ children }) {
  return (
    <div style={{ padding: '24px' }}>
      {children}
    </div>
  )
}

// ============================================
// MODAL FOOTER
// ============================================

export function ModalFooter({ children }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '12px',
      padding: '20px 24px',
      borderTop: '1px solid #2a2a35'
    }}>
      {children}
    </div>
  )
}

// ============================================
// CONFIRMATION MODAL
// ============================================

export function ConfirmModal({ isOpen, onClose, onConfirm, title, message, confirmText = 'Confirm', cancelText = 'Cancel', variant = 'danger' }) {
  const buttonStyles = {
    primary: { backgroundColor: '#f57d14', color: 'black' },
    danger: { backgroundColor: '#ef4444', color: 'white' },
    success: { backgroundColor: '#10b981', color: 'white' }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xs">
      <div style={{ textAlign: 'center', padding: '20px' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>
          {variant === 'danger' ? '⚠️' : variant === 'success' ? '✅' : '❓'}
        </div>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>{title}</h3>
        <p style={{ fontSize: '14px', color: '#9ca3af', marginBottom: '24px' }}>{message}</p>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              backgroundColor: '#2a2a35',
              color: 'white',
              padding: '10px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            style={{
              flex: 1,
              ...buttonStyles[variant],
              padding: '10px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  )
}

// ============================================
// BOTTOM SHEET MODAL
// ============================================

export function BottomSheet({ isOpen, onClose, children, title, height = 'auto' }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'flex-end'
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={{
              backgroundColor: '#1a1a23',
              borderRadius: '24px 24px 0 0',
              width: '100%',
              maxHeight: height === 'auto' ? '80vh' : height,
              overflow: 'hidden'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{
              padding: '16px',
              borderBottom: '1px solid #2a2a35',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ width: '40px' }} />
              <div style={{
                width: '40px',
                height: '4px',
                backgroundColor: '#2a2a35',
                borderRadius: '2px',
                margin: '0 auto'
              }} />
              <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', fontSize: '20px' }}>
                ✕
              </button>
            </div>
            {title && <h3 style={{ padding: '0 20px', fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>{title}</h3>}
            <div style={{ padding: '20px', overflowY: 'auto' }}>
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Modal