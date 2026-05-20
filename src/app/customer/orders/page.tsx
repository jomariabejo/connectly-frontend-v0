"use client";

import { useEffect, useState } from "react";
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";
import { ApiError, apiRequest } from "@/lib/api";

interface OrderRow {
  id: number;
  status: string;
  totalAmount: number;
  marketplaceSource?: string;
}

interface OrdersResponse {
  data: OrderRow[];
}

export default function CustomerOrdersPage() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest<OrdersResponse>("/v1/orders?page=0&size=20")
      .then((res) => setOrders(res.data ?? []))
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : "Failed to load orders")
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <DashboardPageHeader
        title="My orders"
        description="Orders placed with this organization."
      />
      {loading ? (
        <p className="text-sm text-zd-muted">Loading…</p>
      ) : error ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : orders.length === 0 ? (
        <p className="text-sm text-zd-muted">No orders yet.</p>
      ) : (
        <ul className="divide-y divide-zd-border rounded-lg border border-zd-border">
          {orders.map((o) => (
            <li key={o.id} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="font-bold text-zd-teal-dark">Order #{o.id}</p>
                <p className="text-xs text-zd-muted">
                  {o.marketplaceSource ?? "Direct"} · {o.status}
                </p>
              </div>
              <p className="font-bold text-zd-teal-dark">
                {Number(o.totalAmount).toFixed(2)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
