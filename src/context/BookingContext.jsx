import React, { createContext, useState, useContext } from 'react'

const BookingContext = createContext()

export function BookingProvider({ children }) {
  const [bookingState, setBookingState] = useState({
    pickup: null,
    destination: null,
    selectedMood: 'quiet',
    offerPrice: null,
    originalPrice: null,
    isNegotiating: false,
    step: 'location' // location, negotiation, confirming
  })

  const setPickup = (location) => {
    setBookingState(prev => ({ ...prev, pickup: location }))
  }

  const setDestination = (location) => {
    setBookingState(prev => ({ ...prev, destination: location }))
  }

  const setMood = (mood) => {
    setBookingState(prev => ({ ...prev, selectedMood: mood }))
  }

  const setOfferPrice = (price, originalPrice) => {
    setBookingState(prev => ({ 
      ...prev, 
      offerPrice: price, 
      originalPrice: originalPrice,
      step: 'confirming'
    }))
  }

  const resetBooking = () => {
    setBookingState({
      pickup: null,
      destination: null,
      selectedMood: 'quiet',
      offerPrice: null,
      originalPrice: null,
      isNegotiating: false,
      step: 'location'
    })
  }

  const calculateEstimatedPrice = () => {
    if (bookingState.pickup && bookingState.destination) {
      return Math.floor((bookingState.pickup.basePrice + bookingState.destination.basePrice) / 2)
    }
    return 0
  }

  return (
    <BookingContext.Provider value={{
      bookingState,
      setPickup,
      setDestination,
      setMood,
      setOfferPrice,
      resetBooking,
      calculateEstimatedPrice
    }}>
      {children}
    </BookingContext.Provider>
  )
}

export const useBooking = () => {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider')
  }
  return context
}