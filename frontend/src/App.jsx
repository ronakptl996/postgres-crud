import { useEffect, useState } from "react";
import { Header } from "./components/layout/Header";
import { ConfirmModal } from "./components/ui/ConfirmModal";
import { TaskFilters } from "./features/tasks/components/TaskFilters";
import { TaskForm } from "./features/tasks/components/TaskForm";
import { TaskList } from "./features/tasks/components/TaskList";
import { TaskStats } from "./features/tasks/components/TaskStats";
import { useTasks } from "./features/tasks/hooks/useTasks";

export default function App() {
  const {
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
    retry,
  } = useTasks();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(clearNotice, 3500);
    return () => clearTimeout(timer);
  }, [notice, clearNotice]);

  const handleOpenCreate = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleFormSubmit = async (payload) => {
    if (editingTask) {
      await updateTask(editingTask.id, payload);
    } else {
      await createTask(payload);
    }
  };

  const handleCycleStatus = async (task, nextStatus) => {
    try {
      await updateTask(task.id, { status: nextStatus }, "Task status updated.");
    } catch (err) {
      showNotice("error", err.message || "Failed to update task status.");
    }
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    setIsDeleting(true);
    try {
      await deleteTask(taskToDelete.id);
      setTaskToDelete(null);
    } catch (err) {
      showNotice("error", err.message || "Failed to delete task.");
      setTaskToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="app-shell">
      <Header onNewTask={handleOpenCreate} />

      <main className="container main-content">
        {notice && (
          <div className={`alert alert--${notice.type} notice-banner`} role="status">
            <span>{notice.message}</span>
            <button
              type="button"
              className="alert__close"
              onClick={clearNotice}
              aria-label="Dismiss notification"
            >
              &times;
            </button>
          </div>
        )}

        <TaskStats stats={stats} />

        <TaskFilters
          filters={filters}
          hasActiveFilters={hasActiveFilters}
          onChange={updateFilter}
          onReset={resetFilters}
        />

        <TaskList
          tasks={tasks}
          loading={loading}
          error={error}
          hasActiveFilters={hasActiveFilters}
          onRetry={retry}
          onClearFilters={resetFilters}
          onCreateNew={handleOpenCreate}
          onEdit={handleOpenEdit}
          onDelete={setTaskToDelete}
          onCycleStatus={handleCycleStatus}
        />
      </main>

      <TaskForm
        isOpen={isFormOpen}
        task={editingTask}
        onSubmit={handleFormSubmit}
        onClose={handleCloseForm}
      />

      <ConfirmModal
        isOpen={Boolean(taskToDelete)}
        title="Delete Task"
        message={
          taskToDelete
            ? `Are you sure you want to permanently delete "${taskToDelete.title}"?`
            : ""
        }
        isBusy={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
}
