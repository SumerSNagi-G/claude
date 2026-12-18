import { Card } from '../Card'
import { positions } from '../../lib/mockData'
import { formatCurrency, formatPercent, toneClass } from '../../lib/format'

export function Holdings() {
  const rows = positions.map((p) => {
    const marketValue = p.qty * p.price
    const cost = p.qty * p.avgCost
    const pnl = marketValue - cost
    const pnlPct = (pnl / cost) * 100
    return { ...p, marketValue, pnl, pnlPct }
  })

  return (
    <Card
      title="Holdings"
      subtitle={`${positions.length} open positions`}
      bodyClassName="!px-0 !py-0"
      action={<button className="text-xs font-medium text-brand-soft hover:underline">View all</button>}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-line-soft text-left text-[11px] uppercase tracking-wide text-ink-faint">
              <th className="py-2.5 pl-5 font-medium">Symbol</th>
              <th className="px-3 font-medium">Qty</th>
              <th className="px-3 text-right font-medium">Price</th>
              <th className="px-3 text-right font-medium">Day</th>
              <th className="px-3 text-right font-medium">Mkt Value</th>
              <th className="py-2.5 pr-5 text-right font-medium">Total P&L</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={r.symbol}
                className="border-b border-line-soft/60 transition last:border-0 hover:bg-surface-2/40"
              >
                <td className="py-3 pl-5">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-surface-2 text-[10px] font-bold text-ink-muted">
                      {r.symbol.slice(0, 2)}
                    </span>
                    <div className="leading-tight">
                      <p className="font-semibold text-ink">{r.symbol}</p>
                      <p className="text-[11px] text-ink-faint">{r.name}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 text-ink-muted tabular">{r.qty}</td>
                <td className="px-3 text-right text-ink tabular">{formatCurrency(r.price)}</td>
                <td className={`px-3 text-right tabular ${toneClass(r.changePct)}`}>
                  {formatPercent(r.changePct)}
                </td>
                <td className="px-3 text-right text-ink tabular">{formatCurrency(r.marketValue)}</td>
                <td className="py-3 pr-5 text-right">
                  <div className={`font-medium tabular ${toneClass(r.pnl)}`}>
                    {formatCurrency(r.pnl, { sign: true })}
                  </div>
                  <div className={`text-[11px] tabular ${toneClass(r.pnl)}`}>{formatPercent(r.pnlPct)}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
