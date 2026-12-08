# Task Board (MERN) - DevOps practice project

Small MERN app (React + Express + MongoDB) built to be deployed, automated and monitored.

## Structure
```
backend/    Express API + Mongoose  (port 5000)
frontend/   React (Vite)            (port 5173 in dev)
```

## Run locally (no Docker yet)
You need Node 20+ and a MongoDB instance (local or Atlas).

```bash
# backend
cd backend
cp ../.env.example .env      # then edit MONGO_URI if needed
npm install
npm run dev

# frontend (new terminal)
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## API
| Method | Path | Purpose |
|---|---|---|
| GET | /health | liveness check |
| GET | /ready | readiness check (DB connected) |
| GET | /api/tasks | list tasks |
| POST | /api/tasks | create `{ "title": "..." }` |
| PATCH | /api/tasks/:id | set `{ "done": true }` |
| DELETE | /api/tasks/:id | delete task |

## Tests
```bash
cd backend && npm test
```

## DevOps-friendly design choices
- Config only via environment variables (12-factor)
- /health and /ready endpoints for probes
- Graceful shutdown on SIGTERM
- Frontend calls relative `/api`, so one build works in every environment
- Logs go to stdout (containers collect them from there)
