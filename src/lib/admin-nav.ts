import { ArrowLeftRight, ExternalLink, LayoutDashboard, LayoutGrid, UserPlus } from "lucide-react";
import { PRODUCT_NAV_ICONS } from "@/config/nav-icons";
import type { DashboardNavSection, DashboardNavItem } from "@/config/dashboard-nav";
import {
  PRODUCT_LABELS,
  PRODUCT_ROUTES,
  type ProductCode,
  type TenantSummary,
} from "@/types/platform";

export function buildAdminNavSections(tenant: TenantSummary | null): DashboardNavSection[] {
  const sections: DashboardNavSection[] = [
    {
      items: [{ href: "/admin", label: "Overview", icon: LayoutDashboard }],
    },
  ];

  const products = tenant?.subscribedProducts ?? [];
  if (products.length > 0) {
    sections.push({
      title: "Products",
      items: products.map((code: ProductCode) => ({
        href: PRODUCT_ROUTES[code],
        label: PRODUCT_LABELS[code],
        icon: PRODUCT_NAV_ICONS[code],
      })),
    });
  }

  sections.push({
    title: "Team",
    items: [
      {
        href: "/admin/team/invites",
        label: "Invitations",
        icon: UserPlus,
      },
    ],
  });

  return sections;
}

export const ADMIN_FOOTER_LINKS: DashboardNavItem[] = [
  { href: "/admin/select-tenant", label: "Switch organization", icon: ArrowLeftRight },
  { href: "/portals", label: "All portals", icon: LayoutGrid },
  { href: "/", label: "Marketing site", icon: ExternalLink },
];
