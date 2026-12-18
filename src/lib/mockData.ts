import type {
  AiAgent,
  DataSource,
  MarketIndex,
  NewsItem,
  Order,
  Portfolio,
  Position,
  Quote,
} from './types'

/**
 * Deterministic pseudo-random walk so sparklines look natural but stay stable
 * across renders. Replace this whole module with live API connectors later.
 */
function walk(seed: number, count: number, start: number, vol: number): number[] {
  let s = seed
  const rand = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return s / 0x7fffffff
  }
  const out: number[] = []
  let v = start
  for (let i = 0; i < count; i++) {
    v = Math.max(0.1, v + (rand() - 0.48) * vol)
    out.push(Number(v.toFixed(2)))
  }
  return out
}

export const currentUser = {
  name: 'Sumeer Nagi',
  initials: 'SN',
  plan: 'Pro',
  accountId: 'QNT-4821',
}

export const portfolio: Portfolio = {
  totalValue: 284_712.55,
  dayChange: 3_184.21,
  dayChangePct: 1.13,
  totalPnl: 41_902.18,
  totalPnlPct: 17.26,
  cash: 32_540.9,
  buyingPower: 65_081.8,
  history: walk(7, 60, 242_000, 3200),
}

export const positions: Position[] = [
  { symbol: 'NVDA', name: 'NVIDIA Corp.', qty: 120, avgCost: 384.5, price: 471.22, changePct: 2.41 },
  { symbol: 'AAPL', name: 'Apple Inc.', qty: 200, avgCost: 168.2, price: 189.44, changePct: 0.86 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', qty: 85, avgCost: 372.1, price: 415.03, changePct: 1.12 },
  { symbol: 'TSLA', name: 'Tesla Inc.', qty: 60, avgCost: 251.9, price: 233.18, changePct: -1.94 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', qty: 90, avgCost: 141.6, price: 178.9, changePct: 0.54 },
  { symbol: 'AMD', name: 'Adv. Micro Devices', qty: 140, avgCost: 118.75, price: 162.4, changePct: 3.08 },
]

export const watchlist: Quote[] = [
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 176.31, change: 2.14, changePct: 1.23, spark: walk(11, 24, 170, 2.5) },
  { symbol: 'META', name: 'Meta Platforms', price: 512.9, change: -4.32, changePct: -0.84, spark: walk(21, 24, 520, 6) },
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF', price: 548.12, change: 3.01, changePct: 0.55, spark: walk(31, 24, 542, 3) },
  { symbol: 'COIN', name: 'Coinbase Global', price: 241.55, change: 9.87, changePct: 4.26, spark: walk(41, 24, 228, 7) },
  { symbol: 'PLTR', name: 'Palantir Tech.', price: 28.44, change: -0.61, changePct: -2.1, spark: walk(51, 24, 29.5, 1) },
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 205.7, change: 1.18, changePct: 0.58, spark: walk(61, 24, 202, 2) },
]

export const indices: MarketIndex[] = [
  { symbol: 'SPX', name: 'S&P 500', value: 5_478.34, changePct: 0.62 },
  { symbol: 'NDX', name: 'Nasdaq 100', value: 19_812.11, changePct: 1.04 },
  { symbol: 'DJI', name: 'Dow Jones', value: 39_150.9, changePct: -0.18 },
  { symbol: 'VIX', name: 'Volatility', value: 13.42, changePct: -3.75 },
  { symbol: 'BTC', name: 'Bitcoin', value: 67_240.0, changePct: 2.88 },
]

export const orders: Order[] = [
  { id: 'O-10293', symbol: 'AMD', side: 'buy', type: 'limit', qty: 40, price: 160.0, status: 'filled', placedMinutesAgo: 14 },
  { id: 'O-10292', symbol: 'TSLA', side: 'sell', type: 'market', qty: 15, price: 233.18, status: 'filled', placedMinutesAgo: 52 },
  { id: 'O-10291', symbol: 'NVDA', side: 'buy', type: 'limit', qty: 25, price: 465.0, status: 'open', placedMinutesAgo: 88 },
  { id: 'O-10290', symbol: 'COIN', side: 'buy', type: 'limit', qty: 30, price: 235.5, status: 'open', placedMinutesAgo: 130 },
  { id: 'O-10289', symbol: 'META', side: 'sell', type: 'limit', qty: 10, price: 525.0, status: 'canceled', placedMinutesAgo: 240 },
]

export const news: NewsItem[] = [
  { id: 'n1', headline: 'NVIDIA extends rally as data-center demand outlook lifts sector', source: 'Bloomberg', symbols: ['NVDA', 'AMD'], sentiment: 'bullish', minutesAgo: 8 },
  { id: 'n2', headline: 'Fed minutes signal patience on rate cuts; markets shrug', source: 'Reuters', symbols: ['SPY'], sentiment: 'neutral', minutesAgo: 26 },
  { id: 'n3', headline: 'Tesla deliveries miss estimates in early regional data', source: 'CNBC', symbols: ['TSLA'], sentiment: 'bearish', minutesAgo: 41 },
  { id: 'n4', headline: 'Coinbase jumps on spot-ETF inflows and rising BTC volume', source: 'The Block', symbols: ['COIN', 'BTC'], sentiment: 'bullish', minutesAgo: 63 },
  { id: 'n5', headline: 'Apple supplier orders steady ahead of fall product cycle', source: 'WSJ', symbols: ['AAPL'], sentiment: 'neutral', minutesAgo: 95 },
]

export const agents: AiAgent[] = [
  {
    id: 'a1',
    name: 'Market Analyst',
    role: 'Technical & trend analysis',
    status: 'active',
    signal: 'buy',
    confidence: 78,
    insight: 'NVDA broke resistance at $465 on above-average volume — momentum favors continuation.',
    updatedMinutesAgo: 3,
  },
  {
    id: 'a2',
    name: 'Risk Manager',
    role: 'Exposure & drawdown control',
    status: 'alert',
    signal: 'hold',
    confidence: 64,
    insight: 'Tech concentration at 58% of portfolio exceeds your 50% target. Consider trimming.',
    updatedMinutesAgo: 6,
  },
  {
    id: 'a3',
    name: 'Sentiment Scout',
    role: 'News & social sentiment',
    status: 'thinking',
    signal: 'watch',
    confidence: 71,
    insight: 'Sentiment on TSLA turned negative after delivery data; monitoring for confirmation.',
    updatedMinutesAgo: 2,
  },
  {
    id: 'a4',
    name: 'Execution Agent',
    role: 'Order routing & timing',
    status: 'idle',
    signal: 'hold',
    confidence: 90,
    insight: '2 limit orders resting near market. Best-fill window estimated in ~20 min.',
    updatedMinutesAgo: 11,
  },
]

export const dataSources: DataSource[] = [
  { id: 'd1', name: 'Polygon.io', category: 'Market Data', status: 'connected', latencyMs: 42 },
  { id: 'd2', name: 'Alpaca', category: 'Brokerage', status: 'connected', latencyMs: 88 },
  { id: 'd3', name: 'Benzinga', category: 'News', status: 'degraded', latencyMs: 410 },
  { id: 'd4', name: 'Financial Modeling Prep', category: 'Fundamentals', status: 'connected', latencyMs: 133 },
  { id: 'd5', name: 'Interactive Brokers', category: 'Brokerage', status: 'disconnected', latencyMs: 0 },
]
