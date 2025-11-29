import { prisma } from "../config/db";
import type { Prisma } from "@prisma/client";

export const TaskRepository = {
  create(title: string) {
    return prisma.task.create({
      data: { title },
    });
  },

  findAll(status?: string) {
    if (status === "completed") {
      return prisma.task.findMany({
        where: { completed: true },
      });
    }
    if (status === "pending") {
      return prisma.task.findMany({
        where: { completed: false },
      });
    }
    return prisma.task.findMany();
  },

  update(id: number, data: Prisma.TaskUpdateInput) {
    return prisma.task.update({
      where: { id },
      data,
    });
  },

  delete(id: number) {
    return prisma.task.delete({
      where: { id },
    });
  },

  findById(id: number) {
    return prisma.task.findUnique({
      where: { id },
    });
  },
};
