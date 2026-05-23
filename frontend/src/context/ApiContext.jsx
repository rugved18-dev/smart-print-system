import React, { createContext, useContext, useState, useCallback } from 'react'

// Create API Context
const ApiContext = createContext()

// API Context Provider Component
export const ApiProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

  // Fetch all orders
  const fetchOrders = useCallback(async (status = null) => {
    setLoading(true)
    setError(null)
    try {
      const url = status ? `${API_BASE_URL}/orders?status=${status}` : `${API_BASE_URL}/orders`
      const response = await fetch(url)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch orders')
      }

      return data.orders || []
    } catch (err) {
      setError(err.message)
      console.error('Fetch error:', err)
      return []
    } finally {
      setLoading(false)
    }
  }, [API_BASE_URL])

  // Fetch single order
  const fetchOrderById = useCallback(
    async (id) => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`${API_BASE_URL}/orders/${id}`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch order')
        }

        return data.order
      } catch (err) {
        setError(err.message)
        return null
      } finally {
        setLoading(false)
      }
    },
    [API_BASE_URL]
  )

  // Submit print order with file upload
  const submitPrintOrder = useCallback(
    async (orderData, file) => {
      setLoading(true)
      setError(null)
      try {
        // Use FormData for file upload
        const formData = new FormData()
        
        // Add file if provided
        if (file) {
          formData.append('file', file)
        }
        
        // Add order data fields
        formData.append('customerName', orderData.customerName)
        formData.append('fileName', orderData.fileName)
        formData.append('fileType', orderData.fileType)
        formData.append('copies', orderData.copies)
        formData.append('colorMode', orderData.colorMode)
        formData.append('printSide', orderData.printSide)
        formData.append('paperSize', orderData.paperSize)
        formData.append('estimatedPrice', orderData.estimatedPrice)

        const response = await fetch(`${API_BASE_URL}/orders/upload`, {
          method: 'POST',
          body: formData,
          // Don't set Content-Type header - browser will set it with boundary
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to submit order')
        }

        return data
      } catch (err) {
        setError(err.message)
        throw err
      } finally {
        setLoading(false)
      }
    },
    [API_BASE_URL]
  )

  // Update order status
  const updateOrderStatus = useCallback(
    async (orderId, newStatus) => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`${API_BASE_URL}/orders/${orderId}/status`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ status: newStatus }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to update status')
        }

        return data.order
      } catch (err) {
        setError(err.message)
        throw err
      } finally {
        setLoading(false)
      }
    },
    [API_BASE_URL]
  )

  return (
    <ApiContext.Provider
      value={{
        loading,
        error,
        fetchOrders,
        fetchOrderById,
        submitPrintOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </ApiContext.Provider>
  )
}

// Custom hook to use API Context
export const useApi = () => {
  const context = useContext(ApiContext)
  if (!context) {
    throw new Error('useApi must be used within ApiProvider')
  }
  return context
}
