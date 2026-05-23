import React, { useState } from 'react'
import { ShopkeeperDashboard } from '../components/ShopkeeperDashboard'
import { Button } from '../components/CommonComponents'
import { ArrowLeft } from 'lucide-react'

export const DashboardPage = ({ onBack }) => {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <Button
          variant="secondary"
          size="sm"
          onClick={onBack}
          className="mb-6"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Button>

        <ShopkeeperDashboard />
      </div>
    </div>
  )
}
