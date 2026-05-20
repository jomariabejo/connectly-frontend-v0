"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ApiError, apiRequest } from "@/lib/api";
import type { CreateInviteRequest, InviteResponse } from "@/types/registration";

export default function TeamInvitesPage() {
  const [invites, setInvites] = useState<InviteResponse[]>([]);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"EMPLOYEE" | "CUSTOMER">("EMPLOYEE");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const loadInvites = useCallback(async () => {
    try {
      const list = await apiRequest<InviteResponse[]>("/v1/tenants/invites");
      setInvites(list);
    } catch {
      setInvites([]);
    }
  }, []);

  useEffect(() => {
    loadInvites();
  }, [loadInvites]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const body: CreateInviteRequest = { email: email.trim(), role };
      await apiRequest<InviteResponse>("/v1/tenants/invites", {
        method: "POST",
        body: JSON.stringify(body),
      });
      setEmail("");
      setSuccess("Invitation sent. The recipient will receive an email with a sign-up link.");
      await loadInvites();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to send invitation.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-zd-teal-dark">Team invitations</h1>
      <p className="mt-2 text-sm text-zd-muted">
        Invite customers or employees by email. They complete registration via the link in their inbox.
      </p>

      <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-4 rounded border border-zd-border bg-white p-6">
        <Input
          label="Email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div>
          <label htmlFor="role" className="mb-1 block text-sm font-medium text-zd-teal-dark">
            Role
          </label>
          <select
            id="role"
            name="role"
            className="w-full rounded border border-zd-border px-3 py-2 text-sm"
            value={role}
            onChange={(e) => setRole(e.target.value as "EMPLOYEE" | "CUSTOMER")}
          >
            <option value="EMPLOYEE">Employee</option>
            <option value="CUSTOMER">Customer</option>
          </select>
        </div>
        {error ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}
        {success ? (
          <p className="text-sm text-zd-teal-dark" role="status">
            {success}
          </p>
        ) : null}
        <Button type="submit" variant="secondary" disabled={loading}>
          {loading ? "Sending…" : "Send invitation"}
        </Button>
      </form>

      <section className="mt-10">
        <h2 className="text-lg font-bold text-zd-teal-dark">Pending invitations</h2>
        {invites.length === 0 ? (
          <p className="mt-2 text-sm text-zd-muted">No pending invitations.</p>
        ) : (
          <ul className="mt-4 divide-y divide-zd-border rounded border border-zd-border bg-white">
            {invites.map((inv) => (
              <li key={inv.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
                <span className="font-medium">{inv.email}</span>
                <span className="text-zd-muted">
                  {inv.role} · expires {new Date(inv.expiresAt).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
