/**
 * Domain types for the trading UI. These intentionally mirror the shape of a
 * typical brokerage / market-data API response so the mock layer in
 * `mockData.ts` can later be replaced by real connectors with minimal churn.
 */

export interface Quote {
  symbol: string
  name: string
  price: number
  change: number // absolute change on the day
  changePct: number // percent change on the day
  spark: number[] // recent intraday prices for a sparkline
}

export interface Position {
  symbol: string
  name: string
  qty: number
  avgCost: number
  price: number
  changePct: number // day change %
}

export interface Order {
  id: string
  symbol: string
  side: 'buy' | 'sell'
  type: 'market' | 'limit'
  qty: number
  price: number
  status: 'filled' | 'open' | 'canceled'
  placedMinutesAgo: number
}

export interface MarketIndex {
  symbol: string
  name: string
  value: number
  changePct: number
}

export interface NewsItem {
  id: string
  headline: string
  source: string
  symbols: string[]
  sentiment: 'bullish' | 'bearish' | 'neutral'
  minutesAgo: number
}

export type AgentStatus = 'active' | 'idle' | 'thinking' | 'alert'
export type Signal = 'buy' | 'sell' | 'hold' | 'watch'

export interface AiAgent {
  id: string
  name: string
  role: string
  status: AgentStatus
  signal: Signal
  confidence: number // 0-100
  insight: string
  updatedMinutesAgo: number
}

export type ConnectionStatus = 'connected' | 'degraded' | 'disconnected'

export interface DataSource {
  id: string
  name: string
  category: 'Market Data' | 'Brokerage' | 'News' | 'Fundamentals'
  status: ConnectionStatus
  latencyMs: number
}

export interface Portfolio {
  totalValue: number
  dayChange: number
  dayChangePct: number
  totalPnl: number
  totalPnlPct: number
  cash: number
  buyingPower: number
  history: number[] // portfolio value over the selected range
}
