import type { TenantRole } from "@/types/platform";

export interface PublicTenant {
  id: number;
  name: string;
  slug: string;
}

export interface InvitePreview {
  tenantName?: string;
  tenantSlug?: string;
  role?: TenantRole;
  email?: string;
  valid: boolean;
  message?: string;
}

export interface InviteResponse {
  id: number;
  email: string;
  role: TenantRole;
  expiresAt: string;
  createdAt: string;
}

export interface CreateInviteRequest {
  email: string;
  role: "CUSTOMER" | "EMPLOYEE";
}
