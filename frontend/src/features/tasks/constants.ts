import type { BadgeVariant, TaskFilters, TaskPriority, TaskStatus } from "./types";

interface OptionMeta<TValue extends string> {
  value: TValue;
  label: string;
  variant: BadgeVariant;
}

export const STATUS_OPTIONS: OptionMeta<TaskStatus>[] = [
  { value: "PENDING", label: "Pending", variant: "warning" },
  { value: "IN_PROGRESS", label: "In Progress", variant: "info" },
  { value: "COMPLETED", label: "Completed", variant: "success" },
];

export const PRIORITY_OPTIONS: OptionMeta<TaskPriority>[] = [
  { value: "LOW", label: "Low", variant: "neutral" },
  { value: "MEDIUM", label: "Medium", variant: "info" },
  { value: "HIGH", label: "High", variant: "danger" },
];

export const SORT_OPTIONS: { value: string; label: string }[] = [
  { value: "createdAt:desc", label: "Newest first" },
  { value: "createdAt:asc", label: "Oldest first" },
  { value: "dueDate:asc", label: "Due date (soonest)" },
  { value: "dueDate:desc", label: "Due date (latest)" },
  { value: "title:asc", label: "Title (A–Z)" },
];

export const STATUS_MAP: Record<TaskStatus, OptionMeta<TaskStatus>> = Object.fromEntries(
  STATUS_OPTIONS.map((option) => [option.value, option])
) as Record<TaskStatus, OptionMeta<TaskStatus>>;

export const PRIORITY_MAP: Record<TaskPriority, OptionMeta<TaskPriority>> = Object.fromEntries(
  PRIORITY_OPTIONS.map((option) => [option.value, option])
) as Record<TaskPriority, OptionMeta<TaskPriority>>;

export const NEXT_STATUS: Record<TaskStatus, TaskStatus> = {
  PENDING: "IN_PROGRESS",
  IN_PROGRESS: "COMPLETED",
  COMPLETED: "PENDING",
};

export const DEFAULT_FILTERS: TaskFilters = {
  search: "",
  status: "",
  priority: "",
  sortBy: "createdAt",
  sortOrder: "desc",
};
