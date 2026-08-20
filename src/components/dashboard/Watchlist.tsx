import { Card } from '../Card'
import { Sparkline } from '../charts'
import { watchlist } from '../../lib/mockData'
import { formatCurrency, formatPercent, toneClass } from '../../lib/format'

export function Watchlist() {
  return (
    <Card
      title="Watchlist"
      action={<button className="text-xs font-medium text-brand-soft hover:underline">+ Add</button>}
      bodyClassName="!py-2"
    >
      <ul className="divide-y divide-line-soft/60">
        {watchlist.map((q) => (
          <li key={q.symbol} className="flex items-center gap-3 py-2.5">
            <div className="w-14 leading-tight">
              <p className="text-sm font-semibold text-ink">{q.symbol}</p>
              <p className="truncate text-[10px] text-ink-faint">{q.name}</p>
            </div>
            <div className="flex-1">
              <Sparkline data={q.spark} positive={q.changePct >= 0} width={80} height={26} />
            </div>
            <div className="text-right leading-tight">
              <p className="text-sm font-medium text-ink tabular">{formatCurrency(q.price)}</p>
              <p className={`text-[11px] font-medium tabular ${toneClass(q.changePct)}`}>
                {formatPercent(q.changePct)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
