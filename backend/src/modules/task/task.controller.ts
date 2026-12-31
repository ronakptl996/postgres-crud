import { sendResponse } from "../../utils/ApiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import * as taskService from "./task.service.js";
import type {
  CreateTaskInput,
  ListTasksQuery,
  TaskIdParams,
  UpdateTaskInput,
} from "./task.validation.js";

export const getTasks = asyncHandler(async (req, res) => {
  const filters = (req.validated?.query || {}) as ListTasksQuery;
  const { tasks, stats } = await taskService.listTasks(filters);

  return sendResponse(res, {
    message: "Tasks fetched successfully.",
    data: tasks,
    meta: { count: tasks.length, stats },
  });
});

export const getTask = asyncHandler(async (req, res) => {
  const { id } = req.validated?.params as TaskIdParams;
  const task = await taskService.getTaskById(id);

  return sendResponse(res, {
    message: "Task fetched successfully.",
    data: task,
  });
});

export const createTask = asyncHandler(async (req, res) => {
  const body = req.validated?.body as CreateTaskInput;
  const task = await taskService.createTask(body);

  return sendResponse(res, {
    statusCode: 201,
    message: "Task created successfully.",
    data: task,
  });
});

export const updateTask = asyncHandler(async (req, res) => {
  const { id } = req.validated?.params as TaskIdParams;
  const body = req.validated?.body as UpdateTaskInput;
  const task = await taskService.updateTask(id, body);

  return sendResponse(res, {
    message: "Task updated successfully.",
    data: task,
  });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const { id } = req.validated?.params as TaskIdParams;
  const task = await taskService.deleteTask(id);

  return sendResponse(res, {
    message: "Task deleted successfully.",
    data: task,
  });
});
