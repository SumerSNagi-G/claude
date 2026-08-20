import {
  IconAgents,
  IconDashboard,
  IconMarkets,
  IconNews,
  IconPortfolio,
  IconSettings,
  IconTrade,
} from './icons'

const NAV = [
  { key: 'dashboard', label: 'Dashboard', Icon: IconDashboard },
  { key: 'portfolio', label: 'Portfolio', Icon: IconPortfolio },
  { key: 'markets', label: 'Markets', Icon: IconMarkets },
  { key: 'trade', label: 'Trade', Icon: IconTrade },
  { key: 'agents', label: 'AI Agents', Icon: IconAgents },
  { key: 'news', label: 'News', Icon: IconNews },
] as const

export function Sidebar({
  active,
  onNavigate,
}: {
  active: string
  onNavigate: (key: string) => void
}) {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-line bg-surface/60 lg:flex">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white shadow-lg shadow-brand/30">
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
            <path
              d="M6 21 L12 14 L17 18 L26 8"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <p className="text-sm font-bold tracking-tight text-ink">Quanta</p>
          <p className="text-[10px] uppercase tracking-widest text-ink-faint">AI Trading Desk</p>
        </div>
      </div>

      <nav className="mt-2 flex-1 space-y-1 px-3">
        {NAV.map(({ key, label, Icon }) => {
          const isActive = active === key
          return (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-brand/15 text-brand-soft ring-1 ring-brand/30'
                  : 'text-ink-muted hover:bg-surface-2 hover:text-ink'
              }`}
            >
              <Icon width={18} height={18} />
              {label}
            </button>
          )
        })}
      </nav>

      <div className="px-3 pb-4">
        <button
          onClick={() => onNavigate('settings')}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-muted transition hover:bg-surface-2 hover:text-ink"
        >
          <IconSettings width={18} height={18} />
          Settings
        </button>

        <div className="mt-3 rounded-xl border border-line-soft bg-surface-2/60 p-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-pos" />
            <p className="text-xs font-medium text-ink">Markets open</p>
          </div>
          <p className="mt-1 text-[11px] text-ink-faint">NYSE · closes in 3h 42m</p>
        </div>
      </div>
    </aside>
  )
}
