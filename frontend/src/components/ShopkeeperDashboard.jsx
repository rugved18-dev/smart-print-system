import React, { useEffect, useState } from 'react'
import { useApi } from '../context/ApiContext'
import toast from 'react-hot-toast'
import { Button, Badge, Spinner, EmptyState, Card } from './CommonComponents'
import { Eye, Printer, CheckCircle, Download, Edit2, Trash2 } from 'lucide-react'

// ShopkeeperDashboard Component
export const ShopkeeperDashboard = () => {
  const { fetchOrders, updateOrderStatus, loading } = useApi()
  const [orders, setOrders] = useState([])
  const [filteredOrders, setFilteredOrders] = useState([])
  const [statusFilter, setStatusFilter] = useState('all')
  const [refreshing, setRefreshing] = useState(false)

  // Load orders on component mount
  useEffect(() => {
    loadOrders()
  }, [])

  // Refresh orders every 10 seconds
  useEffect(() => {
    const interval = setInterval(loadOrders, 10000)
    return () => clearInterval(interval)
  }, [])

  // Load orders based on status filter
  useEffect(() => {
    if (statusFilter === 'all') {
      setFilteredOrders(orders)
    } else {
      setFilteredOrders(orders.filter((order) => order.status === statusFilter))
    }
  }, [statusFilter, orders])

  const loadOrders = async () => {
    try {
      const data = await fetchOrders()
      setOrders(data || [])
    } catch (error) {
      console.error('Failed to load orders:', error)
    }
  }

  // Handle view file with debugging and file type handling
  const handleViewFile = (order) => {
    console.log('👁️ Preview button clicked')
    console.log('📋 Order Object:', order)
    console.log('📁 File URL:', order.fileUrl)
    console.log('📄 File Type:', order.fileType)

    if (!order.fileUrl) {
      console.error('❌ Invalid file URL:', order.fileUrl)
      toast.error('File URL is invalid or missing')
      return
    }

    // Construct full URL if it's a relative path
    let fullUrl = order.fileUrl
    if (order.fileUrl.startsWith('/')) {
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
      const baseUrl = apiBaseUrl.replace('/api', '') // Remove /api to get base URL
      fullUrl = `${baseUrl}${order.fileUrl}`
    }

    console.log('🔗 Full URL to open:', fullUrl)

    // For DOCX files, download instead of preview
    if (order.fileType === 'docx') {
      console.log('📥 Downloading DOCX file...')
      const a = document.createElement('a')
      a.href = fullUrl
      a.download = order.fileName
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    } else {
      // For PDF and images, open in new tab
      console.log('🌐 Opening file in new tab...')
      window.open(fullUrl, '_blank')
    }
  }

  // Handle print with debugging and file type handling
  const handlePrint = async (order) => {
    try {
      console.log('🖨️  Print button clicked')
      console.log('📋 Order Object:', order)
      console.log('📁 File URL:', order.fileUrl)
      console.log('📄 File Type:', order.fileType)

      if (!order.fileUrl) {
        console.error('❌ Invalid file URL:', order.fileUrl)
        toast.error('File URL is invalid or missing')
        return
      }

      // Construct full URL if it's a relative path
      let fullUrl = order.fileUrl
      if (order.fileUrl.startsWith('/')) {
        const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
        const baseUrl = apiBaseUrl.replace('/api', '') // Remove /api to get base URL
        fullUrl = `${baseUrl}${order.fileUrl}`
      }

      console.log('🔗 Full URL to open:', fullUrl)

      // For DOCX files, download instead of trying to print
      if (order.fileType === 'docx') {
        console.log('📥 Downloading DOCX file for offline access...')
        const a = document.createElement('a')
        a.href = fullUrl
        a.download = order.fileName
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        toast.info('DOCX file downloaded. Open with Microsoft Word to print.')
      } else {
        // For PDF and images, open in new tab for printing
        console.log('🌐 Opening file in new tab for printing...')
        window.open(fullUrl, '_blank')
      }

      // Update status to "printing"
      console.log('⏳ Updating order status to "printing"...')
      await updateOrderStatus(order._id, 'printing')
      setOrders(orders.map((o) => (o._id === order._id ? { ...o, status: 'printing' } : o)))

      console.log('✅ Status updated to Printing')
      toast.success('Status updated to Printing')
    } catch (error) {
      console.error('❌ Error in handlePrint:', error)
      toast.error('Failed to update status')
    }
  }

  // Handle mark as completed
  const handleMarkCompleted = async (orderId) => {
    try {
      await updateOrderStatus(orderId, 'completed')
      setOrders(orders.map((o) => (o._id === orderId ? { ...o, status: 'completed' } : o)))
      toast.success('Order marked as completed')
    } catch (error) {
      toast.error('Failed to update status')
    }
  }

  // Handle mark as collected
  const handleMarkCollected = async (orderId) => {
    try {
      await updateOrderStatus(orderId, 'collected')
      setOrders(orders.map((o) => (o._id === orderId ? { ...o, status: 'collected' } : o)))
      toast.success('Order marked as collected')
    } catch (error) {
      toast.error('Failed to update status')
    }
  }

  // Statistics
  const stats = {
    pending: orders.filter((o) => o.status === 'pending').length,
    printing: orders.filter((o) => o.status === 'printing').length,
    completed: orders.filter((o) => o.status === 'completed').length,
    collected: orders.filter((o) => o.status === 'collected').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">🖨️ Shopkeeper Dashboard</h1>
        <Button
          variant="secondary"
          onClick={() => {
            setRefreshing(true)
            loadOrders().finally(() => setRefreshing(false))
          }}
          disabled={refreshing}
        >
          {refreshing ? 'Refreshing...' : '🔄 Refresh'}
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Pending', value: stats.pending, color: 'bg-yellow-50 border-yellow-200' },
          { label: 'Printing', value: stats.printing, color: 'bg-blue-50 border-blue-200' },
          { label: 'Completed', value: stats.completed, color: 'bg-green-50 border-green-200' },
          { label: 'Collected', value: stats.collected, color: 'bg-purple-50 border-purple-200' },
        ].map((stat) => (
          <Card key={stat.label} className={`${stat.color} border`}>
            <p className="text-gray-600 text-sm">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'pending', 'printing', 'completed', 'collected'].map((status) => (
          <Button
            key={status}
            variant={statusFilter === status ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setStatusFilter(status)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Button>
        ))}
      </div>

      {/* Orders Table */}
      <Card>
        {loading ? (
          <Spinner />
        ) : filteredOrders.length === 0 ? (
          <EmptyState title="No Orders" message="No print orders found" icon={Printer} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">Customer</th>
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">File</th>
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">Config</th>
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">Price</th>
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">Time</th>
                  <th className="text-left py-3 px-4 text-gray-700 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr
                    key={order._id}
                    className="border-b border-gray-200 hover:bg-gray-50 transition"
                  >
                    <td className="py-3 px-4 text-gray-900 font-medium">{order.customerName}</td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-600">{order.fileName}</span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      <div className="space-y-1">
                        <p>📋 {order.copies}x {order.colorMode === 'bw' ? 'B&W' : 'Color'}</p>
                        <p>📄 {order.printSide === 'single' ? 'Single' : 'Double'}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-900 font-medium">₹{order.estimatedPrice}</td>
                    <td className="py-3 px-4">
                      <Badge status={order.status} />
                    </td>
                    <td className="py-3 px-4 text-gray-600 text-sm">
                      {new Date(order.createdAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        {/* View File Button */}
                        <button
                          onClick={() => handleViewFile(order)}
                          className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded"
                          title="View file"
                        >
                          <Eye size={18} />
                        </button>

                        {/* Print Button - Only for pending orders */}
                        {order.status === 'pending' && (
                          <button
                            onClick={() => handlePrint(order)}
                            className="text-green-600 hover:text-green-800 p-2 hover:bg-green-50 rounded"
                            title="Print"
                          >
                            <Printer size={18} />
                          </button>
                        )}

                        {/* Mark Completed - For printing orders */}
                        {order.status === 'printing' && (
                          <button
                            onClick={() => handleMarkCompleted(order._id)}
                            className="text-purple-600 hover:text-purple-800 p-2 hover:bg-purple-50 rounded"
                            title="Mark as completed"
                          >
                            <CheckCircle size={18} />
                          </button>
                        )}

                        {/* Mark Collected - For completed orders */}
                        {order.status === 'completed' && (
                          <button
                            onClick={() => handleMarkCollected(order._id)}
                            className="text-indigo-600 hover:text-indigo-800 p-2 hover:bg-indigo-50 rounded"
                            title="Mark as collected"
                          >
                            <Download size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
