import { useAuth } from '../context/AuthContext'
import { dataSources } from '../lib/mockData'
import { IconBell, IconLogout, IconSearch } from './icons'

export function TopBar() {
  const { user, signOut } = useAuth()
  const connected = dataSources.filter((d) => d.status === 'connected').length
  const initials = (user?.name ?? 'Trader')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-canvas/80 px-4 py-3 backdrop-blur md:px-6">
      <div className="relative hidden max-w-md flex-1 md:block">
        <IconSearch
          width={16}
          height={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"
        />
        <input
          type="text"
          placeholder="Search symbols, e.g. NVDA, AAPL…"
          className="w-full rounded-xl border border-line bg-surface/70 py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint outline-none transition focus:border-brand/50 focus:ring-2 focus:ring-brand/20"
        />
      </div>

      <div className="ml-auto flex items-center gap-2 md:gap-3">
        <div className="hidden items-center gap-2 rounded-xl border border-line bg-surface/70 px-3 py-1.5 sm:flex">
          <span className="h-2 w-2 rounded-full bg-pos" />
          <span className="text-xs text-ink-muted">
            {connected}/{dataSources.length} sources
          </span>
        </div>

        <button className="relative grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface/70 text-ink-muted transition hover:text-ink">
          <IconBell width={18} height={18} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-neg" />
        </button>

        <div className="flex items-center gap-2.5 rounded-xl border border-line bg-surface/70 py-1.5 pl-1.5 pr-3">
          <div className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-brand to-accent text-xs font-bold text-white">
            {initials}
          </div>
          <div className="hidden leading-tight sm:block">
            <p className="text-xs font-semibold capitalize text-ink">{user?.name ?? 'Trader'}</p>
            <p className="text-[10px] text-ink-faint">Pro · QNT-4821</p>
          </div>
        </div>

        <button
          onClick={signOut}
          title="Sign out"
          className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface/70 text-ink-muted transition hover:border-neg/40 hover:text-neg"
        >
          <IconLogout width={18} height={18} />
        </button>
      </div>
    </header>
  )
}
