import axios from "axios";
import type { Task } from "./types";

export const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const taskApi = {
  getTasks: (status?: string) =>
    api.get<Task[]>("/tasks", { params: status ? { status } : {} }),

  createTask: (title: string) => api.post<Task>("/tasks", { title }),

  toggleTask: (id: number) => api.patch<Task>(`/tasks/${id}/toggle`),

  updateTask: (id: number, title: string) =>
    api.patch<Task>(`/tasks/${id}`, { title }),

  deleteTask: (id: number) => api.delete(`/tasks/${id}`),
};
