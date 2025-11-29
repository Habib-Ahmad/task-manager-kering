# 🚀 **Kering Task Manager — Fullstack Developer Assessment**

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
- Concurrently for multi-app startup

---

# 📁 **Project Structure**

```
task-manager-kering/
  backend/
    src/
      config/       # DB + logger setup
      tasks/        # Routes, controllers, services, repository
      middlewares/  # Validation and error handling
      app.ts
      index.ts
    prisma/
      schema.prisma
    tests/
      task.routes.test.ts
      task.service.test.ts
    package.json
    tsconfig.json

  frontend/
    src/
      api.ts
      App.tsx
      types.ts
    vite.config.ts
    package.json

  package.json     # Root - concurrently setup
```

---

# ⚙️ **Getting Started**

You have **two options** to run the application:

### **Option 1: Docker (Recommended)**

The easiest way to get started:

```bash
git clone <repo-url>
cd task-manager-kering
docker-compose up
```

This will start:
- PostgreSQL database on port 5432
- Backend API on port 5000
- Frontend on port 3000

Access the app at **http://localhost:3000**

---

### **Option 2: Local Development**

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
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/kering_task_manager?schema=public"
PORT=5000
```

Also ensure `prisma.config.ts` includes:

```ts
datasource: {
  db: {
    url: process.env.DATABASE_URL!;
  }
}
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

Backend runs at:

```
http://localhost:5000
```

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

Frontend runs at:

```
http://localhost:3000
```

---

## 8. Run both Backend & Frontend together

From the **root directory**, run:

```bash
npm start
```

This uses **concurrently** to start both servers simultaneously.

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

Health check endpoint.

**Response**

```json
{
  "status": "ok",
  "timestamp": "2025-01-01T00:00:00Z"
}
```

---

# 🧩 **Architecture Overview**

The backend follows a clean layered architecture:

```
Route → Controller → Service → Repository → DB
```

### **Routes**

Define endpoints and link controllers.

### **Controllers**

Translate HTTP → business logic.

### **Services**

Business rules and validation.

### **Repository**

Prisma database abstraction.

### **Middleware**

- Zod validation
- Centralized error handler
- Request logging using Winston

### **Config**

- Prisma client
- Winston logger

---

# 🔒 **Security & DevSecOps Considerations**

✔ Input validation with Zod on every mutating route

✔ Error handler masks internal errors

✔ No stack traces leak in production

✔ JSON structured logs (Winston)

✔ CORS enabled

✔ Uses environment variables (no secrets committed)

✔ Prisma automatically prevents SQL injection

✔ Tests include negative / error paths

✔ Health check endpoint for monitoring

---

# 🧪 **Testing**

To run tests:

```bash
cd backend
npm run test
```

### **Included Tests**

- Service layer unit tests
- Route integration tests (Supertest)
- Invalid inputs
- Missing fields
- Non-existent resources
- Basic injection-style invalid data

---

# 🖼️ **Frontend Features**

- Create tasks
- Toggle tasks
- Delete tasks
- Filter by “all”, “pending”, “completed”
- Stats cards (total, completed, pending)
- Optimistic UI updates
- Error alerts
- Loading states
- Fully styled with Tailwind

---

# 🏃 **Run Both Apps Together**

In the root folder:

```bash
npm run dev
```

This uses `concurrently` to start:

- backend on **5000**
- frontend on **3000**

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
