"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { CUSTOMER_FOOTER, CUSTOMER_NAV } from "@/config/dashboard-nav";
import { getAuthToken } from "@/lib/auth";
import { getActiveTenant } from "@/lib/dashboard-auth";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const tenant = getActiveTenant();

  useEffect(() => {
    if (!getAuthToken()) {
      router.replace("/login?redirect=/customer");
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
      portal="customer"
      orgName={tenant?.name ?? "Your account"}
      navSections={CUSTOMER_NAV}
      footerLinks={CUSTOMER_FOOTER}
    >
      {children}
    </DashboardShell>
  );
}
