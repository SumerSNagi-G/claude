import { useId } from 'react'

/** Lightweight, dependency-free SVG charts. */

interface AreaChartProps {
  data: number[]
  height?: number
  positive?: boolean
  className?: string
}

/** Full-width responsive area chart used for the portfolio value. */
export function AreaChart({ data, height = 220, positive = true, className = '' }: AreaChartProps) {
  const id = useId()
  const width = 800
  const pad = 6
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1

  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * (width - pad * 2) + pad
    const y = height - pad - ((v - min) / range) * (height - pad * 2)
    return [x, y] as const
  })

  const line = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `${line} L${points[points.length - 1][0].toFixed(1)},${height} L${points[0][0].toFixed(1)},${height} Z`
  const stroke = positive ? 'var(--color-pos)' : 'var(--color-neg)'

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={`w-full ${className}`}
      style={{ height }}
    >
      <defs>
        <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line
          key={f}
          x1={0}
          x2={width}
          y1={height * f}
          y2={height * f}
          stroke="var(--color-line-soft)"
          strokeWidth={1}
        />
      ))}
      <path d={area} fill={`url(#grad-${id})`} />
      <path d={line} fill="none" stroke={stroke} strokeWidth={2.2} strokeLinejoin="round" />
    </svg>
  )
}

interface SparklineProps {
  data: number[]
  positive?: boolean
  width?: number
  height?: number
}

export function Sparkline({ data, positive = true, width = 88, height = 30 }: SparklineProps) {
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const line = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width
      const y = height - ((v - min) / range) * height
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
  const stroke = positive ? 'var(--color-pos)' : 'var(--color-neg)'
  return (
    <svg width={width} height={height} className="overflow-visible">
      <path d={line} fill="none" stroke={stroke} strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

interface RingProps {
  value: number // 0-100
  size?: number
  label?: string
}

/** Confidence / allocation ring. */
export function Ring({ value, size = 40, label }: RingProps) {
  const r = (size - 6) / 2
  const c = 2 * Math.PI * r
  const offset = c - (value / 100) * c
  const tone = value >= 70 ? 'var(--color-pos)' : value >= 45 ? 'var(--color-warn)' : 'var(--color-neg)'
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-line)" strokeWidth={4} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={tone}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
      />
      {label && (
        <text
          x="50%"
          y="50%"
          dominantBaseline="central"
          textAnchor="middle"
          className="rotate-90 fill-ink text-[9px] font-semibold"
          style={{ transformOrigin: 'center' }}
        >
          {label}
        </text>
      )}
    </svg>
  )
}
