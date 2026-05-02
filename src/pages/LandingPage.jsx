import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

// Simple icon components
const CarIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f57d14" strokeWidth="2"><path d="M5 17H3a2 2 0 0 1-2-2v-3l1-5h18l1 5v3a2 2 0 0 1-2 2h-2"/><path d="M19 17v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2"/><path d="M9 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>
const ShieldIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><path d="M12 2L3 7v7c0 5 9 8 9 8s9-3 9-8V7l-9-5z"/><path d="M12 2v20"/></svg>
const ClockIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
const AwardIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2"><circle cx="12" cy="8" r="6"/><path d="M5 21l3-5 4 3 4-3 3 5"/></svg>
const MapPinIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
const StarIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
const ArrowRightIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const MenuIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
const XIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>

// ============================================
// STYLES
// ============================================

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#0a0a0f',
    color: 'white',
    overflowX: 'hidden',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    transition: 'all 0.3s ease',
    padding: '16px 0'
  },
  navScrolled: {
    backgroundColor: 'rgba(26, 26, 35, 0.95)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
    padding: '12px 0'
  },
  containerCustom: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px'
  },
  flexBetween: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer'
  },
  logoIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    backgroundColor: '#f57d14',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  logoText: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: 'white'
  },
  logoAccent: {
    color: '#f57d14'
  },
  navLinks: {
    display: 'none',
    alignItems: 'center',
    gap: '32px'
  },
  navLink: {
    color: '#9ca3af',
    textDecoration: 'none',
    transition: 'color 0.2s',
    cursor: 'pointer'
  },
  signInBtn: {
    padding: '10px 20px',
    borderRadius: '12px',
    backgroundColor: '#f57d14',
    color: 'black',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer'
  },
  heroSection: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    paddingTop: '80px'
  },
  heroGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '48px',
    alignItems: 'center'
  },
  heroBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '4px 12px',
    borderRadius: '9999px',
    backgroundColor: 'rgba(245,125,20,0.2)',
    border: '1px solid rgba(245,125,20,0.3)',
    marginBottom: '24px'
  },
  heroBadgeDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#f57d14'
  },
  heroBadgeText: {
    fontSize: '14px',
    color: '#f57d14'
  },
  heroTitle: {
    fontSize: '44px',
    fontWeight: 'bold',
    marginBottom: '20px',
    lineHeight: 1.2
  },
  heroSubtitle: {
    fontSize: '18px',
    color: '#9ca3af',
    marginBottom: '32px',
    lineHeight: 1.5
  },
  buttonGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '32px'
  },
  primaryBtn: {
    padding: '14px 28px',
    borderRadius: '12px',
    backgroundColor: '#f57d14',
    color: 'black',
    fontWeight: 'bold',
    fontSize: '16px',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  },
  secondaryBtn: {
    padding: '14px 28px',
    borderRadius: '12px',
    backgroundColor: 'transparent',
    color: '#f57d14',
    fontWeight: 'bold',
    fontSize: '16px',
    border: '2px solid #f57d14',
    cursor: 'pointer'
  },
  ratingContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    paddingTop: '16px'
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: '2px solid #0a0a0f',
    objectFit: 'cover'
  },
  statsSection: {
    padding: '60px 0'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px'
  },
  statCard: {
    backgroundColor: '#1a1a23',
    borderRadius: '16px',
    padding: '24px',
    textAlign: 'center'
  },
  statValue: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#f57d14',
    marginBottom: '8px'
  },
  statLabel: {
    fontSize: '14px',
    color: '#9ca3af'
  },
  featuresSection: {
    padding: '60px 0'
  },
  sectionTitle: {
    fontSize: '32px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '16px'
  },
  sectionSubtitle: {
    fontSize: '16px',
    color: '#9ca3af',
    textAlign: 'center',
    maxWidth: '600px',
    margin: '0 auto 40px'
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '20px'
  },
  featureCard: {
    backgroundColor: '#1a1a23',
    borderRadius: '16px',
    padding: '24px',
    transition: 'transform 0.3s'
  },
  featureIcon: {
    marginBottom: '16px'
  },
  featureTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '8px'
  },
  featureDesc: {
    fontSize: '14px',
    color: '#9ca3af',
    lineHeight: 1.5
  },
  gradientText: {
    background: 'linear-gradient(135deg, #f57d14, #f59e0b)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  ctaSection: {
    backgroundColor: '#1a1a23',
    borderRadius: '24px',
    padding: '48px 24px',
    textAlign: 'center',
    marginBottom: '60px'
  },
  ctaTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    marginBottom: '16px'
  },
  footer: {
    padding: '40px 0',
    borderTop: '1px solid #1a1a23',
    textAlign: 'center',
    color: '#9ca3af',
    fontSize: '14px'
  }
}

// ============================================
// MEDIA QUERIES
// ============================================

const mediaStyles = `
  @media (min-width: 768px) {
    .hero-grid { grid-template-columns: 1fr 1fr !important; }
    .stats-grid { grid-template-columns: repeat(4, 1fr) !important; }
    .features-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .button-group { flex-direction: row !important; }
    .nav-links { display: flex !important; }
    .mobile-menu-btn { display: none !important; }
    .hero-title { font-size: 56px !important; }
  }
  @media (min-width: 1024px) {
    .features-grid { grid-template-columns: repeat(3, 1fr) !important; }
  }
`

// ============================================
// COUNT UP HOOK
// ============================================

function useCountUp(targetValue, duration = 2000) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime = null
    let animationFrame = null

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(easedProgress * targetValue))
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [targetValue, duration])

  return count
}

// ============================================
// STAT CARD COMPONENT
// ============================================

function StatCard({ stat }) {
  const [hasAnimated, setHasAnimated] = useState(false)
  const [ref, setRef] = useState(null)
  const count = useCountUp(hasAnimated ? stat.value : 0, 2000)

  useEffect(() => {
    if (!ref) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(ref)
    return () => observer.disconnect()
  }, [ref, hasAnimated])

  return (
    <div ref={setRef} style={styles.statCard}>
      <div style={styles.statValue}>
        {hasAnimated ? count.toLocaleString() : '0'}{stat.suffix}
      </div>
      <div style={styles.statLabel}>{stat.label}</div>
    </div>
  )
}

// ============================================
// FEATURE CARD COMPONENT
// ============================================

function FeatureCard({ feature, icon }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      style={styles.featureCard}
    >
      <div style={styles.featureIcon}>{icon}</div>
      <h3 style={styles.featureTitle}>{feature.title}</h3>
      <p style={styles.featureDesc}>{feature.desc}</p>
    </motion.div>
  )
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Simple navigation without useNavigate
  const handleBookRide = () => {
    alert('Booking page coming soon! Click OK to continue.')
    // window.location.href = '/booking'
  }

  const handleBecomeDriver = () => {
    alert('Driver signup coming soon!')
  }

  const handleSignIn = () => {
    alert('Sign in coming soon!')
  }

  const stats = [
    { id: 1, label: "Happy Riders", value: 50000, suffix: "+" },
    { id: 2, label: "Active Drivers", value: 1240, suffix: "+" },
    { id: 3, label: "Daily Rides", value: 5320, suffix: "+" },
    { id: 4, label: "Customer Rating", value: 48, suffix: "★" }
  ]

  const features = [
    { id: 1, title: "Instant Booking", desc: "Book a ride in seconds with our smart location search.", icon: <CarIcon /> },
    { id: 2, title: "Safe & Secure", desc: "All drivers are vetted and verified for your safety.", icon: <ShieldIcon /> },
    { id: 3, title: "Quick Arrival", desc: "Average driver arrival time of 3-5 minutes.", icon: <ClockIcon /> },
    { id: 4, title: "Best Prices", desc: "Negotiate fares directly with drivers.", icon: <AwardIcon /> },
    { id: 5, title: "Local Landmarks", desc: "Navigate easily using famous Addis Ababa landmarks.", icon: <MapPinIcon /> },
    { id: 6, title: "Top Rated", desc: "All drivers have 4.5+ star ratings.", icon: <StarIcon /> }
  ]

  return (
    <>
      <style>{mediaStyles}</style>
      <div style={styles.container}>
        
        {/* Navigation */}
        <div style={{ ...styles.nav, ...(isScrolled ? styles.navScrolled : {}) }}>
          <div style={{ ...styles.containerCustom, ...styles.flexBetween }}>
            <div style={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div style={styles.logoIcon}>
                <span style={{ fontSize: '20px' }}>🚖</span>
              </div>
              <span style={styles.logoText}>Addis<span style={styles.logoAccent}>Ride</span></span>
            </div>

            <div className="nav-links" style={styles.navLinks}>
              <a href="#" style={styles.navLink}>Home</a>
              <a href="#" style={styles.navLink}>Features</a>
              <a href="#" style={styles.navLink}>How It Works</a>
              <a href="#" style={styles.navLink}>Testimonials</a>
              <button style={styles.signInBtn} onClick={handleSignIn}>Sign In</button>
            </div>

            <button className="mobile-menu-btn" style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{ position: 'fixed', top: '70px', left: 0, right: 0, backgroundColor: '#1a1a23', zIndex: 49, padding: '16px', borderBottom: '1px solid #2a2a35' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none', padding: '8px 0' }}>Home</a>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none', padding: '8px 0' }}>Features</a>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none', padding: '8px 0' }}>How It Works</a>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none', padding: '8px 0' }}>Testimonials</a>
                <button style={styles.signInBtn} onClick={handleSignIn}>Sign In</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Section */}
        <motion.section style={{ opacity, ...styles.heroSection }}>
          <div style={styles.containerCustom}>
            <div className="hero-grid" style={styles.heroGrid}>
              <div>
                <div style={styles.heroBadge}>
                  <div style={styles.heroBadgeDot} />
                  <span style={styles.heroBadgeText}>Available in Addis Ababa</span>
                </div>
                <h1 style={styles.heroTitle}>
                  Ride Smart Across{' '}
                  <span style={styles.gradientText}>Addis Ababa</span>
                </h1>
                <p style={styles.heroSubtitle}>
                  Fast, affordable, and reliable taxi booking with local landmarks,
                  fare negotiation, and the best drivers in the city.
                </p>
                <div className="button-group" style={styles.buttonGroup}>
                  <button style={styles.primaryBtn} onClick={handleBookRide}>
                    Book a Ride <ArrowRightIcon />
                  </button>
                  <button style={styles.secondaryBtn} onClick={handleBecomeDriver}>
                    Become a Driver
                  </button>
                </div>
                <div style={styles.ratingContainer}>
                  <div style={{ display: 'flex', gap: '-8px' }}>
                    {[1, 2, 3, 4].map((i) => (
                      <img
                        key={i}
                        src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'women' : 'men'}/${i}.jpg`}
                        alt="User"
                        style={{ ...styles.avatar, marginLeft: i > 1 ? '-8px' : 0 }}
                      />
                    ))}
                  </div>
                  <div>
                    <div style={{ display: 'flex', color: '#fbbf24' }}>
                      {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                    </div>
                    <p style={{ fontSize: '12px', color: '#9ca3af' }}>Trusted by 50,000+ riders</p>
                  </div>
                </div>
              </div>
              <div>
                <div style={{ position: 'relative' }}>
                  <div style={{ width: '100%', height: '400px', backgroundColor: '#1a1a23', borderRadius: '24px', overflow: 'hidden' }}>
                    <img 
                      src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop" 
                      alt="Taxi" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Stats Section */}
        <div style={styles.statsSection}>
          <div style={styles.containerCustom}>
            <div className="stats-grid" style={styles.statsGrid}>
              {stats.map(stat => <StatCard key={stat.id} stat={stat} />)}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div style={styles.featuresSection}>
          <div style={styles.containerCustom}>
            <h2 style={styles.sectionTitle}>The <span style={styles.gradientText}>Smartest Way</span> to Travel</h2>
            <p style={styles.sectionSubtitle}>Experience the future of taxi booking with features designed specifically for Addis Ababa.</p>
            <div className="features-grid" style={styles.featuresGrid}>
              {features.map(feature => (
                <FeatureCard key={feature.id} feature={feature} icon={feature.icon} />
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div style={styles.containerCustom}>
          <div style={styles.ctaSection}>
            <h2 style={styles.ctaTitle}>Ready to <span style={styles.gradientText}>Ride Smart?</span></h2>
            <p style={{ color: '#9ca3af', marginBottom: '32px' }}>Join thousands of happy riders who trust AddisRide for their daily commute.</p>
            <button style={styles.primaryBtn} onClick={handleBookRide}>
              Get Started Now <ArrowRightIcon />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <div style={styles.containerCustom}>
            &copy; 2024 AddisRide. All rights reserved. Made with ❤️ for Addis Ababa.
          </div>
        </div>
      </div>
    </>
  )
}