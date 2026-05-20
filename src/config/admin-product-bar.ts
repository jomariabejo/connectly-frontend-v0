/** Zendesk Admin Center horizontal product bar (Figma node 33:19). */
export interface AdminProductBarItem {
  href: string;
  label: string;
  badge?: number;
}

export const ADMIN_PRODUCT_BAR: AdminProductBarItem[] = [
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/inventory", label: "Inventory" },
  { href: "/admin/crm", label: "CRM" },
  { href: "/admin/tickets", label: "Tickets" },
  { href: "/admin/workforce", label: "Workforce" },
  { href: "/admin/payroll", label: "Payroll" },
  { href: "/admin/team/invites", label: "Team" },
  { href: "/admin", label: "Admin Center" },
];
