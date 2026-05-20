import { ProductPageShell } from "@/components/admin/ProductPageShell";

export default function AdminWorkforcePage() {
  return (
    <ProductPageShell
      title="Workforce Management"
      description="Schedules, time clock, and leave requests for your staff."
      apiBase="/v1/workforce"
    />
  );
}
