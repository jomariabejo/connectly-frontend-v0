import { DashboardPageHeader } from "@/components/dashboard/DashboardPageHeader";
import { PRODUCT_LABELS, type ProductCode } from "@/types/platform";

const PRODUCTS = Object.keys(PRODUCT_LABELS) as ProductCode[];

export default function SuperAdminSubscriptionsPage() {
  return (
    <div>
      <DashboardPageHeader
        title="Subscriptions"
        description="Modular products tenants can subscribe to independently or as solution bundles."
      />
      <ul className="grid gap-3 sm:grid-cols-2">
        {PRODUCTS.map((code) => (
          <li
            key={code}
            className="rounded-lg border border-zd-border px-4 py-4"
          >
            <p className="font-bold text-zd-teal-dark">{PRODUCT_LABELS[code]}</p>
            <p className="mt-1 font-mono text-xs text-zd-muted">{code}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
