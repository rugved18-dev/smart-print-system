import React, { useState } from 'react'
import { FileUploadForm } from '../components/FileUploadForm'
import { Button } from '../components/CommonComponents'
import { Upload, Settings } from 'lucide-react'

export const UploadPage = () => {
  const [role, setRole] = useState(null)

  if (role === 'student') {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setRole(null)}
              className="mb-4"
            >
              ← Back
            </Button>
            <h1 className="text-4xl font-bold text-gray-800">📤 Student Upload</h1>
            <p className="text-gray-600 mt-2">Upload your documents for printing</p>
          </div>

          <FileUploadForm />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">🖨️ Smart Print System</h1>
          <p className="text-xl text-gray-600">Upload & Print Made Simple</p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Student Card */}
          <div
            onClick={() => setRole('student')}
            className="glass rounded-xl p-8 cursor-pointer hover:shadow-lg transition transform hover:scale-105"
          >
            <div className="text-5xl mb-4">👤</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Student</h2>
            <p className="text-gray-600 mb-6">Upload documents for printing</p>
            <Button variant="primary" className="w-full justify-center">
              <Upload size={20} />
              Upload File
            </Button>
          </div>

          {/* Shopkeeper Card */}
          <div
            onClick={() => setRole('shopkeeper')}
            className="glass rounded-xl p-8 cursor-pointer hover:shadow-lg transition transform hover:scale-105"
          >
            <div className="text-5xl mb-4">👨‍💼</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Shopkeeper</h2>
            <p className="text-gray-600 mb-6">View & manage print orders</p>
            <Button variant="primary" className="w-full justify-center">
              <Settings size={20} />
              Dashboard
            </Button>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 glass rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">✨ Features</h3>
          <ul className="space-y-2 text-gray-600">
            <li>✓ Upload PDF, Word, JPG, PNG files</li>
            <li>✓ Choose color mode (B&W or Color)</li>
            <li>✓ Select print sides (Single or Double)</li>
            <li>✓ Real-time order tracking</li>
            <li>✓ Instant price calculation</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
