import { useState } from 'react'
import { useAuth } from './context/AuthContext'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'

const LABELS: Record<string, string> = {
  portfolio: 'Portfolio',
  markets: 'Markets',
  trade: 'Trade',
  agents: 'AI Agents',
  news: 'News',
  settings: 'Settings',
}

function ComingSoon({ label }: { label: string }) {
  return (
    <div className="grid h-full place-items-center p-10 text-center">
      <div>
        <p className="text-lg font-semibold text-ink">{label}</p>
        <p className="mt-1 max-w-sm text-sm text-ink-muted">
          This section is part of the roadmap. The Dashboard is fully built out — use the
          sidebar to head back.
        </p>
      </div>
    </div>
  )
}

export default function App() {
  const { user } = useAuth()
  const [nav, setNav] = useState('dashboard')

  if (!user) return <Login />

  return (
    <div className="flex h-full">
      <Sidebar active={nav} onNavigate={setNav} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="flex-1 overflow-y-auto">
          {nav === 'dashboard' ? <Dashboard /> : <ComingSoon label={LABELS[nav] ?? 'Section'} />}
        </main>
      </div>
    </div>
  )
}
