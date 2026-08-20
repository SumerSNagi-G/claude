import type { ReactNode } from 'react'

interface CardProps {
  title?: string
  subtitle?: string
  action?: ReactNode
  className?: string
  children: ReactNode
  bodyClassName?: string
}

export function Card({
  title,
  subtitle,
  action,
  className = '',
  children,
  bodyClassName = '',
}: CardProps) {
  return (
    <section
      className={`rounded-2xl border border-line bg-surface/80 shadow-lg shadow-black/20 backdrop-blur ${className}`}
    >
      {(title || action) && (
        <header className="flex items-center justify-between gap-3 border-b border-line-soft px-5 py-3.5">
          <div>
            {title && <h2 className="text-sm font-semibold text-ink">{title}</h2>}
            {subtitle && <p className="text-xs text-ink-faint">{subtitle}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={`px-5 py-4 ${bodyClassName}`}>{children}</div>
    </section>
  )
}
