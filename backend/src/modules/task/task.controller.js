import { sendResponse } from "../../utils/ApiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import * as taskService from "./task.service.js";

export const getTasks = asyncHandler(async (req, res) => {
  const filters = req.validated?.query || {};
  const { tasks, stats } = await taskService.listTasks(filters);

  return sendResponse(res, {
    message: "Tasks fetched successfully.",
    data: tasks,
    meta: { count: tasks.length, stats },
  });
});

export const getTask = asyncHandler(async (req, res) => {
  const { id } = req.validated.params;
  const task = await taskService.getTaskById(id);

  return sendResponse(res, {
    message: "Task fetched successfully.",
    data: task,
  });
});

export const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.validated.body);

  return sendResponse(res, {
    statusCode: 201,
    message: "Task created successfully.",
    data: task,
  });
});

export const updateTask = asyncHandler(async (req, res) => {
  const { id } = req.validated.params;
  const task = await taskService.updateTask(id, req.validated.body);

  return sendResponse(res, {
    message: "Task updated successfully.",
    data: task,
  });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const { id } = req.validated.params;
  const task = await taskService.deleteTask(id);

  return sendResponse(res, {
    message: "Task deleted successfully.",
    data: task,
  });
});
