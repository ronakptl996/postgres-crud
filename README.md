# TaskFlow — Modular Full-Stack CRUD App (React + Node.js + PostgreSQL + Prisma)

A clean, simple, and modular full-stack CRUD application located in the `postgre/` folder using **React (Vite)** on the frontend, **Node.js + Express** with a feature-module architecture on the backend, and **PostgreSQL** via **Prisma ORM**.

## Folder Structure

```text
postgre/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma          # PostgreSQL models, enums & indexes (no url field in v7)
│   │   └── seed.js                # Sample seed data (uses PrismaPg adapter)
│   ├── prisma.config.ts           # Prisma 7 CLI config (schema, migrations, seed, DATABASE_URL)
│   ├── src/
│   │   ├── config/
│   │   │   ├── env.js             # Environment variables
│   │   │   └── prisma.js          # Singleton PrismaClient with @prisma/adapter-pg
│   │   ├── middlewares/
│   │   │   ├── errorHandler.js    # Centralized error handler (Zod & Prisma)
│   │   │   ├── notFound.js        # 404 handler
│   │   │   └── validate.js        # Zod request validator (Express 5 safe)
│   │   ├── modules/
│   │   │   └── task/              # Self-contained feature module
│   │   │       ├── task.routes.js
│   │   │       ├── task.controller.js
│   │   │       ├── task.service.js
│   │   │       └── task.validation.js
│   │   ├── routes/
│   │   │   └── index.js           # Registers /health and all module routes
│   │   ├── utils/
│   │   │   ├── ApiError.js
│   │   │   ├── ApiResponse.js
│   │   │   └── asyncHandler.js
│   │   ├── app.js                 # Express app setup
│   │   └── server.js              # Entry point & graceful shutdown
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/
    │   │   ├── apiClient.js       # Reusable fetch wrapper
    │   │   └── taskApi.js         # Task API endpoints
    │   ├── components/
    │   │   ├── layout/Header.jsx
    │   │   └── ui/                # Badge, ConfirmModal, EmptyState
    │   ├── features/
    │   │   └── tasks/             # Mirrors backend task module
    │   │       ├── components/    # TaskCard, TaskFilters, TaskForm, TaskList, TaskStats
    │   │       ├── hooks/useTasks.js
    │   │       └── constants.js
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env.example
    ├── vite.config.js             # Proxies /api -> http://localhost:5000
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
   - `<name>.validation.js`
   - `<name>.service.js`
   - `<name>.controller.js`
   - `<name>.routes.js`
3. **Register Routes**: Mount it inside `backend/src/routes/index.js`.
4. **Frontend**: Create `frontend/src/api/<name>Api.js` and `frontend/src/features/<name>/` with `components/`, `hooks/`, and `constants.js`.
