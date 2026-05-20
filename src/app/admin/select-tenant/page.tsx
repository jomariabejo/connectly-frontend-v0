"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { getAuthToken } from "@/lib/auth";
import { getTenants, setTenantId } from "@/lib/tenant";
import type { TenantSummary } from "@/types/platform";

export default function SelectTenantPage() {
  const router = useRouter();
  const [tenants, setTenants] = useState<TenantSummary[]>([]);

  useEffect(() => {
    if (!getAuthToken()) {
      router.replace("/login");
      return;
    }
    const list = getTenants();
    if (list.length === 0) {
      router.replace("/admin/setup");
      return;
    }
    if (list.length === 1) {
      setTenantId(list[0].id);
      router.replace("/admin");
      return;
    }
    setTenants(list);
  }, [router]);

  function select(id: number) {
    setTenantId(id);
    router.replace("/admin");
  }

  if (tenants.length === 0) {
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <p className="text-sm text-zd-muted">Loading organizations…</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg py-16">
      <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark">
        Select organization
      </h1>
      <p className="mb-8 text-sm text-zd-muted">
        Choose which business workspace to open.
      </p>
      <ul className="flex flex-col gap-3">
        {tenants.map((t) => (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => select(t.id)}
              className="w-full rounded-lg border border-zd-border bg-white px-4 py-4 text-left shadow-sm hover:border-zd-teal"
            >
              <span className="block font-bold text-zd-teal-dark">{t.name}</span>
              <span className="mt-1 block text-xs text-zd-muted">
                {t.slug} · {t.role}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Button
        variant="secondary"
        className="mt-8 w-full"
        onClick={() => router.push("/login")}
      >
        Sign out
      </Button>
    </div>
  );
}
