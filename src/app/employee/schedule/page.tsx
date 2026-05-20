"use client";

import { useEffect, useState } from "react";
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";
import { ApiError, apiRequest } from "@/lib/api";

interface ScheduleDto {
  id: number;
  scheduledDate: string;
  shiftName?: string;
  notes?: string;
}

export default function EmployeeSchedulePage() {
  const [items, setItems] = useState<ScheduleDto[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const from = new Date();
    const to = new Date();
    to.setDate(to.getDate() + 14);
    const fromStr = from.toISOString().slice(0, 10);
    const toStr = to.toISOString().slice(0, 10);
    apiRequest<ScheduleDto[]>(
      `/v1/workforce/schedules?from=${fromStr}&to=${toStr}`
    )
      .then(setItems)
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : "Failed to load schedule")
      );
  }, []);

  return (
    <div>
      <DashboardPageHeader
        title="My schedule"
        description="Upcoming shifts for the next two weeks."
      />
      {error ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : items.length === 0 ? (
        <p className="text-sm text-zd-muted">No shifts scheduled.</p>
      ) : (
        <ul className="divide-y divide-zd-border rounded-lg border border-zd-border">
          {items.map((s) => (
            <li key={s.id} className="px-4 py-3">
              <p className="font-bold text-zd-teal-dark">{s.scheduledDate}</p>
              <p className="text-sm text-zd-muted">
                {s.shiftName ?? "Shift"} {s.notes ? `· ${s.notes}` : ""}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
