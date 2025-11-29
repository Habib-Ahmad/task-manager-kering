import { Router } from "express";
import { TaskController } from "./task.controller";
import { validate } from "../middlewares/validate";
import { createTaskSchema, updateTaskSchema } from "./task.schema";

const router = Router();

router.post("/", validate(createTaskSchema), TaskController.create);
router.get("/", TaskController.list);
router.patch("/:id/toggle", TaskController.toggle);
router.put("/:id", validate(updateTaskSchema), TaskController.update);
router.delete("/:id", TaskController.remove);

export default router;
