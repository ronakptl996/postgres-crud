import type { TaskStats as TaskStatsData } from "../types";

const STAT_ITEMS: { key: keyof TaskStatsData; label: string; tone: string }[] = [
  { key: "total", label: "Total Tasks", tone: "default" },
  { key: "pending", label: "Pending", tone: "warning" },
  { key: "inProgress", label: "In Progress", tone: "info" },
  { key: "completed", label: "Completed", tone: "success" },
];

interface TaskStatsProps {
  stats: TaskStatsData;
}

export function TaskStats({ stats }: TaskStatsProps) {
  return (
    <section className="stats-grid" aria-label="Task summary">
      {STAT_ITEMS.map(({ key, label, tone }) => (
        <div key={key} className={`stat-card stat-card--${tone}`}>
          <span className="stat-card__label">{label}</span>
          <strong className="stat-card__value">{stats[key] ?? 0}</strong>
        </div>
      ))}
    </section>
  );
}
