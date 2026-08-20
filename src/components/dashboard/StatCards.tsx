import { portfolio } from '../../lib/mockData'
import { formatCurrency, formatPercent, formatSignedCurrency, toneClass } from '../../lib/format'
import { IconArrowDown, IconArrowUp } from '../icons'

interface Stat {
  label: string
  value: string
  delta?: number
  deltaLabel?: string
  hint?: string
}

const stats: Stat[] = [
  {
    label: 'Portfolio Value',
    value: formatCurrency(portfolio.totalValue),
    delta: portfolio.dayChangePct,
    deltaLabel: `${formatSignedCurrency(portfolio.dayChange)} today`,
  },
  {
    label: 'Total Return',
    value: formatSignedCurrency(portfolio.totalPnl),
    delta: portfolio.totalPnlPct,
    deltaLabel: 'all time',
  },
  {
    label: 'Buying Power',
    value: formatCurrency(portfolio.buyingPower),
    hint: `${formatCurrency(portfolio.cash)} settled cash`,
  },
  {
    label: 'Day P&L',
    value: formatSignedCurrency(portfolio.dayChange),
    delta: portfolio.dayChangePct,
    deltaLabel: 'vs. prev close',
  },
]

export function StatCards() {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
      {stats.map((s, i) => {
        const up = (s.delta ?? 0) >= 0
        return (
          <div
            key={s.label}
            className="animate-fade-up rounded-2xl border border-line bg-surface/80 p-4 shadow-lg shadow-black/20"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <p className="text-xs font-medium text-ink-faint">{s.label}</p>
            <p className="mt-1.5 text-xl font-bold tracking-tight text-ink tabular md:text-2xl">
              {s.value}
            </p>
            {s.delta !== undefined ? (
              <div className={`mt-2 flex items-center gap-1 text-xs font-medium ${toneClass(s.delta)}`}>
                {up ? <IconArrowUp width={13} height={13} /> : <IconArrowDown width={13} height={13} />}
                <span className="tabular">{formatPercent(s.delta)}</span>
                {s.deltaLabel && <span className="text-ink-faint">· {s.deltaLabel}</span>}
              </div>
            ) : (
              <p className="mt-2 text-xs text-ink-faint">{s.hint}</p>
            )}
          </div>
        )
      })}
    </div>
  )
}
