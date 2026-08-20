# Quanta — AI Trading Desk (UI)

A front-end for an AI-assisted stock analysis & trading platform. This is **step one:
the user interface** — a login flow and a comprehensive trading dashboard, built to be
wired up to real market-data APIs, a brokerage, and coordinating AI agents later.

## Stack

- **React 18 + TypeScript**
- **Vite 6** (dev server / build)
- **Tailwind CSS v4** (design tokens in `src/index.css`)
- Zero chart/icon dependencies — custom lightweight inline SVG (`src/components/charts.tsx`, `icons.tsx`)

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

On the login screen, use **"Continue with demo account"** to jump straight in (no backend
required), or type any email/password.

## What's in the dashboard

The user logs in and lands on the Dashboard, which surfaces everything a trader needs at a glance:

| Area | Component |
| --- | --- |
| Account KPIs (value, return, buying power, day P&L) | `dashboard/StatCards.tsx` |
| Major indices & benchmarks | `dashboard/MarketOverview.tsx` |
| Portfolio value chart with range selector | `dashboard/PortfolioChart.tsx` |
| Holdings / open positions | `dashboard/Holdings.tsx` |
| Recent orders & executions | `dashboard/OrdersTable.tsx` |
| **AI Agent Desk** (analyst, risk, sentiment, execution) | `dashboard/AgentsPanel.tsx` |
| Order ticket (buy/sell, market/limit) | `dashboard/QuickTrade.tsx` |
| Watchlist with sparklines | `dashboard/Watchlist.tsx` |
| **Data-source connections** (market data, brokerage, news…) | `dashboard/DataSources.tsx` |
| News feed with AI sentiment tags | `dashboard/NewsFeed.tsx` |

## Project structure

```
src/
  context/AuthContext.tsx   # simple auth gate (login → dashboard)
  lib/
    types.ts                # domain types shaped like real API responses
    mockData.ts             # mock data — swap for live connectors
    format.ts               # currency / percent / time helpers
  components/               # app shell + reusable UI
    dashboard/              # dashboard widgets
  pages/
    Login.tsx
    Dashboard.tsx
  App.tsx                   # auth gate + shell (sidebar, top bar, routing)
```

## Wiring up the real product (next steps)

1. **Data sources** — replace the exports in `src/lib/mockData.ts` with connectors
   (e.g. Polygon/Alpaca for market data & brokerage, a news API for the feed). The types
   in `types.ts` already mirror typical API response shapes.
2. **AI agents** — back `AgentsPanel` with your agent orchestration layer; each agent
   emits a `signal`, `confidence`, and `insight`.
3. **Auth** — swap `AuthContext` for real authentication (OAuth / JWT).
4. **Live updates** — introduce a data-fetching layer (React Query or WebSockets) for
   streaming quotes and agent output.

> Trading actions in this UI are **preview-only** — no orders are routed.
