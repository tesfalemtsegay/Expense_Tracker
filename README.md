# Expense Tracker (Ledger)

Full-stack personal finance app with JWT auth, category-scoped transactions, KPI summaries, and interactive charts.

## Stack

| Layer | Tech |
| --- | --- |
| Backend | NestJS, Prisma, PostgreSQL, JWT (Passport) |
| Frontend | React (Vite), TypeScript, Tailwind CSS, TanStack Query, Zustand, Recharts, Lucide |

## Project layout

```
/
├── backend/          # NestJS API
├── frontend/         # React dashboard
└── docker-compose.yml
```

## Prerequisites

- Node.js 20+
- Docker (for PostgreSQL) **or** a local Postgres instance

## Quick start

### 1. Start the database

```bash
docker compose up -d
```

Postgres listens on **localhost:5433** (user `expenses` / password `expenses_secret` / db `expenses_tracker`).

### 2. Backend

```bash
cd backend
# create backend/.env with DATABASE_URL, JWT_SECRET, JWT_EXPIRES_IN, PORT, FRONTEND_URL
npm install
npx prisma migrate dev
npm run start:dev
```

API: `http://localhost:3000/api`

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

App: `http://localhost:5173`

## API overview

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | No | Create account (+ default categories) |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/users/me` | Yes | Current user |
| CRUD | `/api/categories` | Yes | Own categories only |
| CRUD | `/api/transactions` | Yes | Own transactions only |
| GET | `/api/transactions/summary/metrics` | Yes | Totals + category breakdown + trend |

Query params for transactions: `search`, `type`, `categoryId`, `startDate`, `endDate`.  
Summary accepts `startDate` and `endDate`.

## Features

- JWT register/login with protected routes
- User-scoped CRUD for categories and transactions
- Dashboard KPIs: balance, income, expenses, net savings
- Area chart (cash flow) and doughnut chart (expense mix)
- Transaction table with search, type/category filters, optimistic delete
- Add-transaction modal with React Query cache invalidation
- Zustand for sidebar, modal, and filter UI state

## Environment

**Backend (`.env`)**

```
DATABASE_URL=postgresql://expenses:expenses_secret@localhost:5433/expenses_tracker?schema=public
JWT_SECRET=change-this-to-a-long-random-secret-in-production
JWT_EXPIRES_IN=7d
PORT=3000
FRONTEND_URL=http://localhost:5173
```

**Frontend** — Vite proxies `/api` to the backend in development. Optional:

```
VITE_API_URL=/api
```
