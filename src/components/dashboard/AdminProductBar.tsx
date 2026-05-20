"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AdminProductBarItem } from "@/config/admin-product-bar";

interface AdminProductBarProps {
  items: AdminProductBarItem[];
}

/**
 * Horizontal product switcher matching Zendesk Admin Center (Figma 33:19).
 */
export function AdminProductBar({ items }: AdminProductBarProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Admin products"
      className="flex h-11 shrink-0 items-stretch gap-0 overflow-x-auto border-b border-zd-border bg-white px-2 sm:px-4"
    >
      <Link
        href="/admin/orders"
        className="flex shrink-0 items-center gap-1 px-3 text-sm font-bold text-zd-teal-dark hover:bg-zd-light-cyan/60"
        title="Create"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded border border-zd-border text-lg leading-none">
          +
        </span>
        <span className="hidden sm:inline">Add</span>
      </Link>
      {items.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/admin" && pathname.startsWith(item.href + "/")) ||
          (item.href === "/admin" && pathname === "/admin");
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex shrink-0 items-center gap-1.5 border-b-2 px-3 text-sm font-bold transition-colors ${
              active
                ? "border-zd-teal text-zd-teal-dark"
                : "border-transparent text-zd-muted hover:border-zd-border hover:text-zd-teal-dark"
            }`}
          >
            {item.label}
            {item.badge != null ? (
              <span className="rounded-full bg-zd-teal/15 px-1.5 py-0.5 text-xs font-bold text-zd-teal">
                {item.badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
