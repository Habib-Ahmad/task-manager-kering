import { TaskService } from "../src/tasks/task.service";
import { TaskRepository } from "../src/tasks/task.repository";

// Mock the repository
jest.mock("../src/tasks/task.repository");

describe("TaskService", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("creates a task", async () => {
    (TaskRepository.create as jest.Mock).mockResolvedValue({
      id: 1,
      title: "Test",
      completed: false,
    });

    const result = await TaskService.create("Test");

    expect(result.title).toBe("Test");
    expect(TaskRepository.create).toHaveBeenCalledWith("Test");
  });

  test("throws error if title is empty", async () => {
    await expect(TaskService.create("")).rejects.toThrow("Invalid title");
  });

  test("toggles a task", async () => {
    (TaskRepository.findById as jest.Mock).mockResolvedValue({
      id: 1,
      title: "Test",
      completed: false,
    });

    (TaskRepository.update as jest.Mock).mockResolvedValue({
      id: 1,
      title: "Test",
      completed: true,
    });

    const result = await TaskService.toggle(1);

    expect(result.completed).toBe(true);
  });

  test("throws if toggling non-existent task", async () => {
    (TaskRepository.findById as jest.Mock).mockResolvedValue(null);

    await expect(TaskService.toggle(999)).rejects.toThrow("Task not found");
  });
});
