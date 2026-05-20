"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { SUPER_ADMIN_FOOTER, SUPER_ADMIN_NAV } from "@/config/dashboard-nav";
import { getAuthToken } from "@/lib/auth";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!getAuthToken()) {
      router.replace("/login?redirect=/super-admin");
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-zd-muted">
        Loading platform…
      </div>
    );
  }

  return (
    <DashboardShell
      portal="super-admin"
      orgName="Connectly Platform"
      navSections={SUPER_ADMIN_NAV}
      footerLinks={SUPER_ADMIN_FOOTER}
    >
      {children}
    </DashboardShell>
  );
}
