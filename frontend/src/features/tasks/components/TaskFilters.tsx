import type { ChangeEvent } from "react";
import { PRIORITY_OPTIONS, SORT_OPTIONS, STATUS_OPTIONS } from "../constants";
import type {
  SortOrder,
  TaskFilters as TaskFiltersData,
  TaskPriority,
  TaskSortBy,
  TaskStatus,
} from "../types";

interface TaskFiltersProps {
  filters: TaskFiltersData;
  hasActiveFilters: boolean;
  onChange: (patch: Partial<TaskFiltersData>) => void;
  onReset: () => void;
}

export function TaskFilters({
  filters,
  hasActiveFilters,
  onChange,
  onReset,
}: TaskFiltersProps) {
  const sortValue = `${filters.sortBy}:${filters.sortOrder}`;

  const handleSortChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const [sortBy, sortOrder] = event.target.value.split(":") as [TaskSortBy, SortOrder];
    onChange({ sortBy, sortOrder });
  };

  return (
    <section className="filters-bar" aria-label="Filter tasks">
      <div className="filters-bar__search">
        <input
          type="search"
          className="input"
          placeholder="Search tasks by title or description..."
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          aria-label="Search tasks"
        />
      </div>

      <div className="filters-bar__controls">
        <select
          className="select"
          value={filters.status}
          onChange={(event) =>
            onChange({ status: event.target.value as "" | TaskStatus })
          }
          aria-label="Filter by status"
        >
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          className="select"
          value={filters.priority}
          onChange={(event) =>
            onChange({ priority: event.target.value as "" | TaskPriority })
          }
          aria-label="Filter by priority"
        >
          <option value="">All priorities</option>
          {PRIORITY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          className="select"
          value={sortValue}
          onChange={handleSortChange}
          aria-label="Sort tasks"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button type="button" className="btn btn--ghost" onClick={onReset}>
            Clear
          </button>
        )}
      </div>
    </section>
  );
}
