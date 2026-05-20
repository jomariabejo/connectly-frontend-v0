"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Roboto } from "next/font/google";
import { AdminProductBar } from "@/components/dashboard/AdminProductBar";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { LeftNavHamburger } from "@/components/dashboard/LeftNavHamburger";
import { ADMIN_PRODUCT_BAR } from "@/config/admin-product-bar";
import type { DashboardNavItem, DashboardNavSection, PortalKind } from "@/config/dashboard-nav";
import { PORTAL_META } from "@/config/dashboard-nav";
import { PRODUCT_ROUTES, type ProductCode } from "@/types/platform";

const roboto = Roboto({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

const LEFT_NAV_ID = "dashboard-left-nav";

interface DashboardShellProps {
  portal: PortalKind;
  orgName?: string;
  navSections: DashboardNavSection[];
  footerLinks?: DashboardNavItem[];
  subscribedProducts?: ProductCode[];
  children: React.ReactNode;
}

function buildAdminProductBarItems(subscribedProducts: ProductCode[] | undefined) {
  const productHrefs = new Set(
    (subscribedProducts ?? []).map((code) => PRODUCT_ROUTES[code])
  );
  const productItems = ADMIN_PRODUCT_BAR.filter(
    (item) =>
      item.href === "/admin" ||
      item.href === "/admin/team/invites" ||
      productHrefs.has(item.href)
  );
  if (productItems.some((i) => i.href === "/admin")) {
    return productItems;
  }
  return [...productItems, { href: "/admin", label: "Admin Center" }];
}

/** Zendesk Admin Center shell: hamburger left nav, product bar, main content. */
export function DashboardShell({
  portal,
  orgName,
  navSections,
  footerLinks = [],
  subscribedProducts,
  children,
}: DashboardShellProps) {
  const meta = PORTAL_META[portal];
  const showAdminProductBar = portal === "admin";
  const adminBarItems = showAdminProductBar
    ? buildAdminProductBarItems(subscribedProducts)
    : [];

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [railHidden, setRailHidden] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = globalThis.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const navOpen = isDesktop ? !railHidden : mobileNavOpen;

  useEffect(() => {
    if (!mobileNavOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileNavOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileNavOpen]);

  function toggleNav() {
    if (isDesktop) {
      setRailHidden((h) => !h);
      setMobileNavOpen(false);
    } else {
      setMobileNavOpen((o) => !o);
    }
  }

  function closeMobileNav() {
    setMobileNavOpen(false);
  }

  return (
    <div className={`flex min-h-screen flex-col bg-zd-gray ${roboto.className}`}>
      <header className="relative z-[70] flex h-14 shrink-0 items-center gap-3 border-b border-zd-border bg-zd-teal-dark px-3 text-white sm:gap-4 sm:px-4">
        <LeftNavHamburger
          open={navOpen}
          onToggle={toggleNav}
          controlsId={LEFT_NAV_ID}
        />
        <Link
          href={meta.basePath}
          className="shrink-0 text-sm font-bold tracking-tight"
        >
          Connectly
        </Link>
        <span className="hidden text-xs text-zd-light-cyan sm:inline">
          {meta.tagline}
        </span>
        {orgName ? (
          <span className="hidden truncate text-xs text-zd-light-cyan md:inline md:max-w-[12rem]">
            {orgName}
          </span>
        ) : null}
        <div className="ml-auto flex max-w-md flex-1 justify-end">
          <label className="sr-only" htmlFor="dashboard-search">
            Search
          </label>
          <input
            id="dashboard-search"
            type="search"
            placeholder={`Search ${meta.label}…`}
            className="w-full max-w-xs rounded border-0 bg-white/10 px-3 py-1.5 text-sm text-white placeholder:text-zd-light-cyan focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-zd-cyan"
          />
        </div>
      </header>

      {showAdminProductBar ? <AdminProductBar items={adminBarItems} /> : null}

      <div className="relative flex flex-1 overflow-hidden">
        <DashboardSidebar
          id={LEFT_NAV_ID}
          basePath={meta.basePath}
          navSections={navSections}
          footerLinks={footerLinks}
          mobileOpen={mobileNavOpen}
          hidden={railHidden}
          onNavigate={closeMobileNav}
        />

        <main className="min-w-0 flex-1 overflow-auto bg-white p-6 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
