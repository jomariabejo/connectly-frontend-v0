interface DashboardPageHeaderProps {
  title: string;
  description?: string;
}

export function DashboardPageHeader({
  title,
  description,
}: DashboardPageHeaderProps) {
  return (
    <header className="mb-8 border-b border-zd-border pb-6">
      <h1 className="text-2xl font-bold text-zd-teal-dark sm:text-3xl">{title}</h1>
      {description ? (
        <p className="mt-2 max-w-2xl text-sm text-zd-muted">{description}</p>
      ) : null}
    </header>
  );
}
