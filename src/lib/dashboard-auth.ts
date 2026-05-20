import { getAuthToken } from "@/lib/auth";
import { getTenantId, getTenants } from "@/lib/tenant";
import type { TenantSummary } from "@/types/platform";

export function requireAuthRedirect(loginPath = "/login"): boolean {
  return !!getAuthToken();
}

export function getActiveTenant(): TenantSummary | null {
  const tenantId = getTenantId();
  if (tenantId == null) return null;
  return getTenants().find((t) => t.id === tenantId) ?? null;
}
