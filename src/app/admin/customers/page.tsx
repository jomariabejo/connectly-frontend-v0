import { ProductPageShell } from "@/components/admin/ProductPageShell";

export default function AdminCustomersPage() {
  return (
    <ProductPageShell
      title="Customer Management (CRM)"
      description="Manage customer profiles, notes, and interaction history."
      apiBase="/v1/crm/customers"
    />
  );
}
