export type TaskStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH";
export type BadgeVariant = "warning" | "info" | "success" | "danger" | "neutral";
export type TaskSortBy = "createdAt" | "updatedAt" | "dueDate" | "title" | "priority";
export type SortOrder = "asc" | "desc";

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TaskStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
}

export interface TaskFilters {
  search: string;
  status: "" | TaskStatus;
  priority: "" | TaskPriority;
  sortBy: TaskSortBy;
  sortOrder: SortOrder;
}

export interface CreateTaskPayload {
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
}

export type UpdateTaskPayload = Partial<CreateTaskPayload>;

export interface ApiFieldError {
  location?: string;
  field: string;
  message: string;
}

export interface ApiResponse<TData, TMeta = unknown> {
  success: boolean;
  message: string;
  data: TData;
  meta?: TMeta;
  errors?: ApiFieldError[];
}

export interface TaskListMeta {
  count: number;
  stats: TaskStats;
}

export interface Notice {
  type: "success" | "error";
  message: string;
}
