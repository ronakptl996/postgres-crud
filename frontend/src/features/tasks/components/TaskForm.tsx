import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";
import { ApiClientError } from "../../../api/apiClient";
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from "../constants";
import type { CreateTaskPayload, Task, TaskPriority, TaskStatus } from "../types";

interface TaskFormState {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
}

interface TaskFormProps {
  isOpen: boolean;
  task: Task | null;
  onSubmit: (payload: CreateTaskPayload) => Promise<void>;
  onClose: () => void;
}

const INITIAL_FORM: TaskFormState = {
  title: "",
  description: "",
  status: "PENDING",
  priority: "MEDIUM",
  dueDate: "",
};

function toDateInputValue(dateString: string | null): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

export function TaskForm({ isOpen, task, onSubmit, onClose }: TaskFormProps) {
  const [form, setForm] = useState<TaskFormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const isEditing = Boolean(task);

  useEffect(() => {
    if (!isOpen) return;

    if (task) {
      setForm({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "PENDING",
        priority: task.priority || "MEDIUM",
        dueDate: toDateInputValue(task.dueDate),
      });
    } else {
      setForm(INITIAL_FORM);
    }

    setFormError("");
    setFieldErrors({});
  }, [isOpen, task]);

  if (!isOpen) return null;

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    setFieldErrors({});

    const trimmedTitle = form.title.trim();
    if (trimmedTitle.length < 2) {
      setFieldErrors({ title: "Title must be at least 2 characters." });
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        title: trimmedTitle,
        description: form.description.trim() || null,
        status: form.status,
        priority: form.priority,
        dueDate: form.dueDate || null,
      });
      onClose();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to save task.");
      if (err instanceof ApiClientError && Array.isArray(err.errors)) {
        const nextFieldErrors: Record<string, string> = {};
        for (const item of err.errors) {
          if (item.field) {
            nextFieldErrors[item.field] = item.message;
          }
        }
        setFieldErrors(nextFieldErrors);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="task-form-title">
      <div className="modal">
        <div className="modal__header">
          <h2 id="task-form-title">{isEditing ? "Edit Task" : "Create New Task"}</h2>
          <button
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="Close modal"
            disabled={submitting}
          >
            &times;
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit} noValidate>
          {formError && (
            <div className="alert alert--error" role="alert">
              {formError}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="task-title">
              Title <span className="required">*</span>
            </label>
            <input
              id="task-title"
              name="title"
              type="text"
              className={`input ${fieldErrors.title ? "input--error" : ""}`}
              placeholder="e.g. Implement user authentication"
              value={form.title}
              onChange={handleChange}
              maxLength={150}
              autoFocus
            />
            {fieldErrors.title && <span className="field-error">{fieldErrors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="task-description">Description</label>
            <textarea
              id="task-description"
              name="description"
              className="textarea"
              rows={3}
              placeholder="Add helpful details or acceptance criteria..."
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="task-status">Status</label>
              <select
                id="task-status"
                name="status"
                className="select"
                value={form.status}
                onChange={handleChange}
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="task-priority">Priority</label>
              <select
                id="task-priority"
                name="priority"
                className="select"
                value={form.priority}
                onChange={handleChange}
              >
                {PRIORITY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="task-due-date">Due Date</label>
            <input
              id="task-due-date"
              name="dueDate"
              type="date"
              className={`input ${fieldErrors.dueDate ? "input--error" : ""}`}
              value={form.dueDate}
              onChange={handleChange}
            />
            {fieldErrors.dueDate && <span className="field-error">{fieldErrors.dueDate}</span>}
          </div>

          <div className="modal__actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn--primary" disabled={submitting}>
              {submitting
                ? isEditing
                  ? "Saving..."
                  : "Creating..."
                : isEditing
                  ? "Save Changes"
                  : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
