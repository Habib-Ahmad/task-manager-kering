import { TaskRepository } from "./task.repository";
import type { Prisma } from "@prisma/client";

export const TaskService = {
  async create(title: string) {
    if (!title || title.trim() === "") {
      throw new Error("Invalid title");
    }
    return TaskRepository.create(title);
  },

  async list(status?: string) {
    return TaskRepository.findAll(status);
  },

  async toggle(id: number) {
    const task = await TaskRepository.findById(id);
    if (!task) throw new Error("Task not found");

    return TaskRepository.update(id, { completed: !task.completed });
  },

  async update(id: number, data: Prisma.TaskUpdateInput) {
    const task = await TaskRepository.findById(id);
    if (!task) throw new Error("Task not found");

    return TaskRepository.update(id, data);
  },

  async remove(id: number) {
    const task = await TaskRepository.findById(id);
    if (!task) throw new Error("Task not found");

    return TaskRepository.delete(id);
  },
};
