"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bell, X } from "lucide-react"

interface PriceAlert {
  id: string
  crypto: string
  price: number
  type: "above" | "below"
}

export default function PriceNotifications() {
  const [alerts, setAlerts] = useState<PriceAlert[]>([])
  const [crypto, setCrypto] = useState("bitcoin")
  const [price, setPrice] = useState("")
  const [alertType, setAlertType] = useState<"above" | "below">("above")

  const cryptos = ["bitcoin", "ethereum", "cardano", "solana", "ripple"]

  const addAlert = useCallback(() => {
    if (!price) return
    const newAlert: PriceAlert = {
      id: Math.random().toString(36),
      crypto,
      price: Number.parseFloat(price),
      type: alertType,
    }
    setAlerts([...alerts, newAlert])
    setPrice("")
  }, [price, crypto, alertType, alerts])

  const removeAlert = (id: string) => {
    setAlerts(alerts.filter((alert) => alert.id !== id))
  }

  return (
    <Card className="bg-card border border-border">
      <CardHeader>
        <CardTitle className="text-lg">Price Alerts</CardTitle>
        <CardDescription>Set notifications for price changes</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add Alert Form */}
        <div className="space-y-3">
          <select
            value={crypto}
            onChange={(e) => setCrypto(e.target.value)}
            className="w-full px-3 py-2 bg-muted border border-border rounded-md text-sm text-foreground"
          >
            {cryptos.map((c) => (
              <option key={c} value={c} className="bg-card">
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <select
              value={alertType}
              onChange={(e) => setAlertType(e.target.value as "above" | "below")}
              className="px-3 py-2 bg-muted border border-border rounded-md text-sm text-foreground flex-shrink-0"
            >
              <option value="above" className="bg-card">
                Above
              </option>
              <option value="below" className="bg-card">
                Below
              </option>
            </select>
            <Input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="$"
              className="flex-1 bg-muted border-border"
            />
          </div>

          <Button onClick={addAlert} className="w-full bg-cyan-500 hover:bg-cyan-600 text-white text-sm">
            <Bell className="w-4 h-4 mr-2" />
            Add Alert
          </Button>
        </div>

        {/* Alert List */}
        {alerts.length > 0 && (
          <div className="space-y-2 border-t border-border pt-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="text-sm">
                  <p className="font-medium capitalize">
                    {alert.crypto} {alert.type === "above" ? "↑" : "↓"} ${alert.price}
                  </p>
                </div>
                <button onClick={() => removeAlert(alert.id)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
