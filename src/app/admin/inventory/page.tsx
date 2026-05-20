import { ProductPageShell } from "@/components/admin/ProductPageShell";

export default function AdminInventoryPage() {
  return (
    <ProductPageShell
      title="Inventory Management"
      description="Manage SKU catalog, stock levels, reservations, and adjustments."
      apiBase="/v1/inventory"
    />
  );
}
