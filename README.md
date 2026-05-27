# 💰 Wealth Curator — Personal Finance Dashboard

A production-quality Personal Finance Dashboard built with React.

🔗 **Live Demo:** https://wealth-curator-one.vercel.app

---

## 🚀 Tech Stack

- React 18
- Recharts (data visualization)
- Vercel (deployment)
- Google Analytics GA4 (event tracking)

---

## 📁 Architecture

src/
├── components/       # Reusable UI components
├── hooks/            # Custom React hooks
├── data/             # Mock JSON data
├── pages/            # Dashboard page
├── styles/           # Global CSS tokens
└── utils/            # Helper functions

---

## 🪝 Custom Hooks

### `useFetch`
Handles async data fetching with loading, error, and success states. Prevents memory leaks with a cancellation flag.

### `useDebounce`
Delays search input processing by 300ms. Prevents excessive filtering on every keystroke.

### `useLocalStorage`
Persists user preferences (like dark mode) across page refreshes using localStorage.

### `useAnalytics`
Tracks user interactions (page views, search, CTA clicks) and sends events to Google Analytics GA4.

---

## ⚡ Performance Optimizations

- **Lazy loading** — Dashboard loaded with `React.lazy()` and `Suspense`
- **Code splitting** — Automatic chunk splitting via Create React App
- **Memoization** — `React.memo` on SummaryCards, `useMemo` for filtered transactions, `useCallback` in useFetch
- **Debounced search** — Prevents unnecessary re-renders on every keystroke

---

## 🔍 SEO Techniques

- Semantic HTML (`<main>`, `<header>`, `<aside>`, `<nav>`, `<section>`)
- Meta title and description tags
- Open Graph tags (og:title, og:description, og:type, og:url)
- Accessibility: `aria-label`, `htmlFor`, keyboard navigation support

---

## 📊 Google Analytics Events

| Event | Trigger |
|---|---|
| `page_view` | Dashboard loads |
| `search_used` | User types in search |
| `alert_dismissed` | User dismisses an alert |
| `strategy_clicked` | User clicks Execute Strategy |

---

## 🎨 UI Features

- Dark navy theme (`#0a0f1e`)
- Sidebar navigation
- Summary cards with live badges
- AI Strategy card with CTA buttons
- Spending Composition with animated progress bars
- Spending Breakdown bar chart (Recharts)
- Recent Activity table with category badges
- Active Alerts with dismiss functionality
- Financial Insights cards

---

## 🏃 Running Locally

```bash
npm install
npm start

---

## Trade-offs

--- 

Used inline styles instead of CSS modules for speed — would use styled-components in production
Mock data instead of real API — would connect to Plaid or similar in production
No authentication — would add JWT auth in production