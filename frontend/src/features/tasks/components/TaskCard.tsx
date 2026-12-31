import { Badge } from "../../../components/ui/Badge";
import { NEXT_STATUS, PRIORITY_MAP, STATUS_MAP } from "../constants";
import type { Task, TaskStatus } from "../types";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onCycleStatus: (task: Task, nextStatus: TaskStatus) => void;
}

function formatDate(dateString: string | null): string | null {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function TaskCard({ task, onEdit, onDelete, onCycleStatus }: TaskCardProps) {
  const statusMeta = STATUS_MAP[task.status] ?? {
    label: task.status,
    variant: "neutral" as const,
  };
  const priorityMeta = PRIORITY_MAP[task.priority] ?? {
    label: task.priority,
    variant: "neutral" as const,
  };
  const nextStatus = NEXT_STATUS[task.status] ?? "PENDING";
  const nextStatusLabel = STATUS_MAP[nextStatus]?.label ?? nextStatus;
  const dueDateLabel = formatDate(task.dueDate);

  const isOverdue = Boolean(
    task.dueDate &&
      task.status !== "COMPLETED" &&
      new Date(task.dueDate).setHours(23, 59, 59, 999) < Date.now()
  );

  return (
    <article
      className={`task-card ${task.status === "COMPLETED" ? "task-card--completed" : ""}`}
    >
      <div className="task-card__top">
        <div className="task-card__badges">
          <Badge label={statusMeta.label} variant={statusMeta.variant} />
          <Badge label={`${priorityMeta.label} Priority`} variant={priorityMeta.variant} />
        </div>
        <span className="task-card__id">#{task.id}</span>
      </div>

      <h3 className="task-card__title">{task.title}</h3>

      {task.description ? (
        <p className="task-card__description">{task.description}</p>
      ) : (
        <p className="task-card__description task-card__description--muted">
          No description provided.
        </p>
      )}

      <div className="task-card__meta">
        {dueDateLabel ? (
          <span className={isOverdue ? "task-card__due task-card__due--overdue" : "task-card__due"}>
            Due {dueDateLabel}
            {isOverdue ? " (Overdue)" : ""}
          </span>
        ) : (
          <span className="task-card__due">No due date</span>
        )}
      </div>

      <div className="task-card__actions">
        <button
          type="button"
          className="btn btn--sm btn--ghost"
          onClick={() => onCycleStatus(task, nextStatus)}
          title={`Move task to ${nextStatusLabel}`}
        >
          Mark {nextStatusLabel}
        </button>
        <div className="task-card__actions-right">
          <button
            type="button"
            className="btn btn--sm btn--secondary"
            onClick={() => onEdit(task)}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn btn--sm btn--danger-outline"
            onClick={() => onDelete(task)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
