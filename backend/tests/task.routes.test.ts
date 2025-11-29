import request from "supertest";
import app from "../src/app";
import { prisma } from "../src/config/db";

jest.mock("../src/config/db", () => {
  return {
    prisma: {
      task: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    },
  };
});

describe("Task API", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("POST /tasks creates a task", async () => {
    (prisma.task.create as jest.Mock).mockResolvedValue({
      id: 1,
      title: "Hello",
      completed: false,
    });

    const res = await request(app).post("/api/tasks").send({ title: "Hello" });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Hello");
  });

  test("GET /tasks returns list", async () => {
    (prisma.task.findMany as jest.Mock).mockResolvedValue([]);

    const res = await request(app).get("/api/tasks");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("PATCH /tasks/:id/toggle toggles task", async () => {
    (prisma.task.findUnique as jest.Mock).mockResolvedValue({
      id: 1,
      title: "Test",
      completed: false,
    });

    (prisma.task.update as jest.Mock).mockResolvedValue({
      id: 1,
      title: "Test",
      completed: true,
    });

    const res = await request(app).patch("/api/tasks/1/toggle");

    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
  });

  test("invalid POST body returns 400", async () => {
    const res = await request(app).post("/api/tasks").send({});

    expect(res.status).toBe(400);
  });

  test("toggle non-existing task returns 404", async () => {
    (prisma.task.findUnique as jest.Mock).mockResolvedValue(null);

    const res = await request(app).patch("/api/tasks/999/toggle");

    expect(res.status).toBe(404);
  });
});
