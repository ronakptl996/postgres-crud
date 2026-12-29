import { prisma } from "../../config/prisma.js";
import { ApiError } from "../../utils/ApiError.js";

function buildOrderBy(sortBy = "createdAt", sortOrder = "desc") {
  if (sortBy === "dueDate") {
    return [{ dueDate: { sort: sortOrder, nulls: "last" } }, { createdAt: "desc" }];
  }
  return { [sortBy]: sortOrder };
}

export async function getTaskStats() {
  const grouped = await prisma.task.groupBy({
    by: ["status"],
    _count: { status: true },
  });

  const stats = {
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

export async function listTasks(filters = {}) {
  const { search, status, priority, sortBy, sortOrder } = filters;

  const where = {};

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

export async function getTaskById(id) {
  const task = await prisma.task.findUnique({ where: { id } });

  if (!task) {
    throw ApiError.notFound(`Task with ID ${id} not found.`);
  }

  return task;
}

export async function createTask(data) {
  return prisma.task.create({ data });
}

export async function updateTask(id, data) {
  await getTaskById(id);
  return prisma.task.update({
    where: { id },
    data,
  });
}

export async function deleteTask(id) {
  await getTaskById(id);
  return prisma.task.delete({ where: { id } });
}
