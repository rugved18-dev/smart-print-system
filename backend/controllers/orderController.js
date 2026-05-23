import PrintOrder from '../models/PrintOrder.js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

// Get __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '../uploads')
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

// Calculate price based on print settings
const calculatePrice = (pageCount, copies, colorMode, printSide) => {
  const basePrice = colorMode === 'color' ? 5 : 2 // Price per page
  let totalPrice = basePrice * pageCount * copies

  // Double-sided printing might have different pricing logic
  // For now, we keep it simple
  return totalPrice
}

// 1. CREATE - Upload file and create print order
export const uploadPrintOrder = async (req, res) => {
  try {
    const {
      customerName,
      fileName,
      fileType,
      copies,
      colorMode,
      printSide,
      paperSize,
      estimatedPrice,
    } = req.body

    // Validate required fields
    if (!customerName || !fileName || !fileType) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields (customerName, fileName, fileType)',
      })
    }

    // Check if file was uploaded
    if (!req.files || !req.files.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded',
      })
    }

    const uploadedFile = req.files.file

    // Validate file type
    const allowedTypes = ['pdf', 'docx', 'jpg', 'jpeg', 'png']
    if (!allowedTypes.includes(fileType.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: 'File type not allowed. Allowed types: ' + allowedTypes.join(', '),
      })
    }

    // Generate unique filename
    const timestamp = Date.now()
    const randomStr = Math.random().toString(36).substring(7)
    const finalFileName = `${timestamp}-${randomStr}-${uploadedFile.name}`

    // Save file to uploads directory
    const uploadPath = path.join(uploadsDir, finalFileName)
    await uploadedFile.mv(uploadPath)

    console.log(`✅ File uploaded successfully: ${finalFileName}`)

    // Construct file URL for serving
    const fileUrl = `/uploads/${finalFileName}`

    // Create new print order
    const printOrder = new PrintOrder({
      customerName,
      fileUrl,
      fileName: uploadedFile.name,
      fileType: fileType.toLowerCase(),
      copies: parseInt(copies),
      colorMode,
      printSide,
      paperSize,
      estimatedPrice: parseFloat(estimatedPrice),
      status: 'pending',
    })

    // Save to database
    await printOrder.save()

    console.log(`✅ Print order created: ${printOrder._id}`)
    console.log(`📁 File URL: ${fileUrl}`)

    res.status(201).json({
      success: true,
      message: 'Print order created successfully',
      orderId: printOrder._id,
      order: printOrder,
      fileUrl: fileUrl,
    })
  } catch (error) {
    console.error('Upload error:', error)
    res.status(500).json({
      success: false,
      message: 'Error uploading print order',
      error: error.message,
    })
  }
}

// 2. READ - Get all print orders (with optional filtering)
export const getAllOrders = async (req, res) => {
  try {
    const { status } = req.query

    // Build filter object
    const filter = {}
    if (status) {
      filter.status = status
    }

    // Fetch orders sorted by creation date (newest first)
    const orders = await PrintOrder.find(filter).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    })
  } catch (error) {
    console.error('Fetch error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching orders',
      error: error.message,
    })
  }
}

// 3. READ - Get single order by ID
export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params

    const order = await PrintOrder.findById(id)

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      })
    }

    res.status(200).json({
      success: true,
      order,
    })
  } catch (error) {
    console.error('Fetch error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching order',
      error: error.message,
    })
  }
}

// 4. UPDATE - Update order status (pending → printing → completed → collected)
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    // Validate status value
    const validStatuses = ['pending', 'printing', 'completed', 'collected']
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value',
      })
    }

    // Update order with new status
    const updatedOrder = await PrintOrder.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    )

    if (!updatedOrder) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      order: updatedOrder,
    })
  } catch (error) {
    console.error('Update error:', error)
    res.status(500).json({
      success: false,
      message: 'Error updating order status',
      error: error.message,
    })
  }
}

// 5. DELETE - Delete an order (optional - for admin use)
export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params

    const deletedOrder = await PrintOrder.findByIdAndDelete(id)

    if (!deletedOrder) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Order deleted successfully',
    })
  } catch (error) {
    console.error('Delete error:', error)
    res.status(500).json({
      success: false,
      message: 'Error deleting order',
      error: error.message,
    })
  }
}
