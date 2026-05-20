import Link from "next/link";
import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";
import { MetricGrid } from "@/components/dashboard/MetricGrid";

export default function EmployeeOverviewPage() {
  return (
    <div>
      <DashboardPageHeader
        title="Employee home"
        description="View your schedule, clock in and out, request leave, and access payslips."
      />
      <MetricGrid
        metrics={[
          { label: "Shifts this week", value: "—" },
          { label: "Leave balance", value: "—" },
          { label: "Last payslip", value: "—" },
        ]}
      />
      <section className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/employee/schedule"
          className="rounded-lg border border-zd-border bg-zd-mint/30 px-4 py-4 text-center font-bold text-zd-teal-dark hover:border-zd-teal"
        >
          Schedule
        </Link>
        <Link
          href="/employee/time"
          className="rounded-lg border border-zd-border bg-zd-light-cyan/40 px-4 py-4 text-center font-bold text-zd-teal-dark hover:border-zd-teal"
        >
          Time clock
        </Link>
        <Link
          href="/employee/leave"
          className="rounded-lg border border-zd-border bg-zd-peach/40 px-4 py-4 text-center font-bold text-zd-teal-dark hover:border-zd-teal"
        >
          Leave
        </Link>
        <Link
          href="/employee/payslips"
          className="rounded-lg border border-zd-border bg-zd-gray px-4 py-4 text-center font-bold text-zd-teal-dark hover:border-zd-teal"
        >
          Payslips
        </Link>
      </section>
    </div>
  );
}
