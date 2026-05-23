import v2 from 'cloudinary'
import express from 'express'

const cloudinary = v2
const router = express.Router()

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

// File Upload Middleware
// Handles multipart form data and uploads to Cloudinary
export const uploadMiddleware = async (req, res, next) => {
  try {
    // Check if file exists
    if (!req.files || !req.files.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded',
      })
    }

    const file = req.files.file
    const allowedTypes = ['pdf', 'docx', 'jpg', 'jpeg', 'png']

    // Get file extension
    const fileExtension = file.name.split('.').pop().toLowerCase()

    // Validate file type
    if (!allowedTypes.includes(fileExtension)) {
      return res.status(400).json({
        success: false,
        message: `Invalid file type. Allowed: ${allowedTypes.join(', ')}`,
      })
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return res.status(400).json({
        success: false,
        message: 'File size exceeds 10MB limit',
      })
    }

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(file.tempFilePath, {
      resource_type: 'auto', // Auto-detect resource type
      folder: 'smart-print', // Organize files in a folder
    })

    // Attach file info to request object
    req.fileData = {
      fileUrl: result.secure_url,
      fileName: file.name,
      fileType: fileExtension,
    }

    next()
  } catch (error) {
    console.error('Upload middleware error:', error)
    res.status(500).json({
      success: false,
      message: 'File upload failed',
      error: error.message,
    })
  }
}

export default router
