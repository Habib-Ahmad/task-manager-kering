import type { Request, Response, NextFunction } from "express";
import logger from "../config/logger";

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  logger.info({
    action: "request_received",
    method: req.method,
    url: req.originalUrl,
    body: req.body,
    query: req.query,
  });

  next();
}
