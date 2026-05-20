"use client";

import { useState } from "react";
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";
import { Button } from "@/components/ui/Button";
import { ApiError, apiRequest } from "@/lib/api";

interface TimeEntry {
  id: number;
  clockIn: string;
  clockOut?: string;
}

export default function EmployeeTimePage() {
  const [last, setLast] = useState<TimeEntry | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function clockIn() {
    setLoading(true);
    setMessage(null);
    try {
      const res = await apiRequest<TimeEntry>("/v1/workforce/time/clock-in", {
        method: "POST",
      });
      setLast(res);
      setMessage("Clocked in successfully.");
    } catch (err) {
      setMessage(err instanceof ApiError ? err.message : "Clock-in failed");
    } finally {
      setLoading(false);
    }
  }

  async function clockOut() {
    setLoading(true);
    setMessage(null);
    try {
      const res = await apiRequest<TimeEntry>("/v1/workforce/time/clock-out", {
        method: "POST",
      });
      setLast(res);
      setMessage("Clocked out successfully.");
    } catch (err) {
      setMessage(err instanceof ApiError ? err.message : "Clock-out failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <DashboardPageHeader
        title="Time clock"
        description="Record your work hours for payroll and attendance."
      />
      <div className="flex max-w-md flex-col gap-3 rounded-lg border border-zd-border bg-zd-gray/30 p-6">
        <Button
          type="button"
          variant="secondary"
          disabled={loading}
          onClick={clockIn}
        >
          Clock in
        </Button>
        <Button type="button" variant="secondary" disabled={loading} onClick={clockOut}>
          Clock out
        </Button>
        {message ? (
          <p className="text-sm text-zd-teal-dark" role="status">
            {message}
          </p>
        ) : null}
        {last ? (
          <p className="text-xs text-zd-muted">
            Last entry: {last.clockIn}
            {last.clockOut ? ` → ${last.clockOut}` : " (open)"}
          </p>
        ) : null}
      </div>
    </div>
  );
}
