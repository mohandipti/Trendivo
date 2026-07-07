# Trendivo

Trendivo is structured as a single repository with a Spring Boot backend and a React frontend.

## Project Structure

```text
trendivo/
  backend/   Spring Boot API
  frontend/  React app powered by Vite
```

## Requirements

- Java 21
- Maven 3.9+
- Node.js 20+
- npm 10+

## Run Locally

Start the backend:

```bash
cd backend
export MONGODB_URI=mongodb://localhost:27017/trendivo
mvn spring-boot:run
```

Start the backend from IntelliJ with Docker:

1. Open `backend/docker-compose.backend.yml`.
2. Click the green play icon next to the `backend` service.
3. Choose `Run`.

IntelliJ will build the backend image, start MongoDB, and expose the API at `http://localhost:8080`.

Start the frontend in another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and calls the backend at `http://localhost:8080`.

You can also run the full stack with Docker:

```bash
docker compose up
```

## API

- `GET /api/health` returns the backend status.
- `POST /api/monitor` starts monitoring and returns the same response as the old Express route.
- `POST /api/signin` accepts `username`, `password`, and `role` using MongoDB users with bcrypt password hashes.

## Demo Users

When MongoDB has no users, the backend creates:

- `admin` / `admin123` with role `admin`
- `standard` / `password123` with role `standard`
