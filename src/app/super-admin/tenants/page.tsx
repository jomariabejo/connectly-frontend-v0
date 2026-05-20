import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";

const SAMPLE_TENANTS = [
  { name: "Default Organization", slug: "default", products: 6, status: "Active" },
  { name: "Acme Retail", slug: "acme-retail", products: 3, status: "Active" },
  { name: "Sunrise Clinic", slug: "sunrise-clinic", products: 4, status: "Active" },
];

export default function SuperAdminTenantsPage() {
  return (
    <div>
      <DashboardPageHeader
        title="Organizations"
        description="All businesses registered on the Connectly platform."
      />
      <div className="overflow-hidden rounded-lg border border-zd-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-zd-gray text-xs font-bold uppercase text-zd-muted">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Products</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_TENANTS.map((t) => (
              <tr key={t.slug} className="border-t border-zd-border">
                <td className="px-4 py-3 font-bold text-zd-teal-dark">{t.name}</td>
                <td className="px-4 py-3 text-zd-muted">{t.slug}</td>
                <td className="px-4 py-3">{t.products}</td>
                <td className="px-4 py-3">
                  <span className="rounded bg-zd-mint px-2 py-0.5 text-xs font-bold text-zd-teal-dark">
                    {t.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
