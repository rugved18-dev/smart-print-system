import mongoose from 'mongoose'

// PrintOrder Schema - Stores print request details
const printOrderSchema = new mongoose.Schema(
  {
    // Customer Information
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
    },
    
    // File Information
    fileUrl: {
      type: String,
      required: [true, 'File URL is required'],
    },
    fileName: {
      type: String,
      required: [true, 'File name is required'],
    },
    fileType: {
      type: String,
      enum: ['pdf', 'docx', 'jpg', 'jpeg', 'png'],
      required: [true, 'File type is required'],
    },
    
    // Print Configuration
    copies: {
      type: Number,
      required: [true, 'Copies count is required'],
      min: 1,
      max: 999,
    },
    colorMode: {
      type: String,
      enum: ['bw', 'color'],
      default: 'bw',
    },
    printSide: {
      type: String,
      enum: ['single', 'double'],
      default: 'single',
    },
    paperSize: {
      type: String,
      enum: ['A4'],
      default: 'A4',
    },
    
    // Pricing
    estimatedPrice: {
      type: Number,
      required: [true, 'Estimated price is required'],
    },
    
    // Status Tracking
    status: {
      type: String,
      enum: ['pending', 'printing', 'completed', 'collected'],
      default: 'pending',
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
)

// Create and export the model
const PrintOrder = mongoose.model('PrintOrder', printOrderSchema)
export default PrintOrder
