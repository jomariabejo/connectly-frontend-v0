"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MetricCard } from "@/components/admin/MetricCard";
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";
import { ApiError } from "@/lib/api";
import { fetchDashboardOverview } from "@/lib/admin-api";
import {
  PRODUCT_LABELS,
  PRODUCT_ROUTES,
  type AdminDashboard,
  type ProductCode,
} from "@/types/platform";

const METRIC_LABELS: Record<string, string> = {
  totalOrders: "Total orders",
  pendingOrders: "Pending orders",
  inventoryItems: "Inventory SKUs",
  crmCustomers: "CRM customers",
  totalTickets: "Total tickets",
  openTickets: "Open tickets",
  schedules: "Scheduled shifts",
  pendingLeave: "Pending leave",
  payrollEmployees: "Payroll employees",
  payrollRuns: "Payroll runs",
};

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminDashboard | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardOverview()
      .then(setData)
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : "Failed to load dashboard")
      );
  }, []);

  if (error) {
    return (
      <p className="text-sm text-red-600" role="alert">
        {error}
      </p>
    );
  }

  if (!data) {
    return <p className="text-sm text-zd-muted">Loading dashboard…</p>;
  }

  return (
    <div>
      <DashboardPageHeader
        title={data.tenantName}
        description="Business admin dashboard — metrics from your subscribed products."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(data.metrics).map(([key, value]) => (
          <MetricCard
            key={key}
            label={METRIC_LABELS[key] ?? key}
            value={value}
          />
        ))}
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-bold text-zd-teal-dark">Your products</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.subscribedProducts.map((code: ProductCode) => (
            <Link
              key={code}
              href={PRODUCT_ROUTES[code]}
              className="rounded-lg border border-zd-border bg-zd-mint/30 px-4 py-4 font-bold text-zd-teal-dark hover:border-zd-teal"
            >
              {PRODUCT_LABELS[code]}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
