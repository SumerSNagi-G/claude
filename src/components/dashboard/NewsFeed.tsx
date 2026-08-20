import { Card } from '../Card'
import { news } from '../../lib/mockData'
import { timeAgo } from '../../lib/format'
import type { NewsItem } from '../../lib/types'

const SENTIMENT: Record<NewsItem['sentiment'], { label: string; cls: string }> = {
  bullish: { label: 'Bullish', cls: 'bg-pos/15 text-pos' },
  bearish: { label: 'Bearish', cls: 'bg-neg/15 text-neg' },
  neutral: { label: 'Neutral', cls: 'bg-ink-faint/15 text-ink-muted' },
}

export function NewsFeed() {
  return (
    <Card title="News & Sentiment" subtitle="AI-tagged by relevance to your book" bodyClassName="!py-2">
      <ul className="divide-y divide-line-soft/60">
        {news.map((n) => {
          const s = SENTIMENT[n.sentiment]
          return (
            <li key={n.id} className="py-3">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm leading-snug text-ink">{n.headline}</p>
                <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${s.cls}`}>
                  {s.label}
                </span>
              </div>
              <div className="mt-1.5 flex items-center gap-2 text-[11px] text-ink-faint">
                <span>{n.source}</span>
                <span>·</span>
                <span>{timeAgo(n.minutesAgo)}</span>
                <span className="ml-auto flex gap-1">
                  {n.symbols.map((sym) => (
                    <span
                      key={sym}
                      className="rounded bg-surface-2 px-1.5 py-0.5 font-medium text-ink-muted"
                    >
                      {sym}
                    </span>
                  ))}
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
