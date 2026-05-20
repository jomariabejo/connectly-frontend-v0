import { ProductPageShell } from "@/components/admin/ProductPageShell";

export default function AdminPayrollPage() {
  return (
    <ProductPageShell
      title="Payroll System"
      description="Employee records, salary structures, payroll runs, and payslips."
      apiBase="/v1/payroll"
    />
  );
}
