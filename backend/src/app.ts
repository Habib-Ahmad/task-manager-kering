import express from "express";
import cors from "cors";
import helmet from "helmet";
import logger from "./config/logger";
import taskRoutes from "./tasks/task.routes";
import { requestLogger } from "./middlewares/requestLogger";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  })
);
app.use(express.json());

// Request logging middleware
app.use(requestLogger);

app.get("/health", (req, res) => {
  logger.info("Health check", { action: "health_check" });
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.use("/api/tasks", taskRoutes);

// Error handling middleware
app.use(errorHandler);

export default app;
