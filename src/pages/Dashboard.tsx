import { useAuth } from '../context/AuthContext'
import { StatCards } from '../components/dashboard/StatCards'
import { PortfolioChart } from '../components/dashboard/PortfolioChart'
import { Holdings } from '../components/dashboard/Holdings'
import { Watchlist } from '../components/dashboard/Watchlist'
import { MarketOverview } from '../components/dashboard/MarketOverview'
import { AgentsPanel } from '../components/dashboard/AgentsPanel'
import { NewsFeed } from '../components/dashboard/NewsFeed'
import { OrdersTable } from '../components/dashboard/OrdersTable'
import { QuickTrade } from '../components/dashboard/QuickTrade'
import { DataSources } from '../components/dashboard/DataSources'

export function Dashboard() {
  const { user } = useAuth()
  const firstName = (user?.name ?? 'Trader').split(' ')[0]

  return (
    <div className="mx-auto max-w-[1600px] space-y-4 p-4 md:space-y-5 md:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-ink capitalize md:text-2xl">
            Good afternoon, {firstName}
          </h1>
          <p className="text-sm text-ink-muted">
            Here's your desk for{' '}
            {new Date('2026-08-20').toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
            .
          </p>
        </div>
        <button className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:brightness-110">
          + New trade
        </button>
      </div>

      <StatCards />

      <MarketOverview />

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-4 md:gap-5 xl:grid-cols-3">
        {/* Primary column */}
        <div className="space-y-4 md:space-y-5 xl:col-span-2">
          <PortfolioChart />
          <Holdings />
          <OrdersTable />
        </div>

        {/* Rail */}
        <div className="space-y-4 md:space-y-5">
          <AgentsPanel />
          <QuickTrade />
          <Watchlist />
          <DataSources />
          <NewsFeed />
        </div>
      </div>
    </div>
  )
}
