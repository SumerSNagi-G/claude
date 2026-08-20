/** Formatting helpers used across the dashboard. */

export function formatCurrency(
  value: number,
  opts: { compact?: boolean; sign?: boolean } = {},
): string {
  const { compact = false, sign = false } = opts
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: compact ? 'compact' : 'standard',
    minimumFractionDigits: compact ? 0 : 2,
    maximumFractionDigits: compact ? 1 : 2,
    signDisplay: sign ? 'always' : 'auto',
  })
  return formatter.format(value)
}

export function formatNumber(value: number, digits = 0): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
}

export function formatPercent(value: number, sign = true): string {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    signDisplay: sign ? 'always' : 'auto',
  }).format(value / 100)
}

export function formatSignedCurrency(value: number, compact = false): string {
  return formatCurrency(value, { compact, sign: true })
}

/** Tailwind text color token based on the sign of a number. */
export function toneClass(value: number): string {
  if (value > 0) return 'text-pos'
  if (value < 0) return 'text-neg'
  return 'text-ink-muted'
}

export function timeAgo(minutes: number): string {
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${Math.round(minutes)}m ago`
  const hours = minutes / 60
  if (hours < 24) return `${Math.round(hours)}h ago`
  return `${Math.round(hours / 24)}d ago`
}
