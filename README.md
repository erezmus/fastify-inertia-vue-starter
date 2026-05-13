# Fastify Inertia Vue starter

Skeleton repo: Fastify + TypeScript backend (Postgres, Inertia.js) with a Vue 3 + Tailwind frontend.

## Layout

```
backend/    Fastify server, Inertia adapter, Gemini + pg clients
frontend/   Vue 3 + Inertia + Tailwind (Vite)
docker-compose.yml
```

## Development

Frontend
```sh
cd frontend
npm install
```

Backend
```sh
cd backend
npm install
```

Start containers
```sh
docker compose up -d
```

The backend container serves the built Inertia SPA from `frontend/dist`. In dev (no `dist`), the Inertia adapter falls back to a shell that loads assets from the Vite dev server.
