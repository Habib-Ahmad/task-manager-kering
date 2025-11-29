import type { Request, Response } from "express";
import { TaskService } from "./task.service";
import logger from "../config/logger";

export const TaskController = {
  async create(req: Request, res: Response) {
    const task = await TaskService.create(req.body.title);
    logger.info({ action: "task_created", id: task.id });
    res.status(201).json(task);
  },

  async list(req: Request, res: Response) {
    const tasks = await TaskService.list(req.query.status as string);
    res.json(tasks);
  },

  async toggle(req: Request, res: Response) {
    const id = Number(req.params.id);
    const task = await TaskService.toggle(id);
    logger.info({ action: "task_toggled", id });
    res.json(task);
  },

  async update(req: Request, res: Response) {
    const id = Number(req.params.id);
    const task = await TaskService.update(id, req.body);
    logger.info({ action: "task_updated", id });
    res.json(task);
  },

  async remove(req: Request, res: Response) {
    const id = Number(req.params.id);
    await TaskService.remove(id);
    logger.info({ action: "task_deleted", id });
    res.status(204).send();
  },
};
