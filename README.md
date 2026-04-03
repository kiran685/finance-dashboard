# Finance Dashboard (React + Tailwind)

A production-quality Finance Dashboard web app built with React, Tailwind CSS, Vite, Recharts, and modern frontend best practices.

## Features

- Responsive dashboard (mobile/tablet/desktop)
- Sidebar + header + main content layout
- Light and dark mode with persistent theme
- Summary cards (Total Balance, Income, Expenses)
- Line chart (monthly trend) and pie chart (category expenses)
- Transactions table with search, filter, and sorting
- Role-based UI (Viewer/Admin)
- Add transaction modal with validation (Admin only)
- Insights (highest spending category, observation)
- Async data loading simulation + skeleton UI
- LocalStorage-based persistence for transactions, role, and theme
- CSV export of transactions
- Clean modular architecture with context state management

## Getting Started

1. Install dependencies:

   ```bash
   cd c:\Users\KIRAN\Desktop\intern
   npm install
   ```

2. Run development server:

   ```bash
   npm run dev
   ```

3. Build for production:

   ```bash
   npm run build
   ```

4. Preview production build:

   ```bash
   npm run preview
   ```

## Architecture Decisions

- Vite for fast dev compile
- React Context for global app state (transactions, role, modal, filters, theme)
- Recharts for dashboard data visualization
- Tailwind CSS for utility-based responsive styling
- Framer Motion for modal and page transitions
- Lucide Icons for consistent iconography
- LocalStorage for persistence across reloads

## Assumptions

- No backend integration required; initial dataset is seeded and persisted locally.
- Viewer cannot add transactions; Admin can open modal and save.
- Category breakdown only for expense transactions.

## Folder Structure

- `src/context`: React context and providers
- `src/components`: reusable UI components
- `src/utils`: helper functions and CSV export
- `src/data`: initial seeded transactions

## Deploy

1. Build with `npm run build`
2. Serve `dist` folder with any static host (Netlify, Vercel, GitHub Pages)

---

> Tip: Switch roles in the header dropdown, and add transactions with the Admin role to see live updates in charts & insights.
