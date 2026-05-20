"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { EMPLOYEE_FOOTER, EMPLOYEE_NAV } from "@/config/dashboard-nav";
import { getAuthToken } from "@/lib/auth";
import { getActiveTenant } from "@/lib/dashboard-auth";

export default function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const tenant = getActiveTenant();

  useEffect(() => {
    if (!getAuthToken()) {
      router.replace("/login?redirect=/employee");
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-zd-muted">
        Loading portal…
      </div>
    );
  }

  return (
    <DashboardShell
      portal="employee"
      orgName={tenant?.name ?? "Your workplace"}
      navSections={EMPLOYEE_NAV}
      footerLinks={EMPLOYEE_FOOTER}
    >
      {children}
    </DashboardShell>
  );
}
