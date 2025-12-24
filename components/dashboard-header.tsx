"use client"

import { TrendingUp } from "lucide-react"

export default function DashboardHeader() {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">TiktakCrypto</h1>
              <p className="text-sm text-muted-foreground">Real-time Market Analytics</p>
            </div>
          </div>

          {/* Status Indicator */}
          <div className="flex items-center gap-2">
		  {/*<div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>*/}
            {/*<span className="text-sm text-muted-foreground">Live Data</span>*/}
          </div>
        </div>
      </div>
    </header>
  )
}
