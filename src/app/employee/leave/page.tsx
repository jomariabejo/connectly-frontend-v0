"use client";

import { useState } from "react";
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ApiError, apiRequest } from "@/lib/api";

export default function EmployeeLeavePage() {
  const [leaveType, setLeaveType] = useState("Vacation");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await apiRequest("/v1/workforce/leave", {
        method: "POST",
        body: JSON.stringify({
          leaveType,
          startDate,
          endDate,
          reason,
        }),
      });
      setMessage("Leave request submitted.");
    } catch (err) {
      setMessage(err instanceof ApiError ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <DashboardPageHeader
        title="Leave requests"
        description="Request time off for approval by your manager."
      />
      <form
        onSubmit={submit}
        className="max-w-md rounded-lg border border-zd-border bg-zd-gray/30 p-4"
      >
        <div className="flex flex-col gap-3">
          <Input
            label="Leave type"
            value={leaveType}
            onChange={(e) => setLeaveType(e.target.value)}
            required
          />
          <Input
            label="Start date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
          <Input
            label="End date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
          <label className="flex flex-col gap-1 text-sm font-bold text-zd-teal-dark">
            Reason
            <textarea
              className="min-h-[60px] rounded border border-zd-border px-3 py-2 text-sm"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </label>
          <Button type="submit" variant="secondary" disabled={loading}>
            Submit request
          </Button>
          {message ? (
            <p className="text-sm text-zd-teal-dark" role="status">
              {message}
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
