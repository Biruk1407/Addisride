import React, { createContext, useState, useContext } from 'react'

const RideContext = createContext()

export function RideProvider({ children }) {
  const [rideState, setRideState] = useState({
    status: 'idle', // idle, booking, searching, driver_found, on_ride, payment, completed
    pickup: null,
    destination: null,
    price: null,
    originalPrice: null,
    driver: null,
    paymentMethod: null,
    rideHistory: []
  })

  const startBooking = (pickup, destination) => {
    setRideState(prev => ({
      ...prev,
      status: 'booking',
      pickup,
      destination
    }))
  }

  const startSearching = (price, originalPrice) => {
    setRideState(prev => ({
      ...prev,
      status: 'searching',
      price,
      originalPrice
    }))
  }

  const driverFound = (driver) => {
    setRideState(prev => ({
      ...prev,
      status: 'driver_found',
      driver
    }))
  }

  const startRide = () => {
    setRideState(prev => ({
      ...prev,
      status: 'on_ride'
    }))
  }

  const completeRide = () => {
    setRideState(prev => ({
      ...prev,
      status: 'payment'
    }))
  }

  const completePayment = (paymentMethod) => {
    const completedRide = {
      id: Date.now(),
      pickup: rideState.pickup,
      destination: rideState.destination,
      price: rideState.price,
      originalPrice: rideState.originalPrice,
      driver: rideState.driver,
      paymentMethod: paymentMethod,
      date: new Date().toISOString(),
      savings: rideState.originalPrice - rideState.price
    }
    
    setRideState(prev => ({
      ...prev,
      status: 'completed',
      paymentMethod,
      rideHistory: [completedRide, ...prev.rideHistory]
    }))
    
    // Save to localStorage
    const savedRides = localStorage.getItem('addisride_rides')
    const rides = savedRides ? JSON.parse(savedRides) : []
    rides.unshift(completedRide)
    localStorage.setItem('addisride_rides', JSON.stringify(rides.slice(0, 50)))
  }

  const resetRide = () => {
    setRideState({
      status: 'idle',
      pickup: null,
      destination: null,
      price: null,
      originalPrice: null,
      driver: null,
      paymentMethod: null,
      rideHistory: rideState.rideHistory
    })
  }

  const getRideHistory = () => {
    const saved = localStorage.getItem('addisride_rides')
    return saved ? JSON.parse(saved) : rideState.rideHistory
  }

  return (
    <RideContext.Provider value={{
      rideState,
      startBooking,
      startSearching,
      driverFound,
      startRide,
      completeRide,
      completePayment,
      resetRide,
      getRideHistory
    }}>
      {children}
    </RideContext.Provider>
  )
}

export const useRide = () => {
  const context = useContext(RideContext)
  if (!context) {
    throw new Error('useRide must be used within a RideProvider')
  }
  return context
}