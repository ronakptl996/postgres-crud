const STAT_ITEMS = [
  { key: "total", label: "Total Tasks", tone: "default" },
  { key: "pending", label: "Pending", tone: "warning" },
  { key: "inProgress", label: "In Progress", tone: "info" },
  { key: "completed", label: "Completed", tone: "success" },
];

export function TaskStats({ stats }) {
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
