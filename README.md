# Foreign Exchange Payment Processor – Run Instructions

## Prerequisites

Make sure you have the following installed and running:

- **Docker Desktop** (latest version)
- **Docker Compose** (included with Docker Desktop on macOS/Windows; install separately on Linux)

## Run the Application

From the root project folder (where `docker-compose.yml` is located), run:

```bash
docker compose up --build
```

This command will:
- Build Docker images for all services (backend, frontend, and PostgreSQL)
- Start them together in connected containers
- The first build may take several minutes

## Access the Application

Once containers are running:

- **Frontend (Angular)**: http://localhost:4200

## Stop the Application

```bash
docker compose down
```

This stops and removes all running containers.

## Optional – Rebuild Everything

If you make code changes and want to rebuild everything from scratch:

```bash
docker compose up --build
```

---

## Project Details

**Backend:**
- Java 25
- Spring Boot 4.0.2
- PostgreSQL 16
- Liquibase (database migrations)

**Frontend:**
- Angular 21
- Node 22
- TypeScript
