import { MetricCard } from "@/components/admin/MetricCard";

interface MetricGridProps {
  metrics: { label: string; value: number | string }[];
}

export function MetricGrid({ metrics }: MetricGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {metrics.map((m) => (
        <MetricCard key={m.label} label={m.label} value={m.value} />
      ))}
    </div>
  );
}
