import Link from "next/link";
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";
import { MetricGrid } from "@/components/dashboard/MetricGrid";

/** Platform-wide metrics (UI placeholder until super-admin API ships). */
const PLATFORM_METRICS = [
  { label: "Active organizations", value: 12 },
  { label: "Total users", value: 248 },
  { label: "Active subscriptions", value: 34 },
  { label: "Products enabled", value: 6 },
];

export default function SuperAdminOverviewPage() {
  return (
    <div>
      <DashboardPageHeader
        title="Platform overview"
        description="Manage tenants, product subscriptions, and platform-wide health. Super Admin sees all organizations on Connectly."
      />
      <MetricGrid metrics={PLATFORM_METRICS} />
      <section className="mt-10">
        <h2 className="mb-4 text-lg font-bold text-zd-teal-dark">Quick actions</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/super-admin/tenants"
            className="rounded-lg border border-zd-border bg-zd-mint/30 px-4 py-4 font-bold text-zd-teal-dark hover:border-zd-teal"
          >
            Organizations
          </Link>
          <Link
            href="/super-admin/subscriptions"
            className="rounded-lg border border-zd-border bg-zd-light-cyan/40 px-4 py-4 font-bold text-zd-teal-dark hover:border-zd-teal"
          >
            Subscriptions
          </Link>
          <Link
            href="/super-admin/products"
            className="rounded-lg border border-zd-border bg-zd-peach/40 px-4 py-4 font-bold text-zd-teal-dark hover:border-zd-teal"
          >
            Product catalog
          </Link>
        </div>
      </section>
    </div>
  );
}
