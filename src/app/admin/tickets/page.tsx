import { ProductPageShell } from "@/components/admin/ProductPageShell";

export default function AdminTicketsPage() {
  return (
    <ProductPageShell
      title="Advance Ticketing"
      description="Support tickets with priorities, assignments, comments, and SLA tracking."
      apiBase="/v1/tickets"
    />
  );
}
