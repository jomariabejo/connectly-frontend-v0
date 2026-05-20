"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";
import { MetricGrid } from "@/components/dashboard/MetricGrid";
import { ApiError, apiRequest } from "@/lib/api";

interface OrderListResponse {
  data?: { id: number; status: string; totalAmount: number }[];
  pagination?: { totalElements: number };
}

export default function CustomerOverviewPage() {
  const [orderCount, setOrderCount] = useState<number | string>("—");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<OrderListResponse>("/v1/orders?page=0&size=1")
      .then((res) => setOrderCount(res.pagination?.totalElements ?? 0))
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : "Could not load orders")
      );
  }, []);

  return (
    <div>
      <DashboardPageHeader
        title="Welcome back"
        description="Track orders, open support tickets, and manage your profile with the business you buy from."
      />
      {error ? (
        <p className="mb-4 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      <MetricGrid
        metrics={[
          { label: "Your orders", value: orderCount },
          { label: "Open tickets", value: "—" },
          { label: "Account status", value: "Active" },
        ]}
      />
      <section className="mt-10 grid gap-3 sm:grid-cols-2">
        <Link
          href="/customer/orders"
          className="rounded-lg border border-zd-border bg-zd-mint/30 px-4 py-4 font-bold text-zd-teal-dark hover:border-zd-teal"
        >
          View order history
        </Link>
        <Link
          href="/customer/tickets"
          className="rounded-lg border border-zd-border bg-zd-light-cyan/40 px-4 py-4 font-bold text-zd-teal-dark hover:border-zd-teal"
        >
          Get support
        </Link>
      </section>
    </div>
  );
}
