import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";

export default function CustomerProfilePage() {
  return (
    <div>
      <DashboardPageHeader
        title="Profile"
        description="Update your contact details and preferences."
      />
      <p className="text-sm text-zd-muted">
        Profile editing will connect to the user API. For now, manage your account
        from registration and email verification flows.
      </p>
    </div>
  );
}
