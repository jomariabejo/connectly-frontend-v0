"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PORTAL_META, type PortalKind } from "@/config/dashboard-nav";
import { getAuthToken } from "@/lib/auth";

const PORTALS: PortalKind[] = [
  "super-admin",
  "admin",
  "customer",
  "employee",
];

export default function PortalsHubPage() {
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    setAuthed(!!getAuthToken());
  }, []);

  return (
    <main className="min-h-screen bg-zd-gray px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-bold text-zd-teal-dark">Connectly portals</h1>
        <p className="mt-2 text-sm text-zd-muted">
          Choose the dashboard for your role. Layout follows the Zendesk Admin
          Center pattern (sidebar, search bar, metric cards).
        </p>
        {!authed ? (
          <p className="mt-4 text-sm">
            <Link href="/login" className="font-bold text-zd-teal underline">
              Sign in
            </Link>{" "}
            to access dashboards.
          </p>
        ) : null}
        <ul className="mt-8 flex flex-col gap-3">
          {PORTALS.map((p) => {
            const meta = PORTAL_META[p];
            return (
              <li key={p}>
                <Link
                  href={
                    p === "admin" && authed
                      ? "/admin/select-tenant"
                      : meta.basePath
                  }
                  className="block rounded-lg border border-zd-border bg-white px-5 py-4 shadow-sm hover:border-zd-teal"
                >
                  <span className="font-bold text-zd-teal-dark">{meta.label}</span>
                  <span className="mt-1 block text-sm text-zd-muted">
                    {meta.tagline}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
