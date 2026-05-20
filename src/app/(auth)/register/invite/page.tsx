"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AuthBackLink } from "@/components/auth/AuthBackLink";
import { RegistrationForm } from "@/components/auth/RegistrationForm";
import { ApiError, apiRequest } from "@/lib/api";
import type { RegisterUserDto, UserResponseDto } from "@/types/auth";
import type { InvitePreview } from "@/types/registration";

function InviteRegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [preview, setPreview] = useState<InvitePreview | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setLoadError("Missing invitation token. Use the link from your email.");
      return;
    }
    apiRequest<InvitePreview>(`/v1/auth/invites/${encodeURIComponent(token)}`)
      .then((res) => {
        if (!res.valid) {
          setLoadError(res.message ?? "This invitation is not valid.");
          return;
        }
        setPreview(res);
      })
      .catch((err) =>
        setLoadError(err instanceof ApiError ? err.message : "Could not load invitation.")
      );
  }, [token]);

  async function register(user: RegisterUserDto) {
    await apiRequest<UserResponseDto>("/v1/auth/register/invite", {
      method: "POST",
      body: JSON.stringify({ inviteToken: token, user }),
    });
    router.push("/check-email");
  }

  if (loadError) {
    return (
      <div>
        <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark">Invitation</h1>
        <p className="text-sm text-red-600" role="alert">
          {loadError}
        </p>
        <p className="mt-6 text-sm text-zd-muted">
          Employees: check your inbox for a new invite link.{" "}
          <Link href="/login" className="font-bold text-zd-teal underline">
            Sign in
          </Link>
        </p>
      </div>
    );
  }

  if (!preview) {
    return <p className="text-sm text-zd-muted">Loading invitation…</p>;
  }

  const roleLabel = preview.role === "EMPLOYEE" ? "team member" : "customer";

  return (
    <div>
      <AuthBackLink />
      <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark sm:text-3xl">
        Join {preview.tenantName}
      </h1>
      <p className="mb-8 text-sm text-zd-muted">
        You&apos;re signing up as a {roleLabel}. Complete the form with the invited email address.
      </p>
      <RegistrationForm
        onSubmit={register}
        lockedEmail={preview.email}
        submitLabel="Accept invitation"
      />
      <p className="mt-6 text-center text-sm text-zd-muted">
        <Link href="/login" className="font-bold text-zd-teal underline hover:text-zd-teal-dark">
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default function InviteRegisterPage() {
  return (
    <Suspense fallback={<p className="text-sm text-zd-muted">Loading…</p>}>
      <InviteRegisterForm />
    </Suspense>
  );
}
