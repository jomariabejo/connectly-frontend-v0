"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import type { DashboardNavItem, DashboardNavSection } from "@/config/dashboard-nav";

interface DashboardSidebarProps {
  id: string;
  basePath: string;
  navSections: DashboardNavSection[];
  footerLinks: DashboardNavItem[];
  mobileOpen: boolean;
  hidden: boolean;
  onNavigate?: () => void;
}

function isActive(pathname: string, href: string, basePath: string) {
  return (
    pathname === href ||
    (href !== basePath && pathname.startsWith(href + "/"))
  );
}

function NavTooltip({ label }: { label: string }) {
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2 whitespace-nowrap rounded bg-zd-teal-dark px-2 py-0.5 font-[Roboto,sans-serif] text-[13px] leading-5 text-white shadow-sm opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
    >
      {label}
    </span>
  );
}

function RailLink({
  href,
  label,
  icon: Icon,
  active,
  muted,
  onNavigate,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  active: boolean;
  muted?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={`group relative flex h-[52px] w-full items-center justify-center ${
        active ? "bg-white/30" : ""
      }`}
    >
      <Icon
        className={`h-[26px] w-[26px] shrink-0 text-white ${
          muted ? "opacity-30" : active ? "opacity-100" : "opacity-60"
        }`}
        strokeWidth={1.75}
        aria-hidden
      />
      <NavTooltip label={label} />
    </Link>
  );
}

export function DashboardSidebar({
  id,
  basePath,
  navSections,
  footerLinks,
  mobileOpen,
  hidden,
  onNavigate,
}: DashboardSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-[60] lg:hidden">
        {mobileOpen ? (
          <button
            type="button"
            className="pointer-events-auto absolute inset-0 bg-black/40"
            aria-label="Close navigation"
            onClick={onNavigate}
          />
        ) : null}
      </div>

      <aside
        id={id}
        className={`flex h-full w-[60px] shrink-0 flex-col bg-zd-teal-dark shadow-xl transition-transform duration-200 ease-out lg:relative lg:shadow-none lg:transition-none ${
          mobileOpen
            ? "max-lg:pointer-events-auto max-lg:translate-x-0"
            : "max-lg:pointer-events-none max-lg:-translate-x-full"
        } ${hidden ? "lg:hidden" : ""} max-lg:absolute max-lg:left-0 max-lg:top-0 max-lg:bottom-0 max-lg:z-[61]`}
      >
        <div className="flex h-[52px] shrink-0 items-center justify-center">
          <Link
            href={basePath}
            aria-label="Portal home"
            onClick={onNavigate}
            className="flex h-[26px] w-[26px] items-center justify-center rounded"
          >
            <Image
              src="/images/logo.svg"
              alt=""
              width={26}
              height={26}
              className="h-[26px] w-[26px] brightness-0 invert"
              aria-hidden
            />
          </Link>
        </div>

        <nav className="flex flex-1 flex-col overflow-y-auto">
          {navSections.map((section, sectionIndex) => (
            <div
              key={section.title ?? section.items[0]?.href ?? "main"}
              className={sectionIndex > 0 && section.title ? "mt-2" : ""}
            >
              {section.items.map((item) => (
                <RailLink
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  icon={item.icon}
                  active={isActive(pathname, item.href, basePath)}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          ))}
        </nav>

        {footerLinks.length > 0 ? (
          <div className="mt-auto shrink-0">
            {footerLinks.map((link) => (
              <RailLink
                key={link.href}
                href={link.href}
                label={link.label}
                icon={link.icon}
                active={isActive(pathname, link.href, basePath)}
                muted
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ) : null}
      </aside>
    </>
  );
}
