import { z } from "zod";

export const TASK_STATUSES = ["PENDING", "IN_PROGRESS", "COMPLETED"] as const;
export const TASK_PRIORITIES = ["LOW", "MEDIUM", "HIGH"] as const;

const dueDateSchema = z
  .union([z.string(), z.null()])
  .optional()
  .transform((value): Date | null | undefined | "INVALID_DATE" => {
    if (value === undefined) return undefined;
    if (value === null || value.trim() === "") return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "INVALID_DATE" : date;
  })
  .refine((value): value is Date | null | undefined => value !== "INVALID_DATE", {
    message: "Due date must be a valid date.",
  });

export const taskIdParamsObject = z.object({
  id: z.coerce
    .number({ invalid_type_error: "Task ID must be a number." })
    .int("Task ID must be an integer.")
    .positive("Task ID must be a positive integer."),
});

export const listTasksQueryObject = z.object({
  search: z.string().trim().max(150).optional(),
  status: z.enum(TASK_STATUSES).optional(),
  priority: z.enum(TASK_PRIORITIES).optional(),
  sortBy: z.enum(["createdAt", "updatedAt", "dueDate", "title", "priority"]).optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
});

export const createTaskBodyObject = z.object({
  title: z
    .string({ required_error: "Title is required." })
    .trim()
    .min(2, "Title must be at least 2 characters.")
    .max(150, "Title cannot exceed 150 characters."),
  description: z
    .union([z.string(), z.null()])
    .optional()
    .transform((value) => {
      if (value === undefined || value === null) return null;
      const trimmed = value.trim();
      return trimmed.length === 0 ? null : trimmed;
    }),
  status: z.enum(TASK_STATUSES).optional().default("PENDING"),
  priority: z.enum(TASK_PRIORITIES).optional().default("MEDIUM"),
  dueDate: dueDateSchema,
});

export const updateTaskBodyObject = z
  .object({
    title: z
      .string()
      .trim()
      .min(2, "Title must be at least 2 characters.")
      .max(150, "Title cannot exceed 150 characters.")
      .optional(),
    description: z
      .union([z.string(), z.null()])
      .optional()
      .transform((value) => {
        if (value === undefined) return undefined;
        if (value === null) return null;
        const trimmed = value.trim();
        return trimmed.length === 0 ? null : trimmed;
      }),
    status: z.enum(TASK_STATUSES).optional(),
    priority: z.enum(TASK_PRIORITIES).optional(),
    dueDate: dueDateSchema,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update.",
  });

export const taskIdParamSchema = { params: taskIdParamsObject };
export const listTasksQuerySchema = { query: listTasksQueryObject };
export const createTaskSchema = { body: createTaskBodyObject };
export const updateTaskSchema = {
  params: taskIdParamsObject,
  body: updateTaskBodyObject,
};

export type TaskIdParams = z.infer<typeof taskIdParamsObject>;
export type ListTasksQuery = z.infer<typeof listTasksQueryObject>;
export type CreateTaskInput = z.infer<typeof createTaskBodyObject>;
export type UpdateTaskInput = z.infer<typeof updateTaskBodyObject>;
