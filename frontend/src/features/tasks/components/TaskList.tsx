import { EmptyState } from "../../../components/ui/EmptyState";
import type { Task, TaskStatus } from "../types";
import { TaskCard } from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  error: string;
  hasActiveFilters: boolean;
  onRetry: () => void;
  onClearFilters: () => void;
  onCreateNew: () => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onCycleStatus: (task: Task, nextStatus: TaskStatus) => void;
}

export function TaskList({
  tasks,
  loading,
  error,
  hasActiveFilters,
  onRetry,
  onClearFilters,
  onCreateNew,
  onEdit,
  onDelete,
  onCycleStatus,
}: TaskListProps) {
  if (loading && tasks.length === 0) {
    return (
      <div className="state-box">
        <div className="spinner" aria-hidden="true" />
        <p>Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-box state-box--error" role="alert">
        <h3>Could not load tasks</h3>
        <p>{error}</p>
        <button type="button" className="btn btn--secondary" onClick={onRetry}>
          Try Again
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    if (hasActiveFilters) {
      return (
        <EmptyState
          title="No matching tasks"
          description="No tasks matched your current search or filters. Try adjusting or clearing them."
          actionLabel="Clear Filters"
          onAction={onClearFilters}
        />
      );
    }

    return (
      <EmptyState
        title="No tasks yet"
        description="Create your first task to start tracking work in PostgreSQL."
        actionLabel="+ Create First Task"
        onAction={onCreateNew}
      />
    );
  }

  return (
    <section className={`task-grid ${loading ? "task-grid--refreshing" : ""}`}>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onCycleStatus={onCycleStatus}
        />
      ))}
    </section>
  );
}
