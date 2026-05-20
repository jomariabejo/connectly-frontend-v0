"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { AuthBackLink } from "@/components/auth/AuthBackLink";
import { RegistrationForm } from "@/components/auth/RegistrationForm";
import { ApiError, apiRequest } from "@/lib/api";
import type { RegisterUserDto, UserResponseDto } from "@/types/auth";
import type { PublicTenant } from "@/types/registration";

function CustomerRegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("tenant") ?? "";
  const [slug, setSlug] = useState(initialSlug);
  const [tenant, setTenant] = useState<PublicTenant | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupLoading, setLookupLoading] = useState(false);

  useEffect(() => {
    if (initialSlug.trim() && !tenant) {
      setSlug(initialSlug);
      router.replace(`/register/customer/${encodeURIComponent(initialSlug.trim())}`);
    }
  }, [initialSlug, tenant, router]);

  async function lookupTenant(e: FormEvent) {
    e.preventDefault();
    setLookupError(null);
    const trimmed = slug.trim();
    if (!trimmed) {
      setLookupError("Enter your organization slug.");
      return;
    }
    setLookupLoading(true);
    try {
      const res = await apiRequest<PublicTenant>(`/v1/public/tenants/${encodeURIComponent(trimmed)}`);
      setTenant(res);
      router.replace(`/register/customer/${encodeURIComponent(res.slug)}`);
    } catch (err) {
      setTenant(null);
      setLookupError(err instanceof ApiError ? err.message : "Organization not found.");
    } finally {
      setLookupLoading(false);
    }
  }

  async function register(user: RegisterUserDto) {
    if (!tenant) return;
    await apiRequest<UserResponseDto>("/v1/auth/register/customer", {
      method: "POST",
      body: JSON.stringify({ tenantSlug: tenant.slug, user }),
    });
    router.push("/check-email");
  }

  if (tenant) {
    return (
      <div>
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

  return (
    <div>
      <AuthBackLink />
      <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark sm:text-3xl">
        Customer sign up
      </h1>
      <p className="mb-8 text-sm text-zd-muted">
        Enter the organization slug from your business (e.g. acme-retail).
      </p>
      <form onSubmit={lookupTenant} className="flex flex-col gap-5">
        <Input
          label="Organization slug"
          name="tenantSlug"
          required
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          placeholder="acme-retail"
        />
        {lookupError ? (
          <p className="text-sm text-red-600" role="alert">
            {lookupError}
          </p>
        ) : null}
        <Button type="submit" variant="secondary" disabled={lookupLoading} className="w-full">
          {lookupLoading ? "Looking up…" : "Continue"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-zd-muted">
        Have an invite?{" "}
        <Link href="/register/invite" className="font-bold text-zd-teal underline hover:text-zd-teal-dark">
          Complete invitation
        </Link>
      </p>
    </div>
  );
}

export default function CustomerRegisterPage() {
  return (
    <Suspense fallback={<p className="text-sm text-zd-muted">Loading…</p>}>
      <CustomerRegisterForm />
    </Suspense>
  );
}
