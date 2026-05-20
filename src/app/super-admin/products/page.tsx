import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";

const SOLUTIONS = [
  {
    name: "Retail Suite",
    products: "Orders + Inventory + CRM",
    target: "Shops, e-commerce",
  },
  {
    name: "Service Suite",
    products: "CRM + Ticketing + Workforce",
    target: "Salons, clinics",
  },
  {
    name: "F&B Suite",
    products: "Orders + Inventory + Workforce + Payroll",
    target: "Restaurants",
  },
  {
    name: "Enterprise Suite",
    products: "All 6 products",
    target: "Large businesses",
  },
];

export default function SuperAdminProductsPage() {
  return (
    <div>
      <DashboardPageHeader
        title="Product catalog & solutions"
        description="Pre-configured bundles marketed to specific industries."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {SOLUTIONS.map((s) => (
          <article
            key={s.name}
            className="rounded-lg border border-zd-border bg-zd-gray/50 p-5"
          >
            <h2 className="font-bold text-zd-teal-dark">{s.name}</h2>
            <p className="mt-2 text-sm text-zd-muted">{s.products}</p>
            <p className="mt-1 text-xs font-bold uppercase text-zd-cyan">
              {s.target}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
