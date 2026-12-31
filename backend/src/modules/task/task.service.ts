import type { Prisma, Task } from "@prisma/client";
import { prisma } from "../../config/prisma.js";
import { ApiError } from "../../utils/ApiError.js";
import type {
  CreateTaskInput,
  ListTasksQuery,
  UpdateTaskInput,
} from "./task.validation.js";

export interface TaskStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
}

function buildOrderBy(
  sortBy: NonNullable<ListTasksQuery["sortBy"]> = "createdAt",
  sortOrder: NonNullable<ListTasksQuery["sortOrder"]> = "desc"
): Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[] {
  if (sortBy === "dueDate") {
    return [{ dueDate: { sort: sortOrder, nulls: "last" } }, { createdAt: "desc" }];
  }
  return { [sortBy]: sortOrder };
}

export async function getTaskStats(): Promise<TaskStats> {
  const grouped = await prisma.task.groupBy({
    by: ["status"],
    _count: { status: true },
  });

  const stats: TaskStats = {
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  };

  for (const row of grouped) {
    const count = row._count.status;
    stats.total += count;
    if (row.status === "PENDING") stats.pending = count;
    if (row.status === "IN_PROGRESS") stats.inProgress = count;
    if (row.status === "COMPLETED") stats.completed = count;
  }

  return stats;
}

export async function listTasks(
  filters: ListTasksQuery = {}
): Promise<{ tasks: Task[]; stats: TaskStats }> {
  const { search, status, priority, sortBy, sortOrder } = filters;

  const where: Prisma.TaskWhereInput = {};

  if (status) {
    where.status = status;
  }

  if (priority) {
    where.priority = priority;
  }

  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
    ];
  }

  const [tasks, stats] = await Promise.all([
    prisma.task.findMany({
      where,
      orderBy: buildOrderBy(sortBy, sortOrder),
    }),
    getTaskStats(),
  ]);

  return { tasks, stats };
}

export async function getTaskById(id: number): Promise<Task> {
  const task = await prisma.task.findUnique({ where: { id } });

  if (!task) {
    throw ApiError.notFound(`Task with ID ${id} not found.`);
  }

  return task;
}

export async function createTask(data: CreateTaskInput): Promise<Task> {
  return prisma.task.create({ data });
}

export async function updateTask(id: number, data: UpdateTaskInput): Promise<Task> {
  await getTaskById(id);
  return prisma.task.update({
    where: { id },
    data,
  });
}

export async function deleteTask(id: number): Promise<Task> {
  await getTaskById(id);
  return prisma.task.delete({ where: { id } });
}
