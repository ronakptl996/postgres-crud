import type {
  CreateTaskPayload,
  Task,
  TaskFilters,
  TaskListMeta,
  UpdateTaskPayload,
} from "../features/tasks/types";
import { apiRequest } from "./apiClient";

function buildQueryString(params?: Partial<TaskFilters>): string {
  if (!params) return "";
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      searchParams.set(key, String(value).trim());
    }
  });
  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

export const taskApi = {
  getAll(filters?: Partial<TaskFilters>) {
    return apiRequest<Task[], TaskListMeta>(`/tasks${buildQueryString(filters)}`);
  },

  getById(id: number) {
    return apiRequest<Task>(`/tasks/${id}`);
  },

  create(payload: CreateTaskPayload) {
    return apiRequest<Task>("/tasks", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  update(id: number, payload: UpdateTaskPayload) {
    return apiRequest<Task>(`/tasks/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  remove(id: number) {
    return apiRequest<Task>(`/tasks/${id}`, {
      method: "DELETE",
    });
  },
};
