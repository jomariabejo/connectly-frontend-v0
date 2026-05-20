"use client";

import { useEffect, useState } from "react";
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ApiError, apiRequest } from "@/lib/api";

interface TicketRow {
  id: number;
  subject: string;
  status: string;
  priority: string;
}

interface TicketsPage {
  content: TicketRow[];
}

export default function CustomerTicketsPage() {
  const [tickets, setTickets] = useState<TicketRow[]>([]);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function load() {
    apiRequest<TicketsPage>("/v1/tickets?page=0&size=20")
      .then((res) => setTickets(res.content ?? []))
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : "Failed to load tickets")
      );
  }

  useEffect(() => {
    load();
  }, []);

  async function submitTicket(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await apiRequest("/v1/tickets", {
        method: "POST",
        body: JSON.stringify({ subject, description, priority: "MEDIUM" }),
      });
      setSubject("");
      setDescription("");
      load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not create ticket");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <DashboardPageHeader
        title="Support tickets"
        description="Submit and track support requests."
      />
      <form
        onSubmit={submitTicket}
        className="mb-8 max-w-lg rounded-lg border border-zd-border bg-zd-gray/30 p-4"
      >
        <h2 className="mb-3 text-sm font-bold text-zd-teal-dark">New ticket</h2>
        <div className="flex flex-col gap-3">
          <Input
            label="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
          <label className="flex flex-col gap-1 text-sm font-bold text-zd-teal-dark">
            Description
            <textarea
              className="min-h-[80px] rounded border border-zd-border px-3 py-2 text-sm"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </label>
          <Button type="submit" variant="secondary" disabled={submitting}>
            {submitting ? "Submitting…" : "Submit ticket"}
          </Button>
        </div>
      </form>
      {error ? (
        <p className="mb-4 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      <ul className="divide-y divide-zd-border rounded-lg border border-zd-border">
        {tickets.map((t) => (
          <li key={t.id} className="px-4 py-3">
            <p className="font-bold text-zd-teal-dark">{t.subject}</p>
            <p className="text-xs text-zd-muted">
              #{t.id} · {t.status} · {t.priority}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
