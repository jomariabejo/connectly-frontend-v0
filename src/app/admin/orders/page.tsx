import { ProductPageShell } from "@/components/admin/ProductPageShell";

export default function AdminOrdersPage() {
  return (
    <ProductPageShell
      title="Order Management"
      description="Create and track orders, update fulfillment status, and view order history for your organization."
      apiBase="/v1/orders"
    />
  );
}
