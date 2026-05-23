import express from 'express'
import {
  uploadPrintOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
} from '../controllers/orderController.js'

const router = express.Router()

// Routes for Print Orders
router.post('/upload', uploadPrintOrder) // Create new print order
router.get('/', getAllOrders) // Get all orders
router.get('/:id', getOrderById) // Get specific order
router.patch('/:id/status', updateOrderStatus) // Update order status
router.delete('/:id', deleteOrder) // Delete order (admin only)

export default router
