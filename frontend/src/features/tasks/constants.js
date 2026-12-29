export const STATUS_OPTIONS = [
  { value: "PENDING", label: "Pending", variant: "warning" },
  { value: "IN_PROGRESS", label: "In Progress", variant: "info" },
  { value: "COMPLETED", label: "Completed", variant: "success" },
];

export const PRIORITY_OPTIONS = [
  { value: "LOW", label: "Low", variant: "neutral" },
  { value: "MEDIUM", label: "Medium", variant: "info" },
  { value: "HIGH", label: "High", variant: "danger" },
];

export const SORT_OPTIONS = [
  { value: "createdAt:desc", label: "Newest first" },
  { value: "createdAt:asc", label: "Oldest first" },
  { value: "dueDate:asc", label: "Due date (soonest)" },
  { value: "dueDate:desc", label: "Due date (latest)" },
  { value: "title:asc", label: "Title (A–Z)" },
];

export const STATUS_MAP = Object.fromEntries(
  STATUS_OPTIONS.map((option) => [option.value, option])
);

export const PRIORITY_MAP = Object.fromEntries(
  PRIORITY_OPTIONS.map((option) => [option.value, option])
);

export const NEXT_STATUS = {
  PENDING: "IN_PROGRESS",
  IN_PROGRESS: "COMPLETED",
  COMPLETED: "PENDING",
};

export const DEFAULT_FILTERS = {
  search: "",
  status: "",
  priority: "",
  sortBy: "createdAt",
  sortOrder: "desc",
};
