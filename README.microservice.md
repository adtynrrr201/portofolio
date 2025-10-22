# Running the portfolio as microservices (frontend + backend)

This repository contains a Django backend (`/backend`) and a Vite React frontend (`/portfolio-react`). The `docker-compose.yml` starts a Postgres DB, the backend (Gunicorn + Django), and a frontend served by Nginx which proxies `/api` to the backend.

Quick start (requires Docker & Docker Compose):

```bash
# from repository root where docker-compose.yml lives
docker compose up --build
```

- Backend (Gunicorn) will listen inside the compose network on port 8000. Compose maps it to host `8000`.
- Frontend is built and served by Nginx, mapped to host port `5173` to preserve the original dev port used by the project.

Healthcheck:
- Backend exposes `GET /health/` which returns `{ "status": "ok" }` and is used by Docker Compose as the healthcheck.

Notes & next steps:
- Ensure your `.env` provides DB credentials and SECRET_KEY.
- Set `DEBUG=False` in production and use proper `ALLOWED_HOSTS`/`CORS` settings.
- Optionally enable `collectstatic` in `entrypoint.sh` and serve static via WhiteNoise or a CDN.
