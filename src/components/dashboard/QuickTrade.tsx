import { useMemo, useState } from 'react'
import { Card } from '../Card'
import { formatCurrency } from '../../lib/format'

export function QuickTrade() {
  const [side, setSide] = useState<'buy' | 'sell'>('buy')
  const [symbol, setSymbol] = useState('NVDA')
  const [qty, setQty] = useState('25')
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market')
  const [limit, setLimit] = useState('471.00')

  const price = orderType === 'limit' ? Number(limit) || 0 : 471.22
  const estimate = useMemo(() => (Number(qty) || 0) * price, [qty, price])

  const buy = side === 'buy'

  return (
    <Card title="Quick Trade" subtitle="Order ticket">
      <div className="grid grid-cols-2 gap-1 rounded-xl border border-line-soft bg-surface-2/50 p-1">
        {(['buy', 'sell'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setSide(s)}
            className={`rounded-lg py-2 text-sm font-semibold capitalize transition ${
              side === s
                ? s === 'buy'
                  ? 'bg-pos-soft text-white'
                  : 'bg-neg-soft text-white'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-3 space-y-3">
        <Field label="Symbol">
          <input
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            className="input"
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Quantity">
            <input
              value={qty}
              onChange={(e) => setQty(e.target.value.replace(/[^0-9]/g, ''))}
              inputMode="numeric"
              className="input"
            />
          </Field>
          <Field label="Order type">
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-surface-2/50 p-1">
              {(['market', 'limit'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setOrderType(t)}
                  className={`rounded-lg py-1.5 text-xs font-medium capitalize transition ${
                    orderType === t ? 'bg-brand text-white' : 'text-ink-faint hover:text-ink'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </Field>
        </div>

        {orderType === 'limit' && (
          <Field label="Limit price">
            <input
              value={limit}
              onChange={(e) => setLimit(e.target.value.replace(/[^0-9.]/g, ''))}
              inputMode="decimal"
              className="input"
            />
          </Field>
        )}

        <div className="flex items-center justify-between rounded-xl border border-line-soft bg-surface-2/40 px-3 py-2.5 text-sm">
          <span className="text-ink-faint">Estimated cost</span>
          <span className="font-semibold text-ink tabular">{formatCurrency(estimate)}</span>
        </div>

        <button
          className={`w-full rounded-xl py-2.5 text-sm font-semibold text-white shadow-lg transition ${
            buy
              ? 'bg-pos-soft shadow-pos/20 hover:brightness-110'
              : 'bg-neg-soft shadow-neg/20 hover:brightness-110'
          }`}
        >
          {buy ? 'Buy' : 'Sell'} {qty || 0} {symbol}
        </button>
        <p className="text-center text-[10px] text-ink-faint">
          Preview only · orders are not routed in this demo
        </p>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid var(--color-line);
          background: color-mix(in srgb, var(--color-surface-2) 50%, transparent);
          padding: 0.55rem 0.75rem;
          font-size: 0.875rem;
          color: var(--color-ink);
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .input:focus {
          border-color: color-mix(in srgb, var(--color-brand) 50%, transparent);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-brand) 20%, transparent);
        }
      `}</style>
    </Card>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-medium text-ink-faint">{label}</span>
      {children}
    </label>
  )
}
