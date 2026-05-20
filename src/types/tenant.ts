import type { ProductCode } from "@/types/platform";

export interface CreateTenantRequest {
  name: string;
  slug: string;
  products?: ProductCode[];
}

export interface TenantResponse {
  id: number;
  name: string;
  slug: string;
  subscribedProducts: ProductCode[];
}
