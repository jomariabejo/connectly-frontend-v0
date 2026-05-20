"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ApiError, apiRequest } from "@/lib/api";
import { getAuthToken } from "@/lib/auth";
import { setTenantId, setTenants } from "@/lib/tenant";
import type { ProductCode, TenantSummary } from "@/types/platform";
import { PRODUCT_LABELS } from "@/types/platform";
import type { CreateTenantRequest, TenantResponse } from "@/types/tenant";

const DEFAULT_PRODUCTS: ProductCode[] = ["ORDER_MANAGEMENT", "INVENTORY_MANAGEMENT"];

const ALL_PRODUCTS: ProductCode[] = [
  "ORDER_MANAGEMENT",
  "INVENTORY_MANAGEMENT",
  "CRM",
  "TICKETING",
  "PAYROLL",
  "WORKFORCE",
];

function slugify(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function AdminSetupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [products, setProducts] = useState<ProductCode[]>(DEFAULT_PRODUCTS);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!getAuthToken()) {
      router.replace("/login?redirect=/admin/setup");
      return;
    }
    apiRequest<TenantSummary[]>("/v1/tenants/mine")
      .then((list) => {
        if (list.length > 0) {
          setTenants(list);
          if (list.length === 1) {
            setTenantId(list[0].id);
            router.replace("/admin");
          } else {
            router.replace("/admin/select-tenant");
          }
        }
      })
      .catch(() => {
        /* no org yet — stay on setup */
      });
  }, [router]);

  useEffect(() => {
    if (!slugTouched && name) {
      setSlug(slugify(name));
    }
  }, [name, slugTouched]);

  function toggleProduct(code: ProductCode) {
    setProducts((prev) =>
      prev.includes(code) ? prev.filter((p) => p !== code) : [...prev, code]
    );
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const trimmedSlug = slug.trim();
    if (!/^[a-z0-9-]+$/.test(trimmedSlug)) {
      setError("Slug must be lowercase letters, numbers, and hyphens only.");
      return;
    }
    if (products.length === 0) {
      setError("Select at least one product.");
      return;
    }
    setLoading(true);
    try {
      const body: CreateTenantRequest = {
        name: name.trim(),
        slug: trimmedSlug,
        products,
      };
      const created = await apiRequest<TenantResponse>("/v1/tenants", {
        method: "POST",
        body: JSON.stringify(body),
      });
      const list = await apiRequest<TenantSummary[]>("/v1/tenants/mine");
      setTenants(list);
      const match = list.find((t) => t.id === created.id) ?? list[0];
      if (match) {
        setTenantId(match.id);
      }
      router.replace("/admin");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not create organization.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg py-16 px-4">
      <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark">
        Create your organization
      </h1>
      <p className="mb-8 text-sm text-zd-muted">
        Set up your business workspace to open the admin dashboard. You can add more
        products later.
      </p>

      <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-lg border border-zd-border bg-white p-6 shadow-sm">
        <Input
          label="Organization name"
          name="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Acme Retail"
        />
        <Input
          label="URL slug"
          name="slug"
          required
          value={slug}
          onChange={(e) => {
            setSlugTouched(true);
            setSlug(e.target.value);
          }}
          placeholder="acme-retail"
        />
        <p className="-mt-3 text-xs text-zd-muted">
          Used for customer sign-up links: /register/customer/{slug || "your-slug"}
        </p>

        <fieldset>
          <legend className="mb-2 block text-sm font-medium text-zd-teal-dark">
            Products
          </legend>
          <div className="flex flex-col gap-2">
            {ALL_PRODUCTS.map((code) => (
              <label
                key={code}
                className="flex cursor-pointer items-center gap-2 text-sm text-zd-teal-dark"
              >
                <input
                  type="checkbox"
                  checked={products.includes(code)}
                  onChange={() => toggleProduct(code)}
                  className="h-4 w-4 accent-zd-teal"
                />
                {PRODUCT_LABELS[code]}
              </label>
            ))}
          </div>
        </fieldset>

        {error ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}

        <Button type="submit" variant="secondary" disabled={loading} className="w-full">
          {loading ? "Creating…" : "Create organization"}
        </Button>
      </form>
    </div>
  );
}
