interface MetricCardProps {
  label: string;
  value: number | string;
}

export function MetricCard({ label, value }: MetricCardProps) {
  return (
    <div className="rounded-lg border border-zd-border bg-white p-5 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-wide text-zd-muted">
        {label}
      </p>
      <p className="mt-2 text-3xl font-bold text-zd-teal-dark">{value}</p>
    </div>
  );
}
