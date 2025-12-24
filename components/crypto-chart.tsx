"use client"

import { useMemo } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface CryptoChartProps {
  data: any
  isLoading: boolean
  cryptoName: string
}

export default function CryptoChart({ data, isLoading, cryptoName }: CryptoChartProps) {
  const chartData = useMemo(() => {
    if (!data?.prices) return []

    return data.prices.map((price: [number, number]) => ({
      time: new Date(price[0]).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      price: Math.round(price[1] * 100) / 100,
    }))
  }, [data])

  if (isLoading || chartData.length === 0) {
    return <div className="h-80 bg-muted rounded-lg animate-pulse" />
  }

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.269 0 0)" />
          <XAxis dataKey="time" stroke="oklch(0.556 0 0)" style={{ fontSize: "12px" }} />
          <YAxis stroke="oklch(0.556 0 0)" style={{ fontSize: "12px" }} domain={["dataMin - 100", "dataMax + 100"]} />
          <Tooltip
            contentStyle={{
              backgroundColor: "oklch(0.145 0 0)",
              border: "1px solid oklch(0.269 0 0)",
              borderRadius: "8px",
              color: "oklch(0.985 0 0)",
            }}
            formatter={(value) => [`$${Number(value).toLocaleString("en-US", { maximumFractionDigits: 2 })}`, "Price"]}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="oklch(0.488 0.243 264.376)"
            strokeWidth={3}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
