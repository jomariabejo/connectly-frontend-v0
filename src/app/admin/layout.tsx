"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { buildAdminNavSections, ADMIN_FOOTER_LINKS } from "@/lib/admin-nav";
import { getAuthToken } from "@/lib/auth";
import { getActiveTenant } from "@/lib/dashboard-auth";
import { getTenantId } from "@/lib/tenant";
import type { TenantSummary } from "@/types/platform";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [tenant, setTenant] = useState<TenantSummary | null>(null);
  const [ready, setReady] = useState(false);
  const isSelectTenant = pathname === "/admin/select-tenant";
  const isSetup = pathname === "/admin/setup";
  const isMinimalLayout = isSelectTenant || isSetup;

  useEffect(() => {
    if (!getAuthToken()) {
      router.replace("/login?redirect=/admin");
      return;
    }
    if (isMinimalLayout) {
      setReady(true);
      return;
    }
    if (!getTenantId()) {
      router.replace("/admin/setup");
      return;
    }
    setTenant(getActiveTenant());
    setReady(true);
  }, [router, isMinimalLayout]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-zd-muted">
        Loading admin…
      </div>
    );
  }

  if (isMinimalLayout) {
    return <main className="min-h-screen flex-1 bg-zd-gray">{children}</main>;
  }

  return (
    <DashboardShell
      portal="admin"
      orgName={tenant?.name}
      navSections={buildAdminNavSections(tenant)}
      subscribedProducts={tenant?.subscribedProducts}
      footerLinks={ADMIN_FOOTER_LINKS}
    >
      {children}
    </DashboardShell>
  );
}
