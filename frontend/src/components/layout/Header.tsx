interface HeaderProps {
  onNewTask: () => void;
}

export function Header({ onNewTask }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="container app-header__inner">
        <div>
          <h1 className="app-header__title">TaskFlow</h1>
          <p className="app-header__subtitle">
            Modular React &bull; Node.js &bull; PostgreSQL &bull; Prisma CRUD
          </p>
        </div>
        <button type="button" className="btn btn--primary" onClick={onNewTask}>
          + New Task
        </button>
      </div>
    </header>
  );
}
