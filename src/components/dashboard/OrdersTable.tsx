import { Card } from '../Card'
import { orders } from '../../lib/mockData'
import { formatCurrency, timeAgo } from '../../lib/format'
import type { Order } from '../../lib/types'

const STATUS: Record<Order['status'], string> = {
  filled: 'bg-pos/15 text-pos',
  open: 'bg-warn/15 text-warn',
  canceled: 'bg-ink-faint/15 text-ink-faint',
}

export function OrdersTable() {
  return (
    <Card title="Recent Orders" subtitle="Order & execution activity" bodyClassName="!px-0 !py-0">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="border-b border-line-soft text-left text-[11px] uppercase tracking-wide text-ink-faint">
              <th className="py-2.5 pl-5 font-medium">Order</th>
              <th className="px-3 font-medium">Side</th>
              <th className="px-3 text-right font-medium">Qty</th>
              <th className="px-3 text-right font-medium">Price</th>
              <th className="px-3 font-medium">Status</th>
              <th className="py-2.5 pr-5 text-right font-medium">Placed</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr
                key={o.id}
                className="border-b border-line-soft/60 transition last:border-0 hover:bg-surface-2/40"
              >
                <td className="py-3 pl-5">
                  <p className="font-semibold text-ink">{o.symbol}</p>
                  <p className="text-[11px] text-ink-faint">
                    {o.id} · {o.type}
                  </p>
                </td>
                <td className="px-3">
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase ${
                      o.side === 'buy' ? 'bg-pos/15 text-pos' : 'bg-neg/15 text-neg'
                    }`}
                  >
                    {o.side}
                  </span>
                </td>
                <td className="px-3 text-right text-ink-muted tabular">{o.qty}</td>
                <td className="px-3 text-right text-ink tabular">{formatCurrency(o.price)}</td>
                <td className="px-3">
                  <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium capitalize ${STATUS[o.status]}`}>
                    {o.status}
                  </span>
                </td>
                <td className="py-3 pr-5 text-right text-[11px] text-ink-faint">
                  {timeAgo(o.placedMinutesAgo)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
