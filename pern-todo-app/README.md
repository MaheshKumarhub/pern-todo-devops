# PERN Todo Application

A small Todo app built with PostgreSQL, Express, React and Node.js.

## Requirements

- Node.js 20 or newer
- PostgreSQL 14 or newer
- npm

## 1. Create the database

Open PostgreSQL (for example, with `psql`) and run:

```sql
CREATE DATABASE todo_db;
```

## 2. Start the backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and enter your local PostgreSQL username and password.

Then run:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

Test it at `http://localhost:5000/api/health`.

## 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API |
| GET | `/api/todos` | List tasks |
| POST | `/api/todos` | Create task |
| PUT | `/api/todos/:id` | Edit task / completion |
| DELETE | `/api/todos/:id` | Delete task |

The backend creates the `todos` table automatically when it starts.

## Project structure

```text
pern-todo-app/
├── backend/
│   ├── src/
│   │   ├── db.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

This first version intentionally has no Docker, cloud configuration or CI/CD. We will add those after confirming the application works locally.
