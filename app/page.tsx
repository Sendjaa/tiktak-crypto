"use client"

import { useState, useEffect } from "react"
import CryptoMarket from "@/components/crypto-market"
import CurrencyConverter from "@/components/currency-converter"
import PriceNotifications from "@/components/price-notifications"
import DashboardHeader from "@/components/dashboard-header"

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate initial data load
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground">
      <DashboardHeader />

      <div className="container mx-auto px-4 py-8">
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Market Overview - takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <CryptoMarket />
          </div>

          {/* Sidebar - Currency Converter */}
          <div className="space-y-6">
            <CurrencyConverter />
            <PriceNotifications />
          </div>
        </div>
      </div>
    </main>
  )
}
