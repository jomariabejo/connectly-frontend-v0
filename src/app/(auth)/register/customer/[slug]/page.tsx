"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthBackLink } from "@/components/auth/AuthBackLink";
import { RegistrationForm } from "@/components/auth/RegistrationForm";
import { ApiError, apiRequest } from "@/lib/api";
import type { RegisterUserDto, UserResponseDto } from "@/types/auth";
import type { PublicTenant } from "@/types/registration";

export default function CustomerRegisterSlugPage() {
  const params = useParams();
  const router = useRouter();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const [tenant, setTenant] = useState<PublicTenant | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    apiRequest<PublicTenant>(`/v1/public/tenants/${encodeURIComponent(slug)}`)
      .then(setTenant)
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : "Organization not found.")
      );
  }, [slug]);

  async function register(user: RegisterUserDto) {
    await apiRequest<UserResponseDto>("/v1/auth/register/customer", {
      method: "POST",
      body: JSON.stringify({ tenantSlug: slug, user }),
    });
    router.push("/check-email");
  }

  if (error) {
    return (
      <div>
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
        <p className="mt-4 text-sm">
          <Link href="/register/customer" className="font-bold text-zd-teal underline">
            Try another organization
          </Link>
        </p>
      </div>
    );
  }

  if (!tenant) {
    return <p className="text-sm text-zd-muted">Loading organization…</p>;
  }

  return (
    <div>
      <AuthBackLink />
      <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark sm:text-3xl">
        Sign up with {tenant.name}
      </h1>
      <p className="mb-8 text-sm text-zd-muted">
        Create your customer account. We&apos;ll email you a verification link.
      </p>
      <RegistrationForm onSubmit={register} submitLabel="Sign up" />
      <p className="mt-6 text-center text-sm text-zd-muted">
        <Link href="/login" className="font-bold text-zd-teal underline hover:text-zd-teal-dark">
          Sign in
        </Link>
      </p>
    </div>
  );
}
