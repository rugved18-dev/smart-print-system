import React, { useState } from 'react'
import { UploadPage } from './pages/UploadPage'
import { DashboardPage } from './pages/DashboardPage'
import { ShopkeeperDashboard } from './components/ShopkeeperDashboard'
import { Toaster } from 'react-hot-toast'
import './globals.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [role, setRole] = useState(null)

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole)
    if (selectedRole === 'student') {
      setCurrentPage('upload')
    } else if (selectedRole === 'shopkeeper') {
      setCurrentPage('dashboard')
    }
  }

  const handleBack = () => {
    setCurrentPage('home')
    setRole(null)
  }

  return (
    <>
      <Toaster position="top-right" />

      {currentPage === 'home' ? (
        <HomePage onRoleSelect={handleRoleSelect} />
      ) : currentPage === 'upload' ? (
        <UploadPage onBack={handleBack} />
      ) : (
        <DashboardPage onBack={handleBack} />
      )}
    </>
  )
}

// Home Page Component
const HomePage = ({ onRoleSelect }) => {
  const [hoveredCard, setHoveredCard] = React.useState(null)

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-7xl mb-4">🖨️</div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Smart Print System</h1>
          <p className="text-xl text-gray-600">Fast, Simple, and Reliable Printing Solutions</p>
        </div>

        {/* Role Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Student Card */}
          <div
            onMouseEnter={() => setHoveredCard('student')}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => onRoleSelect('student')}
            className={`glass rounded-xl p-8 cursor-pointer transition transform ${
              hoveredCard === 'student' ? 'shadow-2xl scale-105' : 'hover:shadow-lg'
            }`}
          >
            <div className="text-6xl mb-6">👤</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Student Mode</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Upload your PDF, Word, or image files and submit print requests with your preferred settings.
            </p>
            <ul className="space-y-2 text-gray-700 mb-8">
              <li>✓ Upload PDF, DOCX, JPG, PNG</li>
              <li>✓ Choose color mode & sides</li>
              <li>✓ Get instant price estimate</li>
              <li>✓ Track order status</li>
            </ul>
            <button className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition">
              📤 Upload Now
            </button>
          </div>

          {/* Shopkeeper Card */}
          <div
            onMouseEnter={() => setHoveredCard('shopkeeper')}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => onRoleSelect('shopkeeper')}
            className={`glass rounded-xl p-8 cursor-pointer transition transform ${
              hoveredCard === 'shopkeeper' ? 'shadow-2xl scale-105' : 'hover:shadow-lg'
            }`}
          >
            <div className="text-6xl mb-6">👨‍💼</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Shopkeeper Mode</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              View all pending print orders, manage printing status, and track order completion.
            </p>
            <ul className="space-y-2 text-gray-700 mb-8">
              <li>✓ View all orders</li>
              <li>✓ Filter by status</li>
              <li>✓ Print documents</li>
              <li>✓ Update order status</li>
            </ul>
            <button className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition">
              👁️ View Dashboard
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div className="glass rounded-xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">🌟 Why Choose Us?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-4xl mb-3">⚡</div>
              <h4 className="font-semibold text-gray-800 mb-2">Fast & Easy</h4>
              <p className="text-gray-600">Simple upload process with instant price calculation</p>
            </div>
            <div>
              <div className="text-4xl mb-3">💰</div>
              <h4 className="font-semibold text-gray-800 mb-2">Affordable</h4>
              <p className="text-gray-600">Transparent pricing with no hidden charges</p>
            </div>
            <div>
              <div className="text-4xl mb-3">📊</div>
              <h4 className="font-semibold text-gray-800 mb-2">Track Orders</h4>
              <p className="text-gray-600">Real-time order tracking from upload to completion</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
