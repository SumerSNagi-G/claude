import { Card } from '../Card'
import { Ring } from '../charts'
import { agents } from '../../lib/mockData'
import { timeAgo } from '../../lib/format'
import type { AgentStatus, Signal } from '../../lib/types'
import { IconBolt } from '../icons'

const STATUS_STYLES: Record<AgentStatus, { dot: string; label: string; text: string }> = {
  active: { dot: 'bg-pos', label: 'Active', text: 'text-pos' },
  thinking: { dot: 'bg-accent animate-pulse-dot', label: 'Analyzing', text: 'text-accent' },
  alert: { dot: 'bg-warn animate-pulse-dot', label: 'Alert', text: 'text-warn' },
  idle: { dot: 'bg-ink-faint', label: 'Idle', text: 'text-ink-faint' },
}

const SIGNAL_STYLES: Record<Signal, string> = {
  buy: 'bg-pos/15 text-pos ring-1 ring-pos/30',
  sell: 'bg-neg/15 text-neg ring-1 ring-neg/30',
  hold: 'bg-ink-faint/15 text-ink-muted ring-1 ring-line',
  watch: 'bg-warn/15 text-warn ring-1 ring-warn/30',
}

export function AgentsPanel() {
  return (
    <Card
      title="AI Agent Desk"
      subtitle="Autonomous agents coordinating across your data sources"
      action={
        <span className="flex items-center gap-1.5 rounded-full bg-brand/15 px-2.5 py-1 text-[11px] font-medium text-brand-soft ring-1 ring-brand/30">
          <IconBolt width={12} height={12} />
          {agents.filter((a) => a.status !== 'idle').length} live
        </span>
      }
      bodyClassName="!py-3"
    >
      <ul className="space-y-2.5">
        {agents.map((a) => {
          const s = STATUS_STYLES[a.status]
          return (
            <li
              key={a.id}
              className="rounded-xl border border-line-soft bg-surface-2/40 p-3 transition hover:border-brand/30"
            >
              <div className="flex items-start gap-3">
                <Ring value={a.confidence} size={42} label={`${a.confidence}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-ink">{a.name}</p>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${SIGNAL_STYLES[a.signal]}`}
                    >
                      {a.signal}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
                    <span className={`text-[11px] font-medium ${s.text}`}>{s.label}</span>
                    <span className="text-[11px] text-ink-faint">· {a.role}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{a.insight}</p>
                  <p className="mt-1 text-[10px] text-ink-faint">updated {timeAgo(a.updatedMinutesAgo)}</p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <button className="mt-3 w-full rounded-xl border border-dashed border-line py-2 text-xs font-medium text-ink-muted transition hover:border-brand/40 hover:text-brand-soft">
        + Configure a new agent
      </button>
    </Card>
  )
}
