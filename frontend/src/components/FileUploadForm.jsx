import React, { useState } from 'react'
import { useApi } from '../context/ApiContext'
import toast from 'react-hot-toast'
import {
  Button,
  InputField,
  SelectField,
  NotificationCard,
  Card,
} from './CommonComponents'
import { Upload, DollarSign } from 'lucide-react'

// Simple file upload component (without Cloudinary for now, will be handled in backend)
export const FileUploadForm = () => {
  const { submitPrintOrder, loading } = useApi()

  const [formData, setFormData] = useState({
    customerName: '',
    copies: 1,
    colorMode: 'bw',
    printSide: 'single',
    paperSize: 'A4',
  })

  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [errors, setErrors] = useState({})
  const [estimatedPrice, setEstimatedPrice] = useState(0)

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (!selectedFile) return

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png', 'image/jpg']
    const fileExtension = selectedFile.name.split('.').pop().toLowerCase()

    if (!['pdf', 'docx', 'jpg', 'jpeg', 'png'].includes(fileExtension)) {
      setErrors({ file: 'Invalid file type. Only PDF, DOCX, JPG, PNG allowed' })
      return
    }

    // Validate file size (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      setErrors({ file: 'File size exceeds 10MB limit' })
      return
    }

    setFile(selectedFile)
    setErrors({ ...errors, file: '' })

    // Show file preview
    if (fileExtension === 'pdf') {
      setPreview('📄 PDF Document')
    } else if (fileExtension === 'docx') {
      setPreview('📝 Word Document')
    } else if (['jpg', 'jpeg', 'png'].includes(fileExtension)) {
      const reader = new FileReader()
      reader.onload = (event) => setPreview(event.target.result)
      reader.readAsDataURL(selectedFile)
    }
  }

  // Calculate estimated price
  const calculatePrice = () => {
    const basePrice = formData.colorMode === 'color' ? 5 : 2 // Per page
    const price = basePrice * formData.copies
    setEstimatedPrice(price)
  }

  React.useEffect(() => {
    calculatePrice()
  }, [formData.copies, formData.colorMode])

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})

    // Validate
    if (!formData.customerName.trim()) {
      setErrors({ customerName: 'Customer name is required' })
      return
    }

    if (!file) {
      setErrors({ file: 'File is required' })
      return
    }

    try {
      const orderData = {
        customerName: formData.customerName.trim(),
        fileName: file.name,
        fileType: file.name.split('.').pop().toLowerCase(),
        copies: parseInt(formData.copies),
        colorMode: formData.colorMode,
        printSide: formData.printSide,
        paperSize: formData.paperSize,
        estimatedPrice: estimatedPrice,
      }

      console.log('📤 Submitting print order with file:', {
        orderData,
        fileName: file.name,
        fileSize: file.size,
      })

      // Pass file to submitPrintOrder
      const result = await submitPrintOrder(orderData, file)

      if (result.success) {
        console.log('✅ Order created successfully:', result)
        toast.success(`Order created! ID: ${result.orderId}`)
        // Reset form
        setFormData({
          customerName: '',
          copies: 1,
          colorMode: 'bw',
          printSide: 'single',
          paperSize: 'A4',
        })
        setFile(null)
        setPreview(null)
      }
    } catch (error) {
      console.error('❌ Error submitting order:', error)
      toast.error(error.message || 'Failed to submit order')
    }
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📤 Upload Print Order</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Customer Name */}
        <InputField
          label="Customer Name"
          type="text"
          placeholder="Enter your name"
          value={formData.customerName}
          onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
          error={errors.customerName}
        />

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Upload File</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition">
            <input
              type="file"
              onChange={handleFileChange}
              accept=".pdf,.docx,.jpg,.jpeg,.png"
              className="hidden"
              id="file-input"
            />
            <label htmlFor="file-input" className="cursor-pointer">
              <Upload className="mx-auto mb-2 text-gray-400" size={32} />
              <p className="text-gray-600">
                {file ? file.name : 'Click to upload or drag and drop'}
              </p>
              <p className="text-xs text-gray-500">PDF, DOCX, JPG, PNG (Max 10MB)</p>
            </label>
          </div>
          {preview && (
            <div className="mt-4">
              {typeof preview === 'string' && preview.startsWith('data:') ? (
                <img src={preview} alt="Preview" className="max-w-xs h-auto rounded" />
              ) : (
                <p className="text-gray-600">{preview}</p>
              )}
            </div>
          )}
          {errors.file && <p className="text-red-500 text-sm mt-2">{errors.file}</p>}
        </div>

        {/* Print Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            label="Number of Copies"
            type="number"
            min="1"
            max="999"
            value={formData.copies}
            onChange={(e) => setFormData({ ...formData, copies: parseInt(e.target.value) })}
          />

          <SelectField
            label="Color Mode"
            options={[
              { value: 'bw', label: '⚫ Black & White' },
              { value: 'color', label: '🌈 Color' },
            ]}
            value={formData.colorMode}
            onChange={(e) => setFormData({ ...formData, colorMode: e.target.value })}
          />

          <SelectField
            label="Print Side"
            options={[
              { value: 'single', label: '📄 Single Side' },
              { value: 'double', label: '📄📄 Double Side' },
            ]}
            value={formData.printSide}
            onChange={(e) => setFormData({ ...formData, printSide: e.target.value })}
          />

          <SelectField
            label="Paper Size"
            options={[{ value: 'A4', label: 'A4' }]}
            value={formData.paperSize}
            onChange={(e) => setFormData({ ...formData, paperSize: e.target.value })}
          />
        </div>

        {/* Estimated Price */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center gap-3">
          <DollarSign className="text-blue-600" size={24} />
          <div>
            <p className="text-gray-600 text-sm">Estimated Price</p>
            <p className="text-2xl font-bold text-blue-600">₹{estimatedPrice}</p>
          </div>
        </div>

        {/* Submit Button */}
        <Button variant="primary" size="lg" type="submit" disabled={loading} className="w-full justify-center">
          {loading ? 'Submitting...' : '✓ Submit Print Order'}
        </Button>
      </form>
    </Card>
  )
}
