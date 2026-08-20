import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { IconBolt, IconShield } from '../components/icons'

export function Login() {
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    signIn(email || 'sumeer.nagi@quanta.io')
  }

  return (
    <div className="relative flex min-h-full items-center justify-center overflow-hidden px-4 py-10">
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
      </div>

      <div className="relative grid w-full max-w-4xl overflow-hidden rounded-3xl border border-line bg-surface/80 shadow-2xl shadow-black/40 backdrop-blur md:grid-cols-2">
        {/* Brand / value panel */}
        <div className="relative hidden flex-col justify-between bg-gradient-to-br from-brand/20 via-surface to-surface p-8 md:flex">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                <path d="M6 21 L12 14 L17 18 L26 8" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-ink">Quanta</p>
              <p className="text-[10px] uppercase tracking-widest text-ink-faint">AI Trading Desk</p>
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-bold leading-tight text-ink">
              Trade smarter with a desk of AI agents.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Quanta unifies market data, news, and your brokerage into one view — and lets
              autonomous agents watch the market alongside you.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink-muted">
              <li className="flex items-center gap-2.5">
                <IconBolt width={16} height={16} className="text-brand-soft" />
                Real-time signals across all your connected sources
              </li>
              <li className="flex items-center gap-2.5">
                <IconShield width={16} height={16} className="text-pos" />
                Risk agent monitoring exposure 24/7
              </li>
            </ul>
          </div>

          <p className="text-[11px] text-ink-faint">© 2026 Quanta. For demonstration only.</p>
        </div>

        {/* Form panel */}
        <div className="p-8 md:p-10">
          <h2 className="text-xl font-bold text-ink">Welcome back</h2>
          <p className="mt-1 text-sm text-ink-muted">Sign in to your trading desk.</p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-ink-muted">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@quanta.io"
                className="w-full rounded-xl border border-line bg-surface-2/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint outline-none transition focus:border-brand/50 focus:ring-2 focus:ring-brand/20"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-ink-muted">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-line bg-surface-2/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint outline-none transition focus:border-brand/50 focus:ring-2 focus:ring-brand/20"
              />
            </label>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-ink-muted">
                <input type="checkbox" className="accent-brand" defaultChecked /> Remember me
              </label>
              <a href="#" className="font-medium text-brand-soft hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-brand py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:brightness-110"
            >
              Sign in
            </button>

            <button
              type="button"
              onClick={() => signIn('demo@quanta.io')}
              className="w-full rounded-xl border border-line bg-surface-2/40 py-2.5 text-sm font-medium text-ink-muted transition hover:text-ink"
            >
              Continue with demo account
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-ink-faint">
            New to Quanta?{' '}
            <a href="#" className="font-medium text-brand-soft hover:underline">
              Request access
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
