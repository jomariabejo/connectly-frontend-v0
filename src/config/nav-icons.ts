import {
  Banknote,
  ShoppingCart,
  Ticket,
  Users,
  UsersRound,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import type { ProductCode } from "@/types/platform";

export const PRODUCT_NAV_ICONS: Record<ProductCode, LucideIcon> = {
  ORDER_MANAGEMENT: ShoppingCart,
  INVENTORY_MANAGEMENT: Warehouse,
  CRM: Users,
  TICKETING: Ticket,
  PAYROLL: Banknote,
  WORKFORCE: UsersRound,
};
