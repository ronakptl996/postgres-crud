# TaskFlow — Modular Full-Stack CRUD App (React + Node.js + PostgreSQL + Prisma)

A clean, simple, and modular full-stack **TypeScript** CRUD application located in the `postgre/` folder using **React (Vite + TS)** on the frontend, **Node.js + Express (TS)** with a feature-module architecture on the backend, and **PostgreSQL** via **Prisma ORM v7 (`7.10.1`)**.

## Folder Structure

```text
postgre/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma          # PostgreSQL models, enums & indexes (no url field in v7)
│   │   └── seed.ts                # Sample seed data (uses PrismaPg adapter)
│   ├── prisma.config.ts           # Prisma 7 CLI config (schema, migrations, seed, DATABASE_URL)
│   ├── tsconfig.json
│   ├── src/
│   │   ├── types/express.d.ts     # Augments Express Request with req.validated
│   │   ├── config/
│   │   │   ├── env.ts             # Environment variables
│   │   │   └── prisma.ts          # Singleton PrismaClient with @prisma/adapter-pg
│   │   ├── middlewares/
│   │   │   ├── errorHandler.ts    # Centralized error handler (Zod & Prisma)
│   │   │   ├── notFound.ts        # 404 handler
│   │   │   └── validate.ts        # Zod request validator (Express 5 safe)
│   │   ├── modules/
│   │   │   └── task/              # Self-contained feature module
│   │   │       ├── task.routes.ts
│   │   │       ├── task.controller.ts
│   │   │       ├── task.service.ts
│   │   │       └── task.validation.ts
│   │   ├── routes/
│   │   │   └── index.ts           # Registers /health and all module routes
│   │   ├── utils/
│   │   │   ├── ApiError.ts
│   │   │   ├── ApiResponse.ts
│   │   │   └── asyncHandler.ts
│   │   ├── app.ts                 # Express app setup
│   │   └── server.ts              # Entry point & graceful shutdown
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/
    │   │   ├── apiClient.ts       # Reusable typed fetch wrapper
    │   │   └── taskApi.ts         # Task API endpoints
    │   ├── components/
    │   │   ├── layout/Header.tsx
    │   │   └── ui/                # Badge, ConfirmModal, EmptyState
    │   ├── features/
    │   │   └── tasks/             # Mirrors backend task module
    │   │       ├── components/    # TaskCard, TaskFilters, TaskForm, TaskList, TaskStats
    │   │       ├── hooks/useTasks.ts
    │   │       ├── constants.ts
    │   │       └── types.ts
    │   ├── App.tsx
    │   ├── index.css
    │   └── main.tsx
    ├── .env.example
    ├── tsconfig.json
    ├── vite.config.ts             # Proxies /api -> http://localhost:5000
    └── package.json
```

## Setup & Run Instructions

### 1. Create a PostgreSQL Database

Create a database named `task_manager_db` (or any name you prefer) in PostgreSQL.

```sql
CREATE DATABASE task_manager_db;
```

### 2. Backend Setup

```bash
cd postgre/backend
npm install
```

Copy `.env.example` to `.env` and set your PostgreSQL credentials:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/task_manager_db?schema=public"
```

Run Prisma client generation, migrations, and optional sample seed:

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
```

Start the backend server:

```bash
npm run dev
```

Backend runs at `http://localhost:5000` (health check: `http://localhost:5000/api/health`).

### 3. Frontend Setup

In a second terminal:

```bash
cd postgre/frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173` and proxies `/api` requests to the backend automatically.

## REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health & PostgreSQL connectivity check |
| `GET` | `/api/tasks` | List tasks (supports `search`, `status`, `priority`, `sortBy`, `sortOrder`) + summary stats |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PATCH` / `PUT` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |

## How to Add a New Module

To add another resource (e.g., `user` or `project`), follow the exact same pattern:

1. **Database**: Add the model to `backend/prisma/schema.prisma` and run `npm run prisma:migrate`.
2. **Backend**: Create `backend/src/modules/<name>/` with:
   - `<name>.validation.ts`
   - `<name>.service.ts`
   - `<name>.controller.ts`
   - `<name>.routes.ts`
3. **Register Routes**: Mount it inside `backend/src/routes/index.ts`.
4. **Frontend**: Create `frontend/src/api/<name>Api.ts` and `frontend/src/features/<name>/` with `components/`, `hooks/`, `constants.ts`, and `types.ts`.
