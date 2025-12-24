"use client"

import { useState } from "react"
import useSWR from "swr"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CryptoChart from "./crypto-chart"
import CryptoList from "./crypto-list"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function CryptoMarket() {
  const [selectedCrypto, setSelectedCrypto] = useState("bitcoin")
  const [timeRange, setTimeRange] = useState("7d")

  // Fetch market data
  const { data: marketData, isLoading: isMarketLoading } = useSWR(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,cardano,solana,ripple&vs_currencies=usd&include_market_cap=true&include_24hr_vol=true&include_24hr_change=true",
    fetcher,
    { revalidateOnFocus: false, refreshInterval: 10000 },
  )

  // Fetch chart data
  const { data: chartData, isLoading: isChartLoading } = useSWR(
    `https://api.coingecko.com/api/v3/coins/${selectedCrypto}/market_chart?vs_currency=usd&days=${timeRange.replace("d", "")}`,
    fetcher,
    { revalidateOnFocus: false, refreshInterval: 30000 },
  )

  return (
    <div className="space-y-6">
      {/* Top Movers */}
      <Card className="bg-card border border-border">
        <CardHeader>
          <CardTitle>Top Cryptocurrencies</CardTitle>
          <CardDescription>24-hour market overview</CardDescription>
        </CardHeader>
        <CardContent>
          <CryptoList
            data={marketData}
            isLoading={isMarketLoading}
            onSelectCrypto={setSelectedCrypto}
            selectedCrypto={selectedCrypto}
          />
        </CardContent>
      </Card>

      {/* Chart Section */}
      <Card className="bg-card border border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="capitalize">{selectedCrypto} Price Chart</CardTitle>
              <CardDescription>Historical price movements</CardDescription>
            </div>
            <Tabs value={timeRange} onValueChange={setTimeRange}>
              <TabsList className="bg-muted">
                <TabsTrigger value="7d" className="text-xs">
                  7D
                </TabsTrigger>
                <TabsTrigger value="30d" className="text-xs">
                  30D
                </TabsTrigger>
                <TabsTrigger value="90d" className="text-xs">
                  3M
                </TabsTrigger>
                <TabsTrigger value="365d" className="text-xs">
                  1Y
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent>
          <CryptoChart data={chartData} isLoading={isChartLoading} cryptoName={selectedCrypto} />
        </CardContent>
      </Card>
    </div>
  )
}
