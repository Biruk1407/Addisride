import { useState, useEffect, useCallback, useRef } from 'react'
import { useInView } from 'react-intersection-observer'

// ============================================
// USE ANIMATION HOOK
// ============================================

export function useAnimation(options = {}) {
  const {
    duration = 300,
    delay = 0,
    easing = 'ease',
    direction = 'normal',
    fillMode = 'both',
    iterations = 1
  } = options
  
  const [isAnimating, setIsAnimating] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)
  const elementRef = useRef(null)
  
  const animate = useCallback((keyframes, timing = {}) => {
    if (!elementRef.current) return
    
    const mergedTiming = {
      duration,
      delay,
      easing,
      direction,
      fillMode,
      iterations,
      ...timing
    }
    
    setIsAnimating(true)
    
    const animation = elementRef.current.animate(keyframes, mergedTiming)
    
    animation.onfinish = () => {
      setIsAnimating(false)
      setHasAnimated(true)
    }
    
    return animation
  }, [duration, delay, easing, direction, fillMode, iterations])
  
  const fadeIn = useCallback((timing = {}) => {
    return animate([
      { opacity: 0, transform: 'translateY(20px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], timing)
  }, [animate])
  
  const fadeOut = useCallback((timing = {}) => {
    return animate([
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(20px)' }
    ], timing)
  }, [animate])
  
  const slideIn = useCallback((direction = 'left', timing = {}) => {
    const transforms = {
      left: ['translateX(-100%)', 'translateX(0)'],
      right: ['translateX(100%)', 'translateX(0)'],
      up: ['translateY(-100%)', 'translateY(0)'],
      down: ['translateY(100%)', 'translateY(0)']
    }
    
    return animate([
      { opacity: 0, transform: transforms[direction][0] },
      { opacity: 1, transform: transforms[direction][1] }
    ], timing)
  }, [animate])
  
  const slideOut = useCallback((direction = 'left', timing = {}) => {
    const transforms = {
      left: ['translateX(0)', 'translateX(-100%)'],
      right: ['translateX(0)', 'translateX(100%)'],
      up: ['translateY(0)', 'translateY(-100%)'],
      down: ['translateY(0)', 'translateY(100%)']
    }
    
    return animate([
      { opacity: 1, transform: transforms[direction][0] },
      { opacity: 0, transform: transforms[direction][1] }
    ], timing)
  }, [animate])
  
  const scaleIn = useCallback((timing = {}) => {
    return animate([
      { opacity: 0, transform: 'scale(0.8)' },
      { opacity: 1, transform: 'scale(1)' }
    ], timing)
  }, [animate])
  
  const scaleOut = useCallback((timing = {}) => {
    return animate([
      { opacity: 1, transform: 'scale(1)' },
      { opacity: 0, transform: 'scale(0.8)' }
    ], timing)
  }, [animate])
  
  const bounce = useCallback((timing = {}) => {
    return animate([
      { transform: 'translateY(0)' },
      { transform: 'translateY(-20px)' },
      { transform: 'translateY(0)' },
      { transform: 'translateY(-10px)' },
      { transform: 'translateY(0)' }
    ], { duration: 500, ...timing })
  }, [animate])
  
  const pulse = useCallback((timing = {}) => {
    return animate([
      { transform: 'scale(1)' },
      { transform: 'scale(1.05)' },
      { transform: 'scale(1)' }
    ], { duration: 400, ...timing })
  }, [animate])
  
  const shake = useCallback((timing = {}) => {
    return animate([
      { transform: 'translateX(0)' },
      { transform: 'translateX(-10px)' },
      { transform: 'translateX(10px)' },
      { transform: 'translateX(-5px)' },
      { transform: 'translateX(5px)' },
      { transform: 'translateX(0)' }
    ], { duration: 500, ...timing })
  }, [animate])
  
  const rotate = useCallback((degrees = 360, timing = {}) => {
    return animate([
      { transform: 'rotate(0deg)' },
      { transform: `rotate(${degrees}deg)` }
    ], timing)
  }, [animate])
  
  const flip = useCallback((timing = {}) => {
    return animate([
      { transform: 'perspective(400px) rotateY(0)' },
      { transform: 'perspective(400px) rotateY(180deg)' },
      { transform: 'perspective(400px) rotateY(0)' }
    ], { duration: 600, ...timing })
  }, [animate])
  
  return {
    ref: elementRef,
    isAnimating,
    hasAnimated,
    animate,
    fadeIn,
    fadeOut,
    slideIn,
    slideOut,
    scaleIn,
    scaleOut,
    bounce,
    pulse,
    shake,
    rotate,
    flip
  }
}

// ============================================
// USE SCROLL ANIMATION HOOK
// ============================================

export function useScrollAnimation(options = {}) {
  const {
    threshold = 0.3,
    triggerOnce = true,
    rootMargin = '0px 0px -100px 0px',
    animation = 'fadeIn'
  } = options
  
  const [ref, inView] = useInView({
    threshold,
    triggerOnce,
    rootMargin
  })
  
  const [hasAnimated, setHasAnimated] = useState(false)
  
  useEffect(() => {
    if (inView && !hasAnimated) {
      setHasAnimated(true)
    }
  }, [inView, hasAnimated])
  
  const getAnimationClass = () => {
    if (!hasAnimated) return 'opacity-0 transform translate-y-10'
    
    switch(animation) {
      case 'fadeIn':
        return 'animate-fade-in'
      case 'slideUp':
        return 'animate-slide-up'
      case 'slideLeft':
        return 'animate-slide-left'
      case 'slideRight':
        return 'animate-slide-right'
      case 'scale':
        return 'animate-scale-up'
      default:
        return 'animate-fade-in'
    }
  }
  
  return { ref, inView, hasAnimated, getAnimationClass }
}

// ============================================
// USE STAGGERED ANIMATION HOOK
// ============================================

export function useStaggeredAnimation(items, options = {}) {
  const {
    delayBetween = 100,
    initialDelay = 0,
    animationType = 'fadeIn'
  } = options
  
  const [animatedItems, setAnimatedItems] = useState([])
  const [isAnimating, setIsAnimating] = useState(false)
  
  useEffect(() => {
    if (items.length === 0) return
    
    setIsAnimating(true)
    setAnimatedItems([])
    
    const animateItems = async () => {
      for (let i = 0; i < items.length; i++) {
        await new Promise(resolve => setTimeout(resolve, delayBetween))
        setAnimatedItems(prev => [...prev, items[i]])
      }
      setIsAnimating(false)
    }
    
    const timer = setTimeout(animateItems, initialDelay)
    return () => clearTimeout(timer)
  }, [items, delayBetween, initialDelay])
  
  const getItemAnimationClass = (index) => {
    const isAnimated = animatedItems.some(item => 
      JSON.stringify(item) === JSON.stringify(items[index])
    )
    
    if (!isAnimated) return 'opacity-0 transform translate-y-4'
    
    switch(animationType) {
      case 'fadeIn':
        return 'animate-fade-in'
      case 'slideUp':
        return 'animate-slide-up'
      default:
        return 'animate-fade-in'
    }
  }
  
  return {
    animatedItems,
    isAnimating,
    progress: (animatedItems.length / items.length) * 100,
    getItemAnimationClass
  }
}

// ============================================
// USE HOVER ANIMATION HOOK
// ============================================

export function useHoverAnimation(options = {}) {
  const {
    scale = 1.05,
    duration = 200,
    easing = 'ease-out'
  } = options
  
  const [isHovered, setIsHovered] = useState(false)
  const elementRef = useRef(null)
  
  const handleMouseEnter = () => {
    setIsHovered(true)
    if (elementRef.current) {
      elementRef.current.style.transition = `transform ${duration}ms ${easing}`
      elementRef.current.style.transform = `scale(${scale})`
    }
  }
  
  const handleMouseLeave = () => {
    setIsHovered(false)
    if (elementRef.current) {
      elementRef.current.style.transform = 'scale(1)'
    }
  }
  
  useEffect(() => {
    const element = elementRef.current
    if (element) {
      element.addEventListener('mouseenter', handleMouseEnter)
      element.addEventListener('mouseleave', handleMouseLeave)
      
      return () => {
        element.removeEventListener('mouseenter', handleMouseEnter)
        element.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [])
  
  return { ref: elementRef, isHovered }
}

// ============================================
// USE LOADING ANIMATION HOOK
// ============================================

export function useLoadingAnimation(duration = 2000) {
  const [progress, setProgress] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const animationRef = useRef(null)
  
  const startLoading = useCallback((initialMessage = 'Loading...') => {
    setIsLoading(true)
    setProgress(0)
    setMessage(initialMessage)
    
    const startTime = Date.now()
    
    animationRef.current = requestAnimationFrame(function animate() {
      const elapsed = Date.now() - startTime
      const newProgress = Math.min(100, (elapsed / duration) * 100)
      setProgress(newProgress)
      
      if (newProgress < 100) {
        animationRef.current = requestAnimationFrame(animate)
      } else {
        setIsLoading(false)
      }
    })
  }, [duration])
  
  const stopLoading = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }
    setIsLoading(false)
    setProgress(100)
  }, [])
  
  const updateMessage = useCallback((newMessage) => {
    setMessage(newMessage)
  }, [])
  
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])
  
  return {
    isLoading,
    progress,
    message,
    startLoading,
    stopLoading,
    updateMessage
  }
}

// ============================================
// USE PARTICLE ANIMATION HOOK
// ============================================

export function useParticleAnimation(options = {}) {
  const {
    count = 50,
    duration = 2000,
    colors = ['#f57d14', '#10b981', '#3b82f6', '#ef4444', '#f59e0b']
  } = options
  
  const [particles, setParticles] = useState([])
  const containerRef = useRef(null)
  
  const createParticle = useCallback((x, y) => {
    return {
      id: Math.random(),
      x,
      y,
      size: 5 + Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      velocityX: (Math.random() - 0.5) * 10,
      velocityY: (Math.random() - 0.5) * 10 - 5,
      life: 1,
      createdAt: Date.now()
    }
  }, [colors])
  
  const burst = useCallback((x, y) => {
    const newParticles = Array(count).fill().map(() => createParticle(x, y))
    setParticles(newParticles)
    
    setTimeout(() => {
      setParticles([])
    }, duration)
  }, [count, createParticle, duration])
  
  const updateParticles = useCallback(() => {
    setParticles(prev => prev.map(particle => ({
      ...particle,
      x: particle.x + particle.velocityX,
      y: particle.y + particle.velocityY,
      life: 1 - (Date.now() - particle.createdAt) / duration
    })).filter(p => p.life > 0))
  }, [duration])
  
  useEffect(() => {
    if (particles.length > 0) {
      const interval = setInterval(updateParticles, 16)
      return () => clearInterval(interval)
    }
  }, [particles.length, updateParticles])
  
  return {
    containerRef,
    particles,
    burst,
    hasActiveParticles: particles.length > 0
  }
}

// ============================================
// USE CONFETTI ANIMATION HOOK
// ============================================

export function useConfetti(options = {}) {
  const {
    duration = 3000,
    particleCount = 100,
    spread = 70,
    origin = { y: 0.6 }
  } = options
  
  const [isActive, setIsActive] = useState(false)
  const canvasRef = useRef(null)
  
  const fireConfetti = useCallback(() => {
    setIsActive(true)
    
    // Simulate confetti (in real app, use canvas-confetti library)
    setTimeout(() => {
      setIsActive(false)
    }, duration)
  }, [duration])
  
  return {
    canvasRef,
    isActive,
    fireConfetti
  }
}

export default useAnimation