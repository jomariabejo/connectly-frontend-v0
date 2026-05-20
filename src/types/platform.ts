export type ProductCode =
  | "ORDER_MANAGEMENT"
  | "INVENTORY_MANAGEMENT"
  | "CRM"
  | "TICKETING"
  | "PAYROLL"
  | "WORKFORCE";

export type TenantRole = "OWNER" | "ADMIN" | "STAFF" | "EMPLOYEE" | "CUSTOMER";

export interface TenantSummary {
  id: number;
  name: string;
  slug: string;
  role: TenantRole;
  subscribedProducts: ProductCode[];
}

export interface LoginResponse {
  token: string;
  expiresIn: number;
  tenants?: TenantSummary[];
  suggestedRedirect?: string;
}

export interface AdminDashboard {
  tenantId: number;
  tenantName: string;
  subscribedProducts: ProductCode[];
  metrics: Record<string, number>;
}

export const PRODUCT_LABELS: Record<ProductCode, string> = {
  ORDER_MANAGEMENT: "Orders",
  INVENTORY_MANAGEMENT: "Inventory",
  CRM: "Customers",
  TICKETING: "Tickets",
  PAYROLL: "Payroll",
  WORKFORCE: "Workforce",
};

export const PRODUCT_ROUTES: Record<ProductCode, string> = {
  ORDER_MANAGEMENT: "/admin/orders",
  INVENTORY_MANAGEMENT: "/admin/inventory",
  CRM: "/admin/customers",
  TICKETING: "/admin/tickets",
  PAYROLL: "/admin/payroll",
  WORKFORCE: "/admin/workforce",
};
