import { Card } from '../Card'
import { indices } from '../../lib/mockData'
import { formatNumber, formatPercent, toneClass } from '../../lib/format'

export function MarketOverview() {
  return (
    <Card title="Market Overview" subtitle="Major indices & benchmarks">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5">
        {indices.map((idx) => {
          const up = idx.changePct >= 0
          return (
            <div
              key={idx.symbol}
              className="rounded-xl border border-line-soft bg-surface-2/40 p-3"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-ink">{idx.name}</p>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${up ? 'bg-pos' : 'bg-neg'}`}
                />
              </div>
              <p className="mt-2 text-base font-bold text-ink tabular">
                {formatNumber(idx.value, idx.value < 100 ? 2 : 0)}
              </p>
              <p className={`text-xs font-medium tabular ${toneClass(idx.changePct)}`}>
                {formatPercent(idx.changePct)}
              </p>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
