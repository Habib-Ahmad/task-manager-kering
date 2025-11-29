import type { Request, Response, NextFunction } from "express";
import logger from "../config/logger";

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  logger.error({
    action: "error",
    message: err.message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });

  if (err.message === "Task not found") {
    return res.status(404).json({ error: err.message });
  }

  if (err.message === "Invalid title") {
    return res.status(400).json({ error: err.message });
  }

  // Default internal error
  return res.status(500).json({ error: "Internal server error" });
}
