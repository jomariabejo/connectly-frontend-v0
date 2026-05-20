import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";

export default function EmployeePayslipsPage() {
  return (
    <div>
      <DashboardPageHeader
        title="Payslips"
        description="View and download payslips after payroll runs complete."
      />
      <p className="text-sm text-zd-muted">
        Payslip listing will appear here once payroll runs are processed for your
        organization. Ask your admin to run payroll from the Admin Center.
      </p>
    </div>
  );
}
