import { useState } from 'react'
import { Card } from '../Card'
import { AreaChart } from '../charts'
import { portfolio } from '../../lib/mockData'
import { formatCurrency, formatPercent, toneClass } from '../../lib/format'

const RANGES = ['1D', '1W', '1M', '3M', '1Y', 'ALL'] as const

export function PortfolioChart() {
  const [range, setRange] = useState<(typeof RANGES)[number]>('1M')
  const up = portfolio.dayChangePct >= 0

  return (
    <Card
      title="Portfolio Performance"
      subtitle="Total account value over time"
      action={
        <div className="flex gap-1 rounded-lg border border-line-soft bg-surface-2/50 p-0.5">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                range === r ? 'bg-brand text-white' : 'text-ink-faint hover:text-ink'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      }
    >
      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold tracking-tight text-ink tabular md:text-3xl">
            {formatCurrency(portfolio.totalValue)}
          </p>
          <p className={`mt-1 text-sm font-medium tabular ${toneClass(portfolio.dayChangePct)}`}>
            {formatCurrency(portfolio.dayChange, { sign: true })} ({formatPercent(portfolio.dayChangePct)}) today
          </p>
        </div>
      </div>
      <div className="mt-4">
        <AreaChart data={portfolio.history} positive={up} />
      </div>
    </Card>
  )
}
