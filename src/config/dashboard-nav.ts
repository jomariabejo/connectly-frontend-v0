import {
  Building2,
  Calendar,
  Clock,
  CreditCard,
  ExternalLink,
  LayoutDashboard,
  LayoutGrid,
  Package,
  Plane,
  Receipt,
  Settings,
  ShoppingCart,
  Ticket,
  User,
  type LucideIcon,
} from "lucide-react";

export type PortalKind = "super-admin" | "admin" | "customer" | "employee";

export interface DashboardNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export interface DashboardNavSection {
  title?: string;
  items: DashboardNavItem[];
}

export const PORTAL_META: Record<
  PortalKind,
  { label: string; tagline: string; basePath: string }
> = {
  "super-admin": {
    label: "Platform",
    tagline: "Connectly Super Admin",
    basePath: "/super-admin",
  },
  admin: {
    label: "Admin Center",
    tagline: "Business operations",
    basePath: "/admin",
  },
  customer: {
    label: "Customer Portal",
    tagline: "Your account & support",
    basePath: "/customer",
  },
  employee: {
    label: "Employee Portal",
    tagline: "Schedule & payroll",
    basePath: "/employee",
  },
};

export const SUPER_ADMIN_NAV: DashboardNavSection[] = [
  {
    items: [{ href: "/super-admin", label: "Overview", icon: LayoutDashboard }],
  },
  {
    title: "Platform",
    items: [
      { href: "/super-admin/tenants", label: "Organizations", icon: Building2 },
      {
        href: "/super-admin/subscriptions",
        label: "Subscriptions",
        icon: CreditCard,
      },
      { href: "/super-admin/products", label: "Products", icon: Package },
    ],
  },
];

export const SUPER_ADMIN_FOOTER: DashboardNavItem[] = [
  { href: "/portals", label: "All portals", icon: LayoutGrid },
  { href: "/admin", label: "Business admin", icon: Settings },
  { href: "/", label: "Marketing site", icon: ExternalLink },
];

export const CUSTOMER_NAV: DashboardNavSection[] = [
  {
    items: [{ href: "/customer", label: "Overview", icon: LayoutDashboard }],
  },
  {
    title: "Account",
    items: [
      { href: "/customer/orders", label: "My orders", icon: ShoppingCart },
      { href: "/customer/tickets", label: "Support tickets", icon: Ticket },
      { href: "/customer/profile", label: "Profile", icon: User },
    ],
  },
];

export const CUSTOMER_FOOTER: DashboardNavItem[] = [
  { href: "/portals", label: "All portals", icon: LayoutGrid },
  { href: "/", label: "Marketing site", icon: ExternalLink },
];

export const EMPLOYEE_NAV: DashboardNavSection[] = [
  {
    items: [{ href: "/employee", label: "Overview", icon: LayoutDashboard }],
  },
  {
    title: "Work",
    items: [
      { href: "/employee/schedule", label: "My schedule", icon: Calendar },
      { href: "/employee/time", label: "Time clock", icon: Clock },
      { href: "/employee/leave", label: "Leave requests", icon: Plane },
      { href: "/employee/payslips", label: "Payslips", icon: Receipt },
    ],
  },
];

export const EMPLOYEE_FOOTER: DashboardNavItem[] = [
  { href: "/portals", label: "All portals", icon: LayoutGrid },
  { href: "/admin", label: "Admin center", icon: Settings },
  { href: "/", label: "Marketing site", icon: ExternalLink },
];
