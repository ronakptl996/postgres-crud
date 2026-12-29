import { useCallback, useEffect, useState } from "react";
import { taskApi } from "../../../api/taskApi";
import { DEFAULT_FILTERS } from "../constants";

const EMPTY_STATS = {
  total: 0,
  pending: 0,
  inProgress: 0,
  completed: 0,
};

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(EMPTY_STATS);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);

  const showNotice = useCallback((type, message) => {
    setNotice({ type, message });
  }, []);

  const clearNotice = useCallback(() => {
    setNotice(null);
  }, []);

  const fetchTasks = useCallback(async (activeFilters) => {
    setLoading(true);
    setError("");
    try {
      const response = await taskApi.getAll(activeFilters);
      setTasks(response.data || []);
      setStats(response.meta?.stats || EMPTY_STATS);
    } catch (err) {
      setError(err.message || "Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks(filters);
    }, 180);

    return () => clearTimeout(timer);
  }, [filters, fetchTasks]);

  const updateFilter = useCallback((patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const createTask = useCallback(
    async (payload) => {
      const response = await taskApi.create(payload);
      await fetchTasks(filters);
      showNotice("success", "Task created successfully.");
      return response.data;
    },
    [fetchTasks, filters, showNotice]
  );

  const updateTask = useCallback(
    async (id, payload, successMessage = "Task updated successfully.") => {
      const response = await taskApi.update(id, payload);
      await fetchTasks(filters);
      showNotice("success", successMessage);
      return response.data;
    },
    [fetchTasks, filters, showNotice]
  );

  const deleteTask = useCallback(
    async (id) => {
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
    retry: () => fetchTasks(filters),
  };
}
