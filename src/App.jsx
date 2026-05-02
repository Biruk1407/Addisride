import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

// Pages
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import BookingPage from './pages/BookingPage'
import WaitingPage from './pages/WaitingPage'
import DriverFoundPage from './pages/DriverFoundPage'
import PaymentPage from './pages/PaymentPage'
import TripSummaryPage from './pages/TripSummaryPage'
import RideHistoryPage from './pages/RideHistoryPage'
import DriverDashboardPage from './pages/DriverDashboardPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import ProfilePage from './pages/ProfilePage'

// Context Providers
import { AuthProvider, useAuth } from './context/AuthContext'
import { RideProvider, useRide } from './context/RideContext'
import { BookingProvider } from './context/BookingContext'
import { NotificationProvider } from './context/NotificationContext'
import { ThemeProvider } from './context/ThemeContext'

// Protected Route Component
function ProtectedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated } = useAuth()
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />
  }
  
  return children
}

// Role-based redirect
function RoleRedirect() {
  const { user, isAuthenticated } = useAuth()
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  if (user?.role === 'driver') {
    return <Navigate to="/driver-dashboard" replace />
  }
  
  if (user?.role === 'admin') {
    return <Navigate to="/admin-dashboard" replace />
  }
  
  return <Navigate to="/booking" replace />
}

// Main App with Routes
function AppRoutes() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Protected Rider Routes */}
        <Route path="/booking" element={
          <ProtectedRoute allowedRoles={['rider']}>
            <BookingPage />
          </ProtectedRoute>
        } />
        <Route path="/waiting" element={
          <ProtectedRoute allowedRoles={['rider']}>
            <WaitingPage />
          </ProtectedRoute>
        } />
        <Route path="/driver-found" element={
          <ProtectedRoute allowedRoles={['rider']}>
            <DriverFoundPage />
          </ProtectedRoute>
        } />
        <Route path="/payment" element={
          <ProtectedRoute allowedRoles={['rider']}>
            <PaymentPage />
          </ProtectedRoute>
        } />
        <Route path="/trip-summary" element={
          <ProtectedRoute allowedRoles={['rider']}>
            <TripSummaryPage />
          </ProtectedRoute>
        } />
        <Route path="/ride-history" element={
          <ProtectedRoute allowedRoles={['rider']}>
            <RideHistoryPage />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute allowedRoles={['rider', 'driver', 'admin']}>
            <ProfilePage />
          </ProtectedRoute>
        } />
        
        {/* Driver Routes */}
        <Route path="/driver-dashboard" element={
          <ProtectedRoute allowedRoles={['driver']}>
            <DriverDashboardPage />
          </ProtectedRoute>
        } />
        
        {/* Admin Routes */}
        <Route path="/admin-dashboard" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboardPage />
          </ProtectedRoute>
        } />
        
        {/* Role-based redirect after login */}
        <Route path="/dashboard" element={<RoleRedirect />} />
      </Routes>
    </AnimatePresence>
  )
}

// Main App with all providers
function App() {
  return (
    <Router>
      <AuthProvider>
        <RideProvider>
          <BookingProvider>
            <NotificationProvider>
              <ThemeProvider>
                <AppRoutes />
              </ThemeProvider>
            </NotificationProvider>
          </BookingProvider>
        </RideProvider>
      </AuthProvider>
    </Router>
  )
}

export default App