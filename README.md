# 🚀 **Task Manager — Fullstack Developer Assessment**

A full-stack task management application built for the Kering technical assessment.
The project includes a **TypeScript Express API**, **PostgreSQL with Prisma**, **React + Vite frontend**, **Zod validation**, **Winston structured logging**, and **Jest tests** — following DevSecOps guidelines and clean architecture principles.

---

# 🧱 **Tech Stack**

### **Backend**

- Node.js + Express
- TypeScript
- PostgreSQL
- Prisma ORM
- Zod (validation)
- Winston (logging)
- Helmet (security headers)
- Jest + Supertest (testing)

### **Frontend**

- React + TypeScript
- Vite
- Axios
- Tailwind CSS

### **DevOps**

- dotenv for configuration
- Structured logs
- Error handling middleware
- Helmet.js
- CORS configured
- Docker support
- Concurrently for multi-app startup

---

# 📁 **Project Structure**

```
task-manager-kering/
  backend/
    src/
      config/       # DB + logger setup
      tasks/        # Routes, controllers, services, repository
      middlewares/  # Validation, logging, error handling
      app.ts
      index.ts
    prisma/
      schema.prisma
    tests/
      task.routes.test.ts
      task.service.test.ts
    Dockerfile
    package.json
    tsconfig.json

  frontend/
    src/
      api.ts
      App.tsx
      types.ts
    vite.config.ts
    Dockerfile
    package.json

  docker-compose.yml
  package.json     # Root - concurrently setup
```

---

# ⚙️ **Getting Started**

You have **two options** to run the application:

---

# 🐳 **Option 1: Run with Docker (Recommended)**

```bash
git clone <repo-url>
cd task-manager-kering
docker-compose up --build
```

This starts:

- **PostgreSQL** → localhost:5432
- **Backend API** → [http://localhost:5000](http://localhost:5000)
- **Frontend** → [http://localhost:3000](http://localhost:3000)

Open the app:

👉 **[http://localhost:3000](http://localhost:3000)**

---

# 🖥 **Option 2: Local Development**

## 1. Clone the repository

```bash
git clone <repo-url>
cd task-manager-kering
```

---

# 🟩 **Backend Setup (Port: 5000)**

## 2. Install backend dependencies

```bash
cd backend
npm install
```

## 3. Configure environment variables

Create `.env`:

```
DATABASE_URL="postgresql://postgres:password@localhost:5432/task_manager_kering?schema=public"
PORT=5000
NODE_ENV=development
```

---

## 4. Run Prisma migration

```bash
npx prisma migrate dev --name init
npx prisma generate
```

---

## 5. Start backend

```bash
npm run dev
```

Backend runs on:

👉 **[http://localhost:5000](http://localhost:5000)**

---

# 🟦 **Frontend Setup (Port: 3000)**

## 6. Install frontend dependencies

```bash
cd ../frontend
npm install
```

Ensure `vite.config.ts` contains:

```ts
server: {
  port: 3000;
}
```

## 7. Start frontend

```bash
npm run dev
```

Frontend runs on:

👉 **[http://localhost:3000](http://localhost:3000)**

---

# 🔗 **Frontend → Backend Communication**

`frontend/src/api.ts`:

```ts
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5000/api",
});
```

---

# 📡 **API Documentation**

### **Base URL**

```
http://localhost:5000/api
```

---

## **POST /tasks**

Create a new task.

**Body**

```json
{ "title": "Buy groceries" }
```

**Response**

```json
{
  "id": 1,
  "title": "Buy groceries",
  "completed": false,
  "createdAt": "2025-01-01T00:00:00.000Z"
}
```

---

## **GET /tasks**

Retrieve all tasks.

Optional filters:

```
/tasks?status=pending
/tasks?status=completed
```

---

## **PATCH /tasks/:id/toggle**

Toggle task completion.

---

## **PUT /tasks/:id**

Update task title or completed status.

**Body:**

```json
{ "title": "Updated title" }
```

---

## **DELETE /tasks/:id**

Delete a task.

---

## **GET /health**

Basic health check.

**Response**

```json
{
  "status": "ok",
  "timestamp": "2025-01-01T00:00:00Z"
}
```

---

# 🧩 **Architecture Overview**

Backend follows a clean layered architecture:

```
Route → Controller → Service → Repository → DB
```

![Backend Architecture](backend-architecture.png)
![High Level Architecure](high-level-architecture.png)

### **Routes**

Define endpoints and map to controllers.

### **Controllers**

Handle HTTP → service translation.

### **Services**

Business logic and validation.

### **Repository**

Prisma database abstraction.

### **Middleware**

- Zod validation
- Request logging (Winston)
- Centralized error handler
- Helmet security headers
- CORS

### **Config**

- Prisma client
- Logger setup

---

# 🔒 **Security & DevSecOps Considerations (DEV-SECURITY-BP01)**

✔ **Helmet.js enabled** for secure default headers:

- XSS protection
- Clickjacking protection
- MIME sniffing block
- HSTS (in production)

✔ **CORS properly configured**

```ts
app.use(
  cors({
    origin: ["http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  })
);
```

✔ **HTTPS considerations documented**
Production deployments should be secured behind HTTPS using a reverse proxy such as **Nginx**, **Traefik**, or a cloud load balancer.

✔ **Rate limiting considerations documented**
Recommended for production (not enabled by default):

```ts
import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 60_000,
  max: 100,
});
app.use(limiter);
```

✔ **Input validation with Zod** on all mutating routes

✔ **Centralized error handling** (no stack traces in production)

✔ **Structured logging** with Winston

✔ **Environment variables** (no secrets in version control)

✔ **Prisma prevents SQL injection by design**

✔ **Health check endpoint implemented**

---

# 🧪 **Testing**

To run tests:

```bash
cd backend
npm run test
```

### **Included Tests**

- Unit tests (service layer)
- Integration tests (routes via Supertest)
- Validation failures
- Non-existent resources
- Error cases

---

# 🖼️ **Frontend Features**

- Create tasks
- Toggle tasks
- Delete tasks
- Filter tasks by _all_, _pending_, _completed_
- Stats cards (total, completed, pending)
- Loading screens
- Error alerts
- Optimistic UI updates
- Fully styled with Tailwind CSS

---

# 🏃 **Run Both Apps Together Locally**

From the project root:

```bash
npm start
```

Starts:

- Backend → port 5000
- Frontend → port 3000

---

# 📦 **Build Commands**

## Backend

```bash
npm run build
npm start
```

## Frontend

```bash
npm run build
npm run preview
```

---

# 🎉 **Project Completed**

This project successfully implements:

✔ Full CRUD Task API

✔ Prisma + PostgreSQL

✔ Zod validation

✔ Robust error handling

✔ Logging

✔ Frontend UI with filters and stats

✔ DevSecOps best practices

✔ Docker support

✔ Automated testing

✔ Clean architecture
