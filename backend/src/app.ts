import express from "express";
import cors from "cors";
import logger from "./config/logger";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  logger.info("Health check", { action: "health_check" });
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

export default app;
