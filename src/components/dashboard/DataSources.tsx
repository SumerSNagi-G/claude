import { Card } from '../Card'
import { dataSources } from '../../lib/mockData'
import type { ConnectionStatus } from '../../lib/types'

const STATUS: Record<ConnectionStatus, { dot: string; label: string; text: string }> = {
  connected: { dot: 'bg-pos', label: 'Connected', text: 'text-pos' },
  degraded: { dot: 'bg-warn animate-pulse-dot', label: 'Degraded', text: 'text-warn' },
  disconnected: { dot: 'bg-neg', label: 'Offline', text: 'text-neg' },
}

export function DataSources() {
  return (
    <Card
      title="Data Connections"
      subtitle="API feeds powering your agents"
      action={<button className="text-xs font-medium text-brand-soft hover:underline">Manage</button>}
      bodyClassName="!py-2"
    >
      <ul className="divide-y divide-line-soft/60">
        {dataSources.map((d) => {
          const s = STATUS[d.status]
          return (
            <li key={d.id} className="flex items-center gap-3 py-2.5">
              <span className={`h-2 w-2 rounded-full ${s.dot}`} />
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-sm font-medium text-ink">{d.name}</p>
                <p className="text-[11px] text-ink-faint">{d.category}</p>
              </div>
              <div className="text-right leading-tight">
                <p className={`text-xs font-medium ${s.text}`}>{s.label}</p>
                <p className="text-[11px] text-ink-faint tabular">
                  {d.status === 'disconnected' ? '—' : `${d.latencyMs}ms`}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
