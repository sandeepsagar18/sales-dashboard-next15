# SalesPulse — Next.js 15 Sales Dashboard

A small sales analytics dashboard built as a front-end development exercise using **Next.js 15, TypeScript, Tailwind CSS, Recharts, and Atomic Design**.

## What I built

- Next.js 15 App Router application with TypeScript.
- `/dashboard` route containing the main sales dashboard.
- Atomic Design structure:
  - **Atoms:** Button, Input, Badge, StatValue
  - **Molecules:** StatCard, FilterBar, ChartCard
  - **Organisms:** SalesDashboard, SalesChart
  - **Template:** DashboardTemplate
  - **Page:** `app/dashboard/page.tsx`
- Mock monthly sales for **2022, 2023, and 2024**.
- Year switcher for 2022 / 2023 / 2024.
- Recharts visualizations with **Bar, Line, and Pie** modes.
- Custom sales threshold filter.
- KPI cards for annual sales, monthly average, peak month, and filtered sales.
- Responsive layout for desktop and mobile.
- README with setup and project explanation.

## Data source / note

The project references the Kaggle dataset **FMCG Daily Sales Data (2022–2024)** as inspiration for the data structure and time span:

https://www.kaggle.com/datasets/beatafaron/fmcg-daily-sales-data-to-2022-2024

That Kaggle dataset is explicitly described as synthetic and contains daily FMCG sales data for 2022, 2023, and 2024. For this front-end exercise, I use a small, hand-created **mock monthly dataset** rather than copying the full Kaggle file into the repository.

## Tech stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Recharts
- Lucide-ready component setup

## Atomic Design structure

```text
components/
├── atoms/
│   ├── Badge.tsx
│   ├── Button.tsx
│   ├── Input.tsx
│   └── StatValue.tsx
├── molecules/
│   ├── ChartCard.tsx
│   ├── FilterBar.tsx
│   └── StatCard.tsx
├── organisms/
│   ├── SalesChart.tsx
│   └── SalesDashboard.tsx
└── templates/
    └── DashboardTemplate.tsx
```

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Then open:

```text
http://localhost:3000/dashboard
```

### 3. Create a production build

```bash
npm run build
npm start
```

## Features to demonstrate

### Year filter

Use the 2022, 2023, and 2024 buttons to change the data displayed by the dashboard.

### Custom threshold

Enter a minimum monthly sales amount. Only months meeting the threshold remain in the chart.

### Chart switching

Use the Bar, Line, and Pie buttons to switch between Recharts visualizations.

## Future improvements

1. Replace the mock data with a server-side API/database integration.
2. Add loading and error states.
3. Add category, region, product, and date filters.
4. Add CSV upload/import.
5. Add authentication and protected dashboard routes.
6. Add automated tests.
7. Add a real-time sales API.

## GitHub setup

Create a new empty GitHub repository, then run:

```bash
git init
git add .
git commit -m "feat: build sales analytics dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sales-dashboard-next15.git
git push -u origin main
```

Replace `sandeep kumar` with your GitHub sandeepsagar18.
