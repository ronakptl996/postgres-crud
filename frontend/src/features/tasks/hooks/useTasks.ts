import { useCallback, useEffect, useState } from "react";
import { taskApi } from "../../../api/taskApi";
import { DEFAULT_FILTERS } from "../constants";
import type {
  CreateTaskPayload,
  Notice,
  Task,
  TaskFilters,
  TaskStats,
  UpdateTaskPayload,
} from "../types";

const EMPTY_STATS: TaskStats = {
  total: 0,
  pending: 0,
  inProgress: 0,
  completed: 0,
};

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<TaskStats>(EMPTY_STATS);
  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [notice, setNotice] = useState<Notice | null>(null);

  const showNotice = useCallback((type: Notice["type"], message: string) => {
    setNotice({ type, message });
  }, []);

  const clearNotice = useCallback(() => {
    setNotice(null);
  }, []);

  const fetchTasks = useCallback(async (activeFilters: TaskFilters) => {
    setLoading(true);
    setError("");
    try {
      const response = await taskApi.getAll(activeFilters);
      setTasks(response.data || []);
      setStats(response.meta?.stats || EMPTY_STATS);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchTasks(filters);
    }, 180);

    return () => clearTimeout(timer);
  }, [filters, fetchTasks]);

  const updateFilter = useCallback((patch: Partial<TaskFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const createTask = useCallback(
    async (payload: CreateTaskPayload): Promise<Task> => {
      const response = await taskApi.create(payload);
      await fetchTasks(filters);
      showNotice("success", "Task created successfully.");
      return response.data;
    },
    [fetchTasks, filters, showNotice]
  );

  const updateTask = useCallback(
    async (
      id: number,
      payload: UpdateTaskPayload,
      successMessage = "Task updated successfully."
    ): Promise<Task> => {
      const response = await taskApi.update(id, payload);
      await fetchTasks(filters);
      showNotice("success", successMessage);
      return response.data;
    },
    [fetchTasks, filters, showNotice]
  );

  const deleteTask = useCallback(
    async (id: number): Promise<void> => {
      await taskApi.remove(id);
      await fetchTasks(filters);
      showNotice("success", "Task deleted successfully.");
    },
    [fetchTasks, filters, showNotice]
  );

  const hasActiveFilters = Boolean(
    filters.search.trim() || filters.status || filters.priority
  );

  return {
    tasks,
    stats,
    filters,
    loading,
    error,
    notice,
    hasActiveFilters,
    updateFilter,
    resetFilters,
    createTask,
    updateTask,
    deleteTask,
    showNotice,
    clearNotice,
    retry: () => void fetchTasks(filters),
  };
}
