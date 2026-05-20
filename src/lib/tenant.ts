const TENANT_KEY = "connectly_tenant_id";
const TENANTS_KEY = "connectly_tenants";

import type { TenantSummary } from "@/types/platform";

export function setTenantId(id: number): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TENANT_KEY, String(id));
}

export function getTenantId(): number | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(TENANT_KEY);
  if (!raw) return null;
  const id = Number(raw);
  return Number.isFinite(id) ? id : null;
}

export function clearTenantId(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TENANT_KEY);
  window.localStorage.removeItem(TENANTS_KEY);
}

export function setTenants(tenants: TenantSummary[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TENANTS_KEY, JSON.stringify(tenants));
  if (tenants.length === 1) {
    setTenantId(tenants[0].id);
  }
}

export function getTenants(): TenantSummary[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(TENANTS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as TenantSummary[];
  } catch {
    return [];
  }
}
