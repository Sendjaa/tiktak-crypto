"use client"

import { TrendingDown, TrendingUp } from "lucide-react"

interface CryptoListProps {
  data: any
  isLoading: boolean
  onSelectCrypto: (crypto: string) => void
  selectedCrypto: string
}

export default function CryptoList({ data, isLoading, onSelectCrypto, selectedCrypto }: CryptoListProps) {
  const cryptos = ["bitcoin", "ethereum", "cardano", "solana", "ripple"]
  const cryptoNames: { [key: string]: string } = {
    bitcoin: "Bitcoin",
    ethereum: "Ethereum",
    cardano: "Cardano",
    solana: "Solana",
    ripple: "Ripple",
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-24 bg-muted rounded-lg animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {cryptos.map((crypto) => {
        const price = data?.[crypto]?.usd || 0
        const change24h = data?.[crypto]?.usd_24h_change || 0
        const isPositive = change24h >= 0
        const isSelected = selectedCrypto === crypto

        return (
          <div
            key={crypto}
            onClick={() => onSelectCrypto(crypto)}
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
              isSelected ? "border-cyan-500 bg-cyan-500/10" : "border-border bg-muted/50 hover:border-cyan-500/50"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-sm">{cryptoNames[crypto]}</h3>
              {isPositive ? (
                <TrendingUp className="w-4 h-4 text-green-500" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-500" />
              )}
            </div>
            <p className="text-lg font-bold text-foreground">
              ${price.toLocaleString("en-US", { maximumFractionDigits: 2 })}
            </p>
            <p className={`text-sm mt-1 ${isPositive ? "text-green-500" : "text-red-500"}`}>
              {isPositive ? "+" : ""}
              {change24h.toFixed(2)}%
            </p>
          </div>
        )
      })}
    </div>
  )
}
