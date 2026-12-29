import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import * as taskController from "./task.controller.js";
import {
  createTaskSchema,
  listTasksQuerySchema,
  taskIdParamSchema,
  updateTaskSchema,
} from "./task.validation.js";

const router = Router();

router
  .route("/")
  .get(validate(listTasksQuerySchema), taskController.getTasks)
  .post(validate(createTaskSchema), taskController.createTask);

router
  .route("/:id")
  .get(validate(taskIdParamSchema), taskController.getTask)
  .patch(validate(updateTaskSchema), taskController.updateTask)
  .put(validate(updateTaskSchema), taskController.updateTask)
  .delete(validate(taskIdParamSchema), taskController.deleteTask);

export default router;
