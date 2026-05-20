import { apiRequest } from "@/lib/api";
import type { AdminDashboard } from "@/types/platform";

export async function fetchDashboardOverview(): Promise<AdminDashboard> {
  return apiRequest<AdminDashboard>("/v1/tenant/dashboard/overview");
}
